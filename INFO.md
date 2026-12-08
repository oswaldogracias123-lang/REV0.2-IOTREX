# IOTREX / EnviroX — Preserved System Information, Keys, Hardware & API Reference

> **Purpose:** The backend, AI inference server, database scripts, Raspberry Pi bridge scripts, and firmware runtime files have been removed to keep this repository **frontend-only**. This file preserves all important keys, credentials, endpoints, Raspberry Pi / Camera / Sensor APIs, and hardware configurations for future reference or redeployment.

---

## 1. Environments, Domains & Ports

| Service | URL / Host / Port | Notes |
|---|---|---|
| **Production Frontend (Vercel)** | `https://www.iotrex.in` / `https://iotrex.in` / `https://iotrex-web.vercel.app` | React 19 + Vite 8 SPA |
| **Production Backend API (Render)** | `https://iotrex.onrender.com` | Previously proxied via `vercel.json` (`/api/:path*` & `/data`) |
| **Main Frontend Dev Server** | `http://localhost:5173` / `http://iotrex.local:5173` | `FINAL-SIH-WEB` |
| **Hardware Test Dashboard** | `http://localhost:5174` | `smart-farming-test-dashboard` |
| **Standalone Node Backend** | `http://localhost:5000` | Previously `server/standaloneServer.js` |
| **YOLO11 FastAPI AI Server** | `http://127.0.0.1:8001` / `http://ossie.local:8001` | `VITE_PI_AI_BASE_URL` |
| **Raspberry Pi MJPG-Streamer** | `http://ossie.local:8080/?action=stream` | Live canopy camera stream |
| **Raspberry Pi Bridge HTTP API** | `http://ossie.local:8091` | Wi-Fi & BLE management server |
| **Last Recorded Cloudflare Tunnels** | AI: `https://drainage-textbooks-bookmark-vertex.trycloudflare.com` <br/> Web1 (`:5173`): `https://principles-pipes-letting-south.trycloudflare.com` <br/> Web2 (`:5174`): `https://bee-cams-advise-marketplace.trycloudflare.com` | Ephemeral `trycloudflare.com` URLs (rotate on restart) |

### Previous `vercel.json` Backend Proxy Rewrites
```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://iotrex.onrender.com/api/:path*" },
    { "source": "/data", "destination": "https://iotrex.onrender.com/data" }
  ]
}
```

---

## 2. Keys, Credentials, Databases & Environment Variables

### 2.1 MongoDB Atlas (Primary Database)
- **`MONGODB_URI`**: `mongodb+srv://oswaldogracias123_db_user:3iZm9jUCHxwcTsXy@apps.jw1yxra.mongodb.net/IOTrex?retryWrites=true&w=majority`
- **`MONGODB_DB_NAME`**: `IOTrex`
- **Local Fallback URI**: `mongodb://127.0.0.1:27017/IOTrex`
- **Collections Used**:
  - `users`, `devices`, `sensors`, `device_controls`
  - `air_quality_logs`, `water_quality_logs`, `soil_moisture_logs`, `light_intensity_logs`
  - `plant_growth_logs`, `disease_detection_logs`, `pest_detection_logs`
  - `alerts`, `system_events`, `recommendations_intelligence`, `notification_settings`, `telegram_subscribers`
  - `led_state`, `led_commands` (for `IOTREX-SP621E-01` BLE grow light queue)
  - `system_runtime_config`:
    - `_id: "cloud_tunnels"` -> stores `{ cameraStreamUrl, aiServerUrl, updatedAt }`
    - `_id: "farm_location"` -> stores `{ latitude, longitude, name, updatedAt }`

### 2.2 Legacy Supabase & PostgreSQL (Decommissioned / Seed Sync)
- **`SUPABASE_URL`**: `https://cuszmxwcvujmlsskiqby.supabase.co`
- **`SUPABASE_ANON_KEY`**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1c3pteHdjdnVqbWxzc2tpcWJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxODg0MjYsImV4cCI6MjEwMzc2NDQyNn0.MfYf96SHno-WgOpScgA6DKRAbWSq-RpaS7lIf0x8S5I`
- **`PGSQL_MCP_CONNECTION_STRING`**: `postgresql://postgres:ossie%40123%24@localhost:4000/IOTrex`

