# IOFARMS — Digital Farm Intelligence & Digital Farm Twin

**Parent Ecosystem:** IOTREX  
**Product Separation:** Independent from `IOGREEN` (Physical IoT Farm Intelligence). Functions 100% standalone without hardware, with optional permissioned `IOGREEN` telemetry integration.

## Phase 0 Architecture & Planning Documentation
- [PROJECT_OVERVIEW.md](./docs/PROJECT_OVERVIEW.md) — Repository audit, product vision, digital farm twin & 6 domains
- [SYSTEM_ARCHITECTURE.md](./docs/SYSTEM_ARCHITECTURE.md) — 7-layer master data flow & 8 Mermaid pipeline diagrams
- [DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md) — Complete 14-domain Supabase PostgreSQL + PostGIS schema
- [API_SPECIFICATION.md](./docs/API_SPECIFICATION.md) — Versioned `/api/v1` REST contracts, AI Inference contract & job state machines
- [AI_MODEL_ARCHITECTURE.md](./docs/AI_MODEL_ARCHITECTURE.md) — 12 specialised AI models, evidence provenance & explanation engine
- [SATELLITE_PIPELINE.md](./docs/SATELLITE_PIPELINE.md) — IO Sentinel (CDSE STAC v1, farm-level cloud masking, NDVI/NDRE)
- [GEOSPATIAL_ARCHITECTURE.md](./docs/GEOSPATIAL_ARCHITECTURE.md) — MapLibre GL JS, PostGIS, 16 layers, 6 modes & 5 area states
- [UI_UX_DESIGN_SYSTEM.md](./docs/UI_UX_DESIGN_SYSTEM.md) — Visual identity, semantic tokens, 16-page routes & 32+ components
- [SECURITY_PLAN.md](./docs/SECURITY_PLAN.md) — Supabase Auth, RBAC, RLS tenant isolation, private storage & audit logs
- [DEVELOPMENT_ROADMAP.md](./docs/DEVELOPMENT_ROADMAP.md) — Controlled Phases 0–16 & First vs Advanced Release matrix
- [TESTING_PLAN.md](./docs/TESTING_PLAN.md) — Unit, geospatial, integration, 22-step E2E & real-farm validation
- [IMPLEMENTATION_STATUS.md](./docs/IMPLEMENTATION_STATUS.md) — Living implementation checklist (`REAL / SIMULATED / PLANNED / UNAVAILABLE`)
