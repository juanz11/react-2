/**
 * par.js — module config extracted from "TR3SLOG Partners and Carriers.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'exec', 'finance', 'ops', 'support', 'compliance', 'partner'];

export const NAV_ICONS = {
  pdash: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  dir: 'M3 17V8h11v9M14 11h4l3 3v3h-7|circle:7,18,1.8|circle:17,18,1.8',
  onboard: 'circle:10,8,3.2|M3.5 19c1.2-3 3.4-4.5 6.5-4.5|M16 12l2 2 4-4',
  capacity: 'M4 6h16v12H4z|M4 12h16M10 6v12',
  tender: 'M4 7h9l3 3H4z|M13 4l7 7|M6 14h8v6H6z',
  perf: 'M4 19V5M4 19h16M8 16V11M12 16V8M16 16v-4',
  settle: 'M3 7h18v10H3zM3 11h18|circle:8,14,1.4|M13 14h5'
};

export const PAGES = {
  pdash: { roles: ['super', 'ops', 'partner'], blocks: [['stats', 'stats', { cols: 3 }], ['table', 'work'], ['table', 'docs'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  dir: { roles: ['super', 'exec', 'ops', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  onboard: { roles: ['super', 'ops', 'compliance'], blocks: [['steps', 'steps'], ['form', 'form'], ['table', 'docs'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  capacity: { roles: ['super', 'ops', 'partner'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['table', 'reservations'], ['note', 'note']] },
  tender: { roles: ['super', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'eligible'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['table', 'hist'], ['note', 'note']] },
  perf: { roles: ['super', 'exec', 'ops', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  settle: { roles: ['super', 'finance', 'partner'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'network', keys: ['pdash', 'dir', 'onboard', 'capacity'] },
  { key: 'ops', keys: ['tender', 'perf', 'settle'] }
];

export default {
  pack: 'par',
  badge: 'PN',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'pdash',
  defaultStage: { onboard: 2, tender: 1, settle: 2 },
  geo: null
};