### 2.3 Redis Fast Cache
- **`REDIS_HOST`**: `127.0.0.1`
- **`REDIS_PORT`**: `6379`
- **`REDIS_URI` / `REDIS_URL` / `REDIS_PASSWORD`**: Optional cloud Redis URI
- **Cache Keys**: `live_telemetry_cache`, `esp32:hardware_live`

### 2.4 Backend Security & Cloud Env Vars
- **`JWT_SECRET`**: HMAC-SHA256 signing secret for `Bearer` tokens (7-day expiry)
- **`ENVIROX_API_KEY`**: Master `X-API-Key` header secret (test script fallback: `envirox_master_key_2026`)
- **`AI_SERVER_KEY`**: `X-AI-Key` header secret for FastAPI YOLO11 `/predict` and `/predict/base64`
- **`CLOUD_MODE`**: `false` locally, `true` on Render (disables local USB serial & mDNS, polls `IOTrex.system_runtime_config`)
- **`ENABLE_CLOUD_BOTS`**: `false` / `true`
- **`RENDER_API_URL`**: `https://iotrex.onrender.com`
- **`ALLOWED_ORIGINS`**: `https://iotrex.in,https://www.iotrex.in,https://iotrex-web.vercel.app,http://localhost:5173,http://localhost:5174,http://localhost:3000,http://127.0.0.1:5173,http://127.0.0.1:5174,http://iotrex.local:5173`

### 2.5 Messaging, Bots & Alert Keys
- **Telegram Bot (`@IOTrex_bot`)**:
  - **`TELEGRAM_BOT_TOKEN`**: `8697788858:AAFN182pjBvpiHEUw3MfbaOQc5CgUGebmmI`
  - **`TELEGRAM_CHAT_ID`**: Auto-captured via `/start` or configured in env
- **Meta WhatsApp Cloud API**:
  - **`META_WHATSAPP_TOKEN`**: *(set in Render/env)*
  - **`META_PHONE_NUMBER_ID`**: `1351186638067291`
  - **`META_WEBHOOK_VERIFY_TOKEN`**: `iotrex_verify_token_123`
- **Twilio SMS / WhatsApp**:
  - **`TWILIO_ACCOUNT_SID`**, **`TWILIO_AUTH_TOKEN`** *(set in env)*
  - **`TWILIO_PHONE_NUMBER`**: `+17372212163`
  - **`TWILIO_WHATSAPP_NUMBER`**: `whatsapp:+17372212163`
- **SendGrid Email**:
  - **`SENDGRID_API_KEY`**: `SG.your_sendgrid_api_key_here`
  - **`SENDGRID_FROM_EMAIL`**: `alerts@envirox.io`
  - **`SENDGRID_FROM_NAME`**: `EnviroX System`
- **MSG91 SMS**:
  - **`MSG91_AUTH_KEY`**: *(set in env)*
  - **`MSG91_SENDER_ID`**: `ENVRX`
  - **`MSG91_COUNTRY_CODE`**: `91`
  - **`MSG91_TEMPLATE_ID`** (+ `MSG91_TEMPLATE_CRITICAL_SENSOR`, `MSG91_TEMPLATE_PEST`, `MSG91_TEMPLATE_OFFLINE`, `MSG91_TEMPLATE_RECOVERY`, `MSG91_TEMPLATE_ACTUATOR`)
- **Default Alert Recipient Fallbacks**:
  - **`ALERT_RECIPIENT_NAME`**: `Oswaldo Gracias`
  - **`ALERT_RECIPIENT_PHONE` / `DEFAULT_RECIPIENT_PHONE`**: `917900153894`
  - **`ALERT_RECIPIENT_EMAIL`**: `oswaldogracias456@gmail.com`
- **ntfy.sh Android Lock-Screen Push (Free)**:
  - **`NTFY_SERVER`**: `https://ntfy.sh`
  - **`NTFY_TOPIC`**: `iotrex-farm-alerts` (`https://ntfy.sh/iotrex-farm-alerts`)

