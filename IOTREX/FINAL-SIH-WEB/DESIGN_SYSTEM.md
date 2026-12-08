# IOTREX Frontend Design System & Component Registries

## 1. Configured UI Stack (`FINAL-SIH-WEB`)
- **Framework:** React 19 + Vite 8 (JSX, `@/*` alias -> `./src/*` in `vite.config.js` & `jsconfig.json`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `tw-animate-css` in `src/index.css`)
- **Motion & Icons:** `motion` (`motion/react`), `lucide-react`, `@tabler/icons-react`, `radix-ui`
- **Utilities:** `src/lib/utils.js` (`cn()`)

---

## 2. Registries Configured in `components.json`

### Official shadcn/ui
Already initialized (`style: "new-york"`, `tsx: false`).
Installed starter components:
- `src/components/ui/button.jsx`
- `src/components/ui/card.jsx`
- `src/components/ui/badge.jsx`

Add more components:
```bash
npx shadcn@latest add dialog tabs select input switch tooltip sheet -y
```

### shadcn.io (`@shadcnio`)
Configured in `components.json`:
- Registry URL: `https://www.shadcn.io/r/{name}.json`
- Auth: Requires `SHADCNIO_TOKEN` in `.env.local`:
  ```env
  SHADCNIO_TOKEN=your_shadcnio_token_here
  ```
- Usage once token is added:
  ```bash
  npx shadcn@latest add @shadcnio/<component-or-block>
  ```

### ReactBits (`@react-bits` — `https://reactbits.dev/`)
Configured in `components.json` (public, no token required):
- Registry URL: `https://reactbits.dev/r/{name}.json`
- Always use `-JS-TW` flavor for this JSX + Tailwind project.
- Installed starter component:
  - `src/components/BlurText.jsx` (`@react-bits/BlurText-JS-TW`)
- Add more components:
  ```bash
  npx shadcn@latest add @react-bits/<ComponentName>-JS-TW -y
  ```

### Aceternity UI (`@aceternity` — `https://ui.aceternity.com/`)
Configured in `components.json` (public, no token required; auto-converted to `.jsx` via `tsx: false`):
- Registry URL: `https://ui.aceternity.com/registry/{name}.json`
- Installed starter component:
  - `src/components/ui/bento-grid.jsx` (`@aceternity/bento-grid`)
- Add more components:
  ```bash
  npx shadcn@latest add @aceternity/<component-name> -y
  ```

### Mobbin (`mobbin_mobbin` MCP)
- Mobbin MCP plugin is installed in this environment, but calling it currently returns:
  `Mobbin MCP requires a paid plan` (`https://mobbin.com/pricing`).
- Once upgraded/authenticated on Mobbin, `search_screens`, `search_sections`, and `search_flows` can be used directly.

---

## 3. Design Direction & `recent.design` References
Reference source: `https://recent.design/` (`Websites`, `Interface`, `SaaS`, `Technology`, `Startup`, `Product`, `Motion`).

Key patterns to apply when redesigning IOTREX's frontend:
1. **Bento-First Telemetry & Feature Architecture** (`@aceternity/bento-grid` + `@/components/ui/card`): Modular asymmetric grids for live Air, Water, Soil, Camera, and AI Vision modules with crisp 1px borders and clean spacing.
2. **Editorial Typography + Kinetic Headlines** (`@react-bits/BlurText-JS-TW`): High-contrast hero and section titles paired with restrained body copy and monospace metric readouts (`tabular-nums`).
3. **Tactile Surfaces & Restrained Depth**: Pure light-first precision surfaces (`#ffffff` / `#f4f4f5` / `#14532d` botanical accent) with subtle hairline borders, frosted glass overlays only on floating controls/modals, and crisp status pills (`@/components/ui/badge`).
4. **Purposeful Micro-Interactions** (`motion/react`): Smooth view-triggered reveals, hover elevation, and clear state transitions for live hardware/AI panels.
