import type { TempUnit } from '@/types/iofarms';

export interface WeatherHourlyPoint {
  time: string;
  label: string;
  temperatureC: number;
  humidityPct: number;
  precipProbabilityPct: number;
  precipMm: number;
  windKmh: number;
}

export interface WeatherDailyPoint {
  date: string;
  weatherCode: number;
  condition: string;
  tempMaxC: number;
  tempMinC: number;
  precipSumMm: number;
  precipProbMaxPct: number;
  windMaxKmh: number;
}

export interface WeatherRiskSignal {
  id: string;
  title: string;
  level: 'low' | 'moderate' | 'elevated';
  rationale: string;
  guidance: string;
}

export interface FarmWeatherBundle {
  farmId: string;
  provider: 'Open-Meteo';
  latitude: number;
  longitude: number;
  retrievedAt: string;
  fromCache: boolean;
  isStaleFallback: boolean;
  current: {
    temperatureC: number;
    apparentTempC: number;
    humidityPct: number;
    precipitationMm: number;
    windSpeedKmh: number;
    windDirectionDeg: number;
    cloudCoverPct: number;
    weatherCode: number;
    condition: string;
  };
  hourly24h: WeatherHourlyPoint[];
  daily7d: WeatherDailyPoint[];
  riskSignals: WeatherRiskSignal[];
}

const CACHE_PREFIX = 'iofarms_weather_cache_v1:';
const CACHE_TTL_MS = 15 * 60 * 1000;

export function describeWmoCode(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code <= 3) return 'Partly cloudy';
  if (code === 45 || code === 48) return 'Fog / mist';
  if (code >= 51 && code <= 57) return 'Drizzle';
  if (code >= 61 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Variable conditions';
}

export function formatTemperature(tempC: number, unit: TempUnit): string {
  if (unit === 'F') {
    return `${((tempC * 9) / 5 + 32).toFixed(1)} °F`;
  }
  return `${tempC.toFixed(1)} °C`;
}

export function convertTempValue(tempC: number, unit: TempUnit): number {
  return unit === 'F' ? Number(((tempC * 9) / 5 + 32).toFixed(1)) : Number(tempC.toFixed(1));
}

function evaluateWeatherRisks(
  current: FarmWeatherBundle['current'],
  hourly24h: WeatherHourlyPoint[],
  daily7d: WeatherDailyPoint[]
): WeatherRiskSignal[] {
  const maxTemp24h = Math.max(current.temperatureC, ...hourly24h.map((h) => h.temperatureC));
  const totalRain24h = hourly24h.reduce((acc, h) => acc + h.precipMm, 0);
  const maxWind24h = Math.max(current.windSpeedKmh, ...hourly24h.map((h) => h.windKmh));
  const highHumidityHours = hourly24h.filter((h) => h.humidityPct >= 82).length;
  const maxDailyRain = daily7d[0]?.precipSumMm ?? totalRain24h;

  return [
    {
      id: 'water-stress',
      title: 'Potential Water Stress Context',
      level: maxTemp24h >= 36 && totalRain24h < 1 ? 'elevated' : maxTemp24h >= 32 && totalRain24h < 1 ? 'moderate' : 'low',
      rationale: `Peak 24h temperature ${maxTemp24h.toFixed(1)} °C with ${totalRain24h.toFixed(1)} mm expected rainfall.`,
      guidance: 'Cross-check recent irrigation records and inspect soil moisture in exposed sections.',
    },
    {
      id: 'waterlogging',
      title: 'Potential Waterlogging Context',
      level: maxDailyRain >= 35 ? 'elevated' : maxDailyRain >= 15 ? 'moderate' : 'low',
      rationale: `Forecast rainfall of ${maxDailyRain.toFixed(1)} mm over the current day.`,
      guidance: 'Inspect low-lying drainage channels and defer scheduled irrigation if soil is already saturated.',
    },
    {
      id: 'wind-damage',
      title: 'Wind Exposure Context',
      level: maxWind24h >= 35 ? 'elevated' : maxWind24h >= 22 ? 'moderate' : 'low',
      rationale: `Peak wind speeds up to ${maxWind24h.toFixed(1)} km/h expected in the next 24 hours.`,
      guidance: 'Check trellised vines, young seedlings, and avoid foliar spraying during high gusts.',
    },
    {
      id: 'humidity-fungal',
      title: 'Disease-Favourable Humidity Environment',
      level: highHumidityHours >= 10 ? 'elevated' : highHumidityHours >= 5 ? 'moderate' : 'low',
      rationale: `${highHumidityHours} of the next 24 hours forecast ≥ 82% relative humidity (environmental signal only — not confirmed disease).`,
      guidance: 'Schedule physical canopy scouting in dense sections and verify with IO Crop Doctor if lesions appear.',
    },
  ];
}