### 2.6 External Open / Govt / Weather / TTS APIs
- **Open-Meteo Hyperlocal Rain Forecast (No key)**:
  - `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&hourly=precipitation_probability,precipitation,temperature_2m,relative_humidity_2m&forecast_days=2&timezone=auto`
  - Defaults: `FARM_LAT=19.0760`, `FARM_LON=72.8777`, `FARM_LOCATION_NAME=Mumbai, MH`
- **AGMARKNET Govt Mandi Rates (`data.gov.in`)**:
  - Resource ID: `9ef84268-d588-465a-a308-a864a43d0070`
  - Endpoint: `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key={DATA_GOV_API_KEY}&format=json&limit=200`
- **Microsoft Neural TTS (`msedge-tts`, no key)**:
  - English: `en-IN-NeerjaExpressiveNeural` (fallback `en-IN-NeerjaNeural`)
  - Hindi: `hi-IN-SwaraNeural` (fallback `hi-IN-MadhurNeural`)
  - Marathi: `mr-IN-AarohiNeural` (fallback `mr-IN-ManoharNeural`)

---

## 3. Raspberry Pi, Camera & Network Config

### 3.1 Raspberry Pi SSH & Network Credentials
- **Primary Pi (`IOTREX_FINAL` gateway)**:
  - Hostname: `ossie.local` (last observed LAN IP: `10.191.167.194`)
  - Username: `ossie` | Password: `ossie123`
  - App Path on Pi: `/home/ossie/IOTREX_FINAL`
  - Systemd services: `envirox-camera.service`, `iotrex-final-bridge.service`, `iotrex-camera-tunnel.service`
- **Legacy Pi Camera Node**:
  - Hostname: `raspberrypi` (IP: `10.140.217.194`) | User: `vsit` | Service: `envirox-pi-cam.service`
- **Wi-Fi Credentials (from `firmware/config.h`)**:
  - `WIFI_SSID`: `"peter "` *(note trailing space)* (fallback SSID in backend: `"ossie"`)
  - `WIFI_PASSWORD`: `"ossie@123$"`
  - Host Telemetry Target: `SERVER_IP="10.140.217.250"`, `SERVER_PORT=5173`, `SERVER_PATH="/data"`

### 3.2 Camera Stream & Snapshot URLs (Port `8080`)
- **Frontend Env Vars**:
  - `CAMERA_STREAM_URL=http://ossie.local:8080/?action=stream`
  - `VITE_CAMERA_STREAM_URL=http://ossie.local:8080/?action=stream`
  - `ESP32_CAM_URL=http://ossie.local:8080/?action=stream`
  - `VITE_ESP32_CAM_URL=http://ossie.local:8080/?action=stream`
  - `VITE_PI_AI_BASE_URL=http://ossie.local:8001`
  - `VITE_PI_HOST=ossie.local`
- **Direct MJPG-Streamer Endpoints on Pi**:
  - MJPEG Live Stream: `http://ossie.local:8080/?action=stream`
  - Single JPEG Snapshot: `http://ossie.local:8080/?action=snapshot`
- **ESP32-CAM Fallback Config (`firmware/config.h`)**:
  - `ESP32_CAM_USE_STATIC_IP`: `false` (DHCP)
  - Static fallback: `192.168.43.21` | Gateway/DNS: `192.168.43.1` | Subnet: `255.255.255.0`
  - Flash LED endpoint on ESP32-CAM: `GET http://<cameraIp>/led?val=0|1`
- **Pi USB Frame Pusher (`capture_and_send.py`)**:
  - Posts Base64 JPEG every `0.25s` (`640x480`, quality `75`) to `POST /api/camera/pi-frame`:
  ```json
  {
    "device_id": "raspberrypi",
    "timestamp": 1727170000000,
    "content_type": "image/jpeg",
    "image_base64": "<base64_encoded_jpeg>"
  }
  ```

