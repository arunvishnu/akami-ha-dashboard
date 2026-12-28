# akami-ha-dashboard

Custom Home Assistant dashboard built with React + Vite. Replaces HA's Lovelace UI with a tab-based layout organized by floor and room.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Requires a `.env` file (gitignored), used for local development only:
```
VITE_HA_URL=https://home.arunvishnu.com
VITE_HA_TOKEN=your_long_lived_token
```

## Deploy pipeline

Push to `main` → GitHub Action builds → deploys built files to `deploy` branch → click **Update Dashboard** button in HA (runs `python3 /config/update_dashboard.py` via shell_command) → files land at `/config/www/ha-dashboard/`.

Dashboard is served at `/local/ha-dashboard/index.html` as a sidebar panel in HA.

**Never add `VITE_HA_TOKEN` to the deploy workflow or GitHub secrets.** The repo is public and Vite writes the value into the built JavaScript, which lands on the `deploy` branch. Also don't copy a local build to HA: it contains the token from `.env`.

`update_dashboard.py` downloads the `deploy` branch without logging in, so it only works while the repo is public.

**Caching:** HA serves `/local/` with `max-age` of 31 days, including `index.html`. Point the sidebar panel at `/local/ha-dashboard/loader.html` (`public/loader.html`), which redirects to `index.html?v=<timestamp>` so each load gets the latest build.

## Architecture

### HA connection
`src/context/HAContext.jsx` — single WebSocket connection shared across all components via React context. All components call `useHA()` which reads from this context. Address and token come from `src/config.js`. When served from `/local/`, it connects to the address the page was opened from, so LAN and public addresses both work. In local dev it uses `VITE_HA_URL`/`VITE_HA_TOKEN`, falling back to localStorage.

`src/hooks/useHA.js` — re-exports `useHA` from context. Import from here everywhere.

### Layout config
`src/layout.js` — **edit this file to add/remove rooms and entities**. Defines:
- `FLOORS` — tab list (Home, 1st Floor, 2nd Floor, Outdoor, Basement)
- `ROOMS` — each room with `floor`, `icon`, `label`, and `entities` (lights, fan, temperature, occupancy, media, switches, scenes, sensors)
- `FLOOR_ROOMS` — derived map of floor → room IDs
- `HOME_ENTITIES` — entities shown on the Home overview tab

### Components
- `Shell` — header (greeting, weather, on-count) and bottom dock navigation
- `home/` — tiles of the Home grid (featured room, media, activity, climate, all lights)
- `RoomCard` — compact card showing room status (lights on, temp, occupancy, fan, media)
- `RoomDetail` — slide-in panel (from right) with full room controls: scenes, lights+brightness, fan, switches, media, sensors
- `tabs/HomeTab` — weather, climate, occupancy grid, active media, quick controls (All Lights Off, Good Night)
- `dollhouse/` — 3D 1st and 2nd floor (three.js). Geometry, room-to-entity mapping and furniture are in `firstFloor.js` / `secondFloor.js`; coordinates are traced from the builder plans
- `tabs/FloorTab` — grid of RoomCards for a floor; manages which room's detail panel is open
- `EntityCard` — generic toggleable entity (switch, fan, automation)
- `LightCard` — light with on/off + brightness slider
- `ClimateCard` — thermostat with current/target temp and +/- adjust
- `MediaCard` — play/pause/skip/volume + album art

### Styles
Single CSS file at `src/styles/index.css`. Dark theme with CSS variables in `:root`. Key vars: `--bg`, `--surface`, `--surface-hover`, `--border`, `--accent`, `--on-color`.

## Key decisions
- One WebSocket per app (HAContext) — avoids multiple connections per card component
- `layout.js` is the single source of truth for what's shown — no localStorage config for the new tab-based layout
- No token in deployed builds — each browser asks for one on the setup screen and keeps it in localStorage (separately per address)
- `base: './'` in vite.config.js — required for relative asset paths when served from `/local/`
- Build output: `www/ha-dashboard/` (matches HA's `/local/` path convention)

## HA instance
- URL: `https://home.arunvishnu.com`
- Served via NGINX Proxy Manager (WebSocket support enabled)
- HA Yellow, HA OS 17.3, HA 2026.6.3

## HA MCP server
An MCP server for the HA instance is available. Use it (via `mcp__home-assistant__*` tools) when you need to:
- Look up current entity states, attributes, or history
- Discover entity IDs, device names, areas, or floors
- Call HA services (toggle lights, adjust climate, run scripts, etc.)
- Create or edit automations, helpers, scenes, or dashboards
- Verify that a code change reflects the real HA state

MCP tools are deferred — load schemas with `ToolSearch` before calling them. Load only the tools you need, not all at once. Before performing any HA config actions (automations, helpers, dashboards), read the `skill://home-assistant-best-practices/SKILL.md` resource first.
