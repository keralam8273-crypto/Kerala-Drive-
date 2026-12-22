// File: js/vehicles/mods/mod-dashboard.js
export const DASHBOARD_THEMES = [
  { id: 'amber', label: 'Classic Amber', accent: '#f59e0b' },
  { id: 'coastal', label: 'Coastal Teal', accent: '#0ea5a4' },
  { id: 'sport', label: 'Sport Crimson', accent: '#ef4444' },
  { id: 'ice', label: 'Ice White', accent: '#e2e8f0' },
];

export function applyDashboardTheme(themeId) {
  const theme = DASHBOARD_THEMES.find((t) => t.id === themeId) || DASHBOARD_THEMES[0];
  document.documentElement.style.setProperty('--accent', theme.accent);
}