function readCachedWeather(farmId: string): FarmWeatherBundle | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + farmId);
    if (!raw) return null;
    return JSON.parse(raw) as FarmWeatherBundle;
  } catch {
    return null;
  }
}

function writeCachedWeather(bundle: FarmWeatherBundle) {
  try {
    localStorage.setItem(CACHE_PREFIX + bundle.farmId, JSON.stringify(bundle));
  } catch {
    // ignore storage errors
  }
}

export async function fetchFarmWeather(
  farmId: string,
  latitude: number,
  longitude: number,
  forceRefresh = false
): Promise<FarmWeatherBundle> {
  const cached = readCachedWeather(farmId);
  if (!forceRefresh && cached) {
    const ageMs = Date.now() - new Date(cached.retrievedAt).getTime();
    if (ageMs < CACHE_TTL_MS) {
      return { ...cached, fromCache: true, isStaleFallback: false };
    }
  }

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude.toFixed(4)}&longitude=${longitude.toFixed(4)}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,wind_direction_10m,cloud_cover,weather_code` +
    `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max` +
    `&forecast_days=7&timezone=auto`;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
    const json = await res.json();

    const cur = json.current ?? {};
    const current: FarmWeatherBundle['current'] = {
      temperatureC: Number(cur.temperature_2m ?? 0),
      apparentTempC: Number(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
      humidityPct: Number(cur.relative_humidity_2m ?? 0),
      precipitationMm: Number(cur.precipitation ?? 0),
      windSpeedKmh: Number(cur.wind_speed_10m ?? 0),
      windDirectionDeg: Number(cur.wind_direction_10m ?? 0),
      cloudCoverPct: Number(cur.cloud_cover ?? 0),
      weatherCode: Number(cur.weather_code ?? 0),
      condition: describeWmoCode(Number(cur.weather_code ?? 0)),
    };

    const hTimes: string[] = json.hourly?.time ?? [];
    const nowMs = Date.now();
    let startIdx = hTimes.findIndex((t) => new Date(t).getTime() >= nowMs - 3600_000);
    if (startIdx < 0) startIdx = 0;

    const hourly24h: WeatherHourlyPoint[] = [];
    for (let i = startIdx; i < Math.min(hTimes.length, startIdx + 24); i++) {
      hourly24h.push({
        time: hTimes[i],
        label: String(hTimes[i]).slice(11, 16),
        temperatureC: Number(json.hourly?.temperature_2m?.[i] ?? 0),
        humidityPct: Number(json.hourly?.relative_humidity_2m?.[i] ?? 0),
        precipProbabilityPct: Number(json.hourly?.precipitation_probability?.[i] ?? 0),
        precipMm: Number(json.hourly?.precipitation?.[i] ?? 0),
        windKmh: Number(json.hourly?.wind_speed_10m?.[i] ?? 0),
      });
    }

    const dTimes: string[] = json.daily?.time ?? [];
    const daily7d: WeatherDailyPoint[] = dTimes.map((date, i) => {
      const code = Number(json.daily?.weather_code?.[i] ?? 0);
      return {
        date,
        weatherCode: code,
        condition: describeWmoCode(code),
        tempMaxC: Number(json.daily?.temperature_2m_max?.[i] ?? 0),
        tempMinC: Number(json.daily?.temperature_2m_min?.[i] ?? 0),
        precipSumMm: Number(json.daily?.precipitation_sum?.[i] ?? 0),
        precipProbMaxPct: Number(json.daily?.precipitation_probability_max?.[i] ?? 0),
        windMaxKmh: Number(json.daily?.wind_speed_10m_max?.[i] ?? 0),
      };
    });

    const bundle: FarmWeatherBundle = {
      farmId,
      provider: 'Open-Meteo',
      latitude,
      longitude,
      retrievedAt: new Date().toISOString(),
      fromCache: false,
      isStaleFallback: false,
      current,
      hourly24h,
      daily7d,
      riskSignals: evaluateWeatherRisks(current, hourly24h, daily7d),
    };

    writeCachedWeather(bundle);
    return bundle;
  } catch (err) {
    if (cached) {
      return { ...cached, fromCache: true, isStaleFallback: true };
    }
    throw err;
  }
}
