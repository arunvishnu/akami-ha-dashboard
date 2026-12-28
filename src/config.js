// When served by Home Assistant (/local/...), connect back to the same address
// the page was opened from, so both the LAN and public addresses work.
export const SERVED_BY_HA = window.location.pathname.startsWith('/local/')

// Elsewhere (npm run dev), use VITE_HA_URL or the value saved on the setup screen.
export function getHaUrl() {
  if (SERVED_BY_HA) return window.location.origin
  return import.meta.env.VITE_HA_URL || localStorage.getItem('ha_url') || ''
}

export function getHaToken() {
  return import.meta.env.VITE_HA_TOKEN || localStorage.getItem('ha_token') || ''
}