### 3.3 Raspberry Pi Bridge HTTP API (Port `8091` — `esp32_pi_bridge.py`)
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/wifi/status` (or `/api/status`) | Connected SSID, IP, signal %, available networks, `operational_mode`, `camera_url` |
| `GET` | `/api/wifi/scan` | Active `nmcli dev wifi rescan` + list |
| `POST` | `/api/wifi/connect` (or `/api/wifi/configure`) | Connect Pi to Wi-Fi `{ "ssid": "...", "password": "..." }` |
| `GET` | `/api/mode` | Current operational mode (`MODE_1_USB_SERIAL`, `MODE_2_DIRECT_WIFI`, `MODE_3_RASPBERRY_PI_WIFI`) |
| `GET` | `/api/telemetry` | Latest cached ESP32 telemetry JSON |
| `GET` | `/api/led/scan` | Scan BLE for SP621E LED controller |
| `GET` | `/api/led/status` | Cached SP621E state |
| `POST` | `/api/led/control` | Control SP621E `{ power, preset, rgb: [r,g,b], brightness, address }` |

### 3.4 SP621E (BanlanX v2) Bluetooth Grow Light Protocol
- **MAC Address**: `FF:FF:11:62:37:F2` (device UID in MongoDB: `IOTREX-SP621E-01`)
- **Service UUID**: `0000ffe0-0000-1000-8000-00805f9b34fb`
- **Write Char UUID**: `0000ffe1-0000-1000-8000-00805f9b34fb`
- **Commands (hex bytes)**:
  - Power ON / OFF: `A0 62 01 01` / `A0 62 01 00`
  - Solid Color Mode: `A0 63 01 BE`
  - RGB + Brightness: `A0 69 04 [R] [B] [G] [Level]` *(note: strip chip order is RBG — Green & Blue swapped)*
  - Brightness Only: `A0 66 01 [Level]`
  - Presets: `grow=(255,0,180,255)`, `veg=(80,100,255,255)`, `bloom=(255,30,60,255)`, `white=(255,255,255,255)`, `warm=(255,180,90,220)`

---

## 4. ESP32-S3 Hardware Pinout & Direct Sensor APIs

### 4.1 ESP32-S3 Direct HTTP & WebSocket API (Port `80`)
- **`GET http://<esp32-ip>/api/sensors`** (and **`WS ws://<esp32-ip>/ws`**):
  ```json
  {
    "water": { "ph": 7.0, "ph_voltage": 2.5, "ph_status": "NEUTRAL", "tds_ppm": 250.0, "tds_voltage": 0.85, "turbidity_adc": 4500, "turbidity_status": "VERY CLEAR" },
    "soil": { "raw_adc": 4676, "moisture_percent": 65.0, "status": "MODERATE" },
    "atmosphere": { "temperature_c": 26.5, "humidity_percent": 60.0, "temperature_status": "MODERATE", "dht_valid": true, "mq2_raw": 908, "mq2_status": "NORMAL", "rain_raw": 4000, "rain_status": "NO RAIN", "light_lux": 420.0, "light_valid": true },
    "controls": { "pump_mode": "AUTO", "pump_state": false, "pump_safety": "OK", "light_mode": "AUTO", "light_state": false },
    "system": { "ads_valid": true, "wifi_connected": true, "ip_address": "10.192.98.55", "uptime_seconds": 1200 }
  }
  ```
- **`POST http://<esp32-ip>/api/control`**:
  ```json
  { "pump": "ON | OFF | AUTO", "light": "ON | OFF | AUTO" }
  ```
- **USB Serial (`115200` baud)** CLI commands: `PUMP ON`, `PUMP OFF`, `PUMP AUTO`, `LIGHT ON`, `LIGHT OFF`, `LIGHT AUTO`, `SENSORS`, `STATUS`.

