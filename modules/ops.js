/**
 * ops.js — module config extracted from "TR3SLOG Advanced Operations.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'exec', 'finance', 'ops', 'support', 'compliance', 'partner'];

export const NAV_ICONS = {
  tower: 'M12 3v18|M7 21l5-6 5 6|M6 7l6-3 6 3|M8 11h8',
  routeopt: 'circle:6,6,2.4|circle:18,18,2.4|M8 6h6a4 4 0 010 8H9a3 3 0 000 6h6',
  forecast: 'M4 19V5M4 19h16|M7 15l4-5 3 3 4-6',
  capplan: 'M4 6h16v12H4z|M8 6v12M12 6v12M16 6v12',
  assign: 'M4 7h10M4 12h10M4 17h6|M17 9l3 3-3 3',
  exrules: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  tasks: 'M5 5h14v14H5z|M8.5 10l2 2 4-4M8.5 15.5h7',
  shifts: 'M4 6h16v14H4z|M4 10h16M8 4v4M16 4v4|M9 14h2M14 14h2'
};

export const PAGES = {
  tower: { roles: ['super', 'exec', 'ops', 'support'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'issues'], ['table', 'priority'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  routeopt: { roles: ['super', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'compare'], ['panels', 'panels', { cols: 2 }], ['table', 'routes'], ['steps', 'steps'], ['note', 'note']] },
  forecast: { roles: ['super', 'exec', 'ops', 'finance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  capplan: { roles: ['super', 'exec', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  assign: { roles: ['super', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['table', 'hist'], ['note', 'note']] },
  exrules: { roles: ['super', 'ops', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  tasks: { roles: ['super', 'ops', 'support', 'compliance', 'finance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  shifts: { roles: ['super', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'control', keys: ['tower', 'routeopt', 'forecast', 'capplan'] },
  { key: 'automation', keys: ['assign', 'exrules', 'tasks', 'shifts'] }
];

export default {
  pack: 'ops',
  badge: 'OP',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'tower',
  defaultStage: { routeopt: 2, shifts: 1 },
  geo: null
};
