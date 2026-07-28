/**
 * cfg.js — module config extracted from "TR3SLOG Platform Configuration.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'finance', 'support', 'compliance', 'ops'];

export const NAV_ICONS = {
  markets: 'circle:12,12,9|M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18',
  zones: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|circle:12,10,2.6',
  statuses: 'M5 7h14M5 12h14M5 17h9|circle:19,17,1.6',
  doctpl: 'M6 3h9l4 4v14H6zM15 3v4h4|M9 13h7M9 17h5',
  settings: 'circle:12,12,3.2|M12 4v2M12 18v2M4.9 8.5l1.7 1M17.4 14.5l1.7 1M4.9 15.5l1.7-1M17.4 9.5l1.7-1',
  health: 'M3 13h4l2-5 3 9 2-4h7'
};

export const PAGES = {
  markets: { roles: ['super', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  zones: { roles: ['super', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  statuses: { roles: ['super', 'ops'], blocks: [['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  doctpl: { roles: ['super', 'ops', 'finance'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  settings: { roles: ['super'], sensitive: true, blocks: [['form', 'company'], ['form', 'defaults'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  health: { roles: ['super'], sensitive: true, blocks: [['stats', 'stats', { cols: 3 }], ['table', 'services'], ['table', 'jobs'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'markets', keys: ['markets', 'zones', 'statuses'] },
  { key: 'system', keys: ['doctpl', 'settings', 'health'] }
];

export default {
  pack: 'cfg',
  badge: 'PC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'markets',
  defaultStage: {},
  geo: null
};