### 4.2 ESP32-S3 GPIO & I2C Pin Mapping
| Sensor / Actuator | Pin / Bus | Notes |
|---|---|---|
| **DHT22** (Temp & Humidity) | `GPIO 4` | Digital 2s sampling |
| **MQ-2** (Gas / Smoke) | `GPIO 10` | `ADC1_CHANNEL_9` |
| **Rain Sensor** | `GPIO 45` | Digital read with pull-up |
| **HC-SR04** (Tank Ultrasonic) | `GPIO 5` (`TRIG`) / `GPIO 18` (`ECHO`) | `23cm` = 0%, `2cm` = 100%; dry-run lockout `< 5%` |
| **Water Pump Relay** | `GPIO 17` | Active-LOW (`0 = ON`, `1 = OFF`) |
| **Grow Light Relay** | `GPIO 1` | Active-LOW (`0 = ON`, `1 = OFF`) |
| **ADS1115 16-bit ADC** (`0x48`) | I2C (`ESP-IDF: SDA GPIO 8 / SCL GPIO 9` or `Arduino: SDA GPIO 40 / SCL GPIO 41`) | `A0`: Water pH, `A1`: TDS, `A2`: Turbidity, `A3`: Capacitive Soil Moisture |
| **BH1750 Lux** (`0x23`) | I2C (`SDA GPIO 40 / SCL GPIO 41`) | Auto grow light threshold: `< 300 lux` (Pi bridge) |

### 4.3 Raspberry Pi Migration Pinout (GPIO + ADS1115)
- **I2C Bus**: `GPIO 2` (SDA, Pin 3), `GPIO 3` (SCL, Pin 5) -> `BH1750` (`0x23`), `SSD1306 OLED` (`0x3C`), `ADS1115` (`0x48`)
- **Digital**: `DHT22` -> `GPIO 4` (Pin 7, 10k pull-up to 3.3V); `Rain Sensor DO` -> `GPIO 17` (Pin 11)
- **ADS1115 (`0x48`)**: `A0` = MQ-2, `A1` = Soil Moisture v1.2, `A2` = pH Sensor, `A3` = Turbidity Sensor

---

## 5. YOLO11 AI Inference Server API (Port `8001`)

- **Models**:
  - `best.pt` / `best_ncnn_model`: IP102 Agricultural Pest Detection (102 classes)
  - `plant.pt` / `plant_ncnn_model`: PlantDoc Crop & Leaf Disease (29 classes)
  - `endangered.pt` / `endangered_ncnn_model`: IUCN Endangered Indian Flora + Leaf Symptoms (18 classes)
- **Limits & Thresholds**: `MAX_UPLOAD_BYTES = 10 MB`, `MAX_IMAGE_PIXELS = 25 MP`, `IMG_SIZE = 640`, `CONF_THRESHOLD = 0.25`, `PLANT_CONF_THRESHOLD = 0.18`, `ENDANGERED_SPECIES_MIN_CONF = 0.55`
- **Endpoints**:
  - `GET /health` -> model status & class counts
  - `POST /predict` (multipart `file`, header `X-AI-Key`)
  - `POST /predict/base64` (`{ "image": "data:image/jpeg;base64,...", "cropName": "...", "ai_type": "pest" | "disease" }`, header `X-AI-Key`)

---

## 6. Complete Frontend-to-Backend API Contract (`/api/*` & `/data`)

These are the endpoints the React frontend (`FINAL-SIH-WEB/src/`) expects from a backend server:

### Telemetry, Sensors & Charts
- `GET /data` (aliases: `/api/sensor/data`, `/api/data/sensor`) — Latest combined telemetry (`node1`, `node2`, flat fields)
- `POST /data` (aliases: `/api/sensor/data`, `/api/data/sensor`) — Ingest ESP32 / Pi gateway sensor JSON
- `GET /api/stream/live` — Server-Sent Events (`event: telemetry`) real-time stream
- `GET /api/environment/status` — Environment status & dataSource (`REDIS_FAST_CACHE`, `MONGODB_PRIMARY`, etc.)
- `GET /api/charts/history` — Refresh-proof historical chart ring buffer
- `GET /api/data/:table` & `POST /api/data/:table` — Query/insert MongoDB collections (`air_quality_logs`, `water_quality_logs`, `soil_moisture_logs`, `light_intensity_logs`, `plant_growth_logs`, `disease_detection_logs`, `pest_detection_logs`, `system_events`, `recommendations_intelligence`, `alerts`, etc.)
- `GET /api/overview` — Aggregated overview metrics
- `GET /api/health` — MongoDB & Redis health status
- `GET /api/calibration` & `POST /api/calibration` — 2-point sensor calibration config

