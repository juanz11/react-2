/**
 * wh5.js — module config extracted from "TR3SLOG Warehouse Resources.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['wmgr', 'wsup', 'recv', 'invctl', 'picker', 'packer', 'disp', 'compliance', 'finance', 'sysadmin'];

export const NAV_ICONS = {
  equip: 'M4 16h9V8H4z|M13 12h4l3 3v1h-7|circle:7,19,1.6|circle:17,19,1.6',
  staff: 'circle:9,8,3.2|M3.5 19c1.2-3 3.1-4.4 5.5-4.4S13.3 16 14.5 19|M16 6.5a3 3 0 010 5.6',
  productivity: 'M4 19V5M4 19h16M8 16V11M12 16V8M16 16v-4',
  capacity: 'M4 6h16v12H4z|M4 12h16M10 6v12',
  rules: 'M6 3h12v18H6z|M9 8h6M9 12h6M9 16h3',
  rates: 'M3 7h18v10H3zM3 11h18|M8 15h4',
  billing: 'M6 3h9l4 4v14H6zM15 3v4h4|M9 13h7M9 17h5',
  reports: 'M4 19V5M4 19h16|M7 15l4-5 3 3 4-6'
};

export const PAGES = {
  equip: { roles: ['wmgr', 'wsup', 'sysadmin'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  staff: { roles: ['wmgr', 'wsup'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  productivity: { roles: ['wmgr', 'wsup'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'byShift'], ['table', 'byPerson'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  capacity: { roles: ['wmgr', 'wsup', 'invctl'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['map', 'map'], ['table', 'list'], ['note', 'note']] },
  rules: { roles: ['wmgr', 'invctl', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['note', 'note']] },
  rates: { roles: ['wmgr', 'finance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['table', 'hist'], ['note', 'note']] },
  billing: { roles: ['wmgr', 'finance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  reports: { roles: ['wmgr', 'wsup', 'invctl', 'finance', 'sysadmin'], blocks: [['chips', 'filters'], ['cards', 'cards'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'resources', keys: ['equip', 'staff', 'productivity', 'capacity'] },
  { key: 'commercial', keys: ['rules', 'rates', 'billing', 'reports'] }
];

export default {
  pack: 'wh5',
  badge: 'WH',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'wmgr',
  defaultScreen: 'equip',
  defaultStage: {},
  geo: null
};
