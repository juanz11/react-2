/**
 * wh2.js — module config extracted from "TR3SLOG Warehouse Inventory.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['wmgr', 'wsup', 'recv', 'invctl', 'picker', 'packer', 'disp', 'compliance', 'finance', 'sysadmin'];

export const NAV_ICONS = {
  inv: 'M4 6h16v12H4z|M4 10h16M9 10v8M15 10v8',
  find: 'circle:11,11,6|M15.5 15.5L20 20',
  sku: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z|M4 7.5l8 4.5 8-4.5M12 12v9',
  lots: 'M4 6h7v6H4zM13 6h7v6h-7|M8 12v6h8v-6',
  expiry: 'circle:12,12,9|M12 7v5l3.5 2',
  sensitive: 'M12 3l8 4v6c0 5-3.4 7.6-8 8-4.6-.4-8-3-8-8V7z|M12 9v4M12 16v.1',
  pick: 'M5 5h11l3 4v10H5z|M9 12h6M9 16h4',
  pack: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z|M4 7.5l8 4.5 8-4.5'
};

export const PAGES = {
  inv: { roles: ['wmgr', 'wsup', 'invctl', 'finance', 'sysadmin'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'byLoc'], ['table', 'byState'], ['note', 'note']] },
  find: { roles: ['wmgr', 'wsup', 'invctl', 'recv', 'picker', 'packer'], blocks: [['form', 'form'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  sku: { roles: ['wmgr', 'invctl', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  lots: { roles: ['wmgr', 'invctl', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['table', 'hist'], ['note', 'note']] },
  expiry: { roles: ['wmgr', 'wsup', 'invctl', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  sensitive: { roles: ['wmgr', 'wsup', 'compliance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  pick: { roles: ['wmgr', 'wsup', 'picker'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['scan', 'scan'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  pack: { roles: ['wmgr', 'wsup', 'packer'], blocks: [['scan', 'scan'], ['form', 'form'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'inventory', keys: ['inv', 'find', 'sku', 'lots'] },
  { key: 'fulfil', keys: ['expiry', 'sensitive', 'pick', 'pack'] }
];

export default {
  pack: 'wh2',
  badge: 'WH',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'wmgr',
  defaultScreen: 'inv',
  defaultStage: { pick: 1, pack: 2 },
  geo: null
};