### Camera & Raspberry Pi Endpoints
- `GET /api/camera/status` — Camera reachability, `cameraIp`, `streamUrl`, `flashLed`
- `GET /api/camera/stream` — Proxied live MJPEG stream
- `GET /api/camera/capture` — Single JPEG frame snapshot
- `POST /api/camera/stream-url` (alias `/api/esp32/stream-url`) — Update active stream URL/IP (auth required)
- `GET|POST /api/camera/led` — Toggle camera flash LED (`?val=0|1`) (auth required)
- `POST /api/camera/pi-frame` & `GET /api/camera/pi-frame` — Push/fetch Base64 Pi USB frame
- `GET /api/camera/pi-status` — Pi USB frame freshness status
- `GET /api/system/mode` — Operational mode (`MODE_1_USB_SERIAL`, `MODE_2_DIRECT_WIFI`, `MODE_3_RASPBERRY_PI_WIFI`)
- `GET /api/pi/wifi/status`, `GET /api/pi/wifi/scan`, `POST /api/pi/wifi/connect` — Proxies to Pi `:8091`
- `GET /api/pi/led/status`, `GET /api/pi/led/scan`, `POST /api/pi/led/control` — SP621E BLE control via MongoDB queue

### AI Diagnostics & Agronomy
- `GET /api/ai/server-url` & `POST /api/ai/server-url` — Get/update runtime YOLO11 server URL
- `GET /api/ai/live-frame-diagnose?mode=plant|pest&cropName=...&fast=1` — Grab live camera frame + run YOLO11
- `POST /api/ai/predict/pest` & `POST /api/ai/predict/disease` — Run YOLO11 on uploaded Base64 image
- `GET /api/ai/results`, `/api/ai/health`, `/api/ai/status`, `/api/ai/pest-frame`, `/api/ai/crop-nutrient-frame`, `/api/ai/annotated_frame` (also `/api/pi-ai/*`) — Proxies to `http://ossie.local:8001`
- `POST /api/crop/snapshot`, `GET /api/crop/latest-diagnosis`, `GET /api/crop/history`, `POST /api/crop/trigger-scan`
- `GET /api/air/model/info`, `POST /api/air/model/predict`, `GET /api/air/latest`
- `GET|POST /api/diagnosis`, `GET /api/agri/drought-et0`, `GET /api/agri/waterlogging-risk`, `GET /api/agri/nutrients`, `GET /api/agri/mandi-prices`
- `GET /api/govt/market-rates` — AGMARKNET + CACP MSP + Fertilizer MRPs
- `GET /api/weather/forecast` & `POST /api/weather/location` — Open-Meteo rain forecast & auto-skip

### Hardware Controls & ESP32 Serial
- `GET /api/controls` & `POST /api/controls` (`{ actuator_type, action }`) — `grow_lights`, `water_pump`, `filter_unit`, `exhaust_fan`, `spray_valve` (`ON|OFF|AUTO`)
- `GET /api/hardware/live` & `POST /api/hardware/control` — Used by `smart-farming-test-dashboard` (`:5174`)
- `GET /api/esp32/status`, `GET /api/esp32/ports`, `POST /api/esp32/connect`, `POST /api/esp32/disconnect`, `POST /api/esp32/command`

### Auth, Alerts, Notifications & Voice
- `POST /api/auth/register`, `POST /api/auth/login`
- `POST /api/alerts/:id/acknowledge`, `POST /api/alerts/:id/resolve`, `POST /api/alerts/:id/read`, `POST /api/alerts/read-all`
- `GET|POST /api/notifications/preferences`, `POST /api/notifications/recipient`, `GET|POST /api/user/notification-preferences`
- `POST /api/notifications/email/send`, `POST /api/notifications/email/test`
- `POST /api/notifications/sms/msg91/send`, `POST /api/notifications/sms/msg91/test`, `POST /api/notifications/sms/send`, `POST /api/notifications/sms/test`
- `GET|POST /api/webhook/whatsapp`, `GET|POST /api/whatsapp/krishi-brief`, `GET|POST /api/bot/simulate`, `POST /api/telegram/simulate`
- `GET /api/pi/ntfy/config`, `POST /api/pi/ntfy/test`
- `POST /api/tts` (`{ text, lang }`) — Neural MP3 speech synthesis
