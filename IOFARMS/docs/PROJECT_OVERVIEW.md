# IOFARMS — Project Overview & Phase 0 Repository Audit

> **Parent Ecosystem:** IOTREX  
> **Product:** IOFARMS — Digital Farm Intelligence & Digital Farm Twin SaaS  
> **Companion Product (Independent):** IOGREEN — Physical Farm Intelligence (IoT hardware, sensors, relays, live camera)  
> **Current Phase:** Phase 0 — Repository Audit & Technical Planning  

---

## 1. Phase 0 Repository Audit

### 1.1 Workspace Structure (`/Users/oswaldo/Desktop/IOT`)
| Folder | Role | Current Stack / Contents | Status |
|---|---|---|---|
| `IOTREX/` | Parent ecosystem archive & original web platform (`FINAL-SIH-WEB`, `smart-farming-test-dashboard`, `docs/`, `INFO.md`) | React 19, Vite 8, Tailwind CSS v4, shadcn/ui, ReactBits, Aceternity UI, Chart.js | Frontend-only (`npm run build` verified); backend removed & preserved in `INFO.md` |
| `IOGREEN/` | Independent Physical Farm Intelligence frontend (copied from `IOTREX/FINAL-SIH-WEB`) | React 19, Vite 8, Tailwind CSS v4, shadcn/ui, ReactBits, Aceternity UI, Chart.js | Independent build verified (`176ms`); owns physical IoT UI (Air, Water, Soil sensors, Relays, Pi Camera, ESP32) |
| `IOFARMS/` | Independent Digital Farm Twin & Agricultural Intelligence SaaS | Green-field architecture (Phase 0 documentation complete; Phase 1 shell next) | Planned: React + TypeScript + Vite + Tailwind v4 + shadcn/ui + MapLibre GL JS + Recharts + TanStack Query + Zod |

### 1.2 Reusable Assets & Capabilities Identified in `IOTREX` / `IOGREEN`
- **UI Registry Setup:** Tailwind CSS v4 (`@tailwindcss/vite`), `shadcn/ui`, `@react-bits` (`https://reactbits.dev/r/{name}.json`), `@aceternity` (`https://ui.aceternity.com/registry/{name}.json`), `@shadcnio` (`https://www.shadcn.io/r/{name}.json`, requires `SHADCNIO_TOKEN`).
- **Mobbin MCP:** Installed (`mobbin_mobbin`), requires paid Mobbin plan (`UNAVAILABLE` until upgraded).
- **External API & Hardware Reference (`INFO.md`):** Preserves MongoDB Atlas, legacy Supabase (`cuszmxwcvujmlsskiqby.supabase.co`), Open-Meteo, AGMARKNET, Raspberry Pi camera/bridge endpoints, and ESP32 sensor contracts for future optional IOGREEN adapter integration.
- **No Existing IOFARMS Backend/Database:** Backend was previously removed; IOFARMS will be built cleanly on **Node.js + Express + TypeScript** (modular monolith) + **Supabase PostgreSQL + PostGIS + Auth + Storage** + **Python FastAPI AI Workers**.

### 1.3 Target Dependencies for IOFARMS (Phase 1+)
- **Frontend:** `react`, `react-dom`, `typescript`, `vite`, `tailwindcss`, `@tailwindcss/vite`, `react-router-dom`, `@tanstack/react-query`, `zod`, `react-hook-form`, `maplibre-gl`, `@mapbox/mapbox-gl-draw` (or MapLibre Draw / Terra Draw), `@turf/turf`, `recharts`, `lucide-react`, `motion`, `clsx`, `tailwind-merge`, `class-variance-authority`, `i18next`, `react-i18next`.
- **Main Backend (Phase 2+):** `express`, `typescript`, `@supabase/supabase-js`, `pg`, `zod`, `bullmq`, `ioredis`, `pino`, `helmet`, `cors`.
- **AI Workers (Phase 7–13):** `fastapi`, `uvicorn`, `pydantic`, `rasterio`, `shapely`, `pyproj`, `pystac-client`, `opencv-python-headless`, `torch`, `ultralytics`, `scikit-learn`, `paddleocr`, `celery` / `redis`.

---

## 2. Product Identity & Philosophy

**Core Loop:**
`OBSERVE → ANALYSE → LOCATE → ASSESS → NOTIFY → INSPECT → INVESTIGATE → LEARN`

**Three Core Engines:**
1. **Farm Observation Engine:** Satellite (Sentinel-2), Drone uploads, Weather (Open-Meteo), Soil reports (OCR + verification), optional IOGREEN telemetry, farmer inspections.
2. **Agricultural Intelligence Engine:** Vegetation segmentation (U-Net), crop/disease/pest vision, anomaly detection, historical comparison, Crop Doctor contextual reasoning, Crop Risk Prediction, evidence fusion.
3. **Farmer Action Engine:** Geographical anomaly alerts, mobile-first inspection lifecycle, investigation reports, operational ledgers, analytics, and immutable farm history.

---

## 3. IOTREX Ecosystem Separation (Non-Negotiable)

| Dimension | IOGREEN (Physical) | IOFARMS (Digital Twin) |
|---|---|---|
| Primary Responsibility | Physical IoT sensors, ESP32/Pi hardware, pumps, grow lights, relays, live camera | Digital mapping, Sentinel-2 satellite, drone vision, soil OCR, weather, Crop Doctor, risk, farm ops & finance |
| Standalone Requirement | Runs independently | **Must function 100% without IOGREEN** (Scenario A) |
| Integration Mode | Hardware owner | Consumes permissioned read-only telemetry via controlled `IOGREENIntegrationService` (Scenario B) |
| UI Coupling | Separate app (`IOGREEN/`) | Separate app (`IOFARMS/`) — never merge dashboards |

---

## 4. Digital Farm Twin & Six Logical Domains

1. **Domain A — Spatial:** Farms, versioned boundaries, virtual sections, PostGIS polygons, soil sample points, sensor locations (historical), irrigation assets, anomaly polygons.
2. **Domain B — Agricultural:** Crop catalog, varieties, non-destructive crop cycles, planting dates, farmer-confirmed vs estimated growth stages, harvests.
3. **Domain C — Environmental:** Open-Meteo weather observations/forecasts, soil laboratory reports, optional IOGREEN moisture/water readings.
4. **Domain D — Observation:** Sentinel-2 catalogue items, drone flights/uploads, ground/inspection photos, image quality reports, capture timestamps.
5. **Domain E — Intelligence:** NDVI/NDRE rasters, U-Net masks, anomaly candidates, affected areas, evidence records, Crop Doctor investigations, risk assessments.
6. **Domain F — Operational:** Farm activities, irrigation schedules/records, expenses (INR default), harvest & sales records, notifications, chronological farm history.

### Farm Intelligence Snapshot & Coverage
- **Farm Intelligence Snapshot:** Immutable point-in-time record answering *"What did IOFARMS know about this farm on date X?"* — explicitly flagging missing/stale sources without silently merging incompatible dates.
- **Farm Intelligence Coverage (%):** Measures data completeness (boundary, crops, satellite, drone, soil, weather, optional sensors, history). **Strictly separated from crop health** — 100% coverage does not imply healthy crops, and low coverage does not imply unhealthy crops.
