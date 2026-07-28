/**
 * wh3.js — module config extracted from "TR3SLOG Warehouse Movements.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['wmgr', 'wsup', 'recv', 'invctl', 'picker', 'packer', 'disp', 'compliance', 'finance', 'sysadmin'];

export const NAV_ICONS = {
  cons: 'M3 4h8v7H3zM13 4h8v7h-8zM8 13h8v7H8z',
  decons: 'M8 4h8v7H8z|M3 13h7v7H3zM14 13h7v7h-7',
  transfers: 'M3 10l9-5 9 5v10H3z|M9 20v-5h6v5|M12 5v10',
  pallets: 'M4 16h16v4H4z|M6 6h5v8H6zM13 6h5v8h-5z',
  containers: 'M3 7h18v11H3z|M7 7v11M11 7v11M15 7v11',
  cycle: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5|M12 9v4',
  physical: 'M5 5h14v14H5z|M8.5 10l2 2 4-4M8.5 15.5h7',
  adjust: 'M4 7h9M4 17h6|M17 5v6M14 8h6|M13 14l3 3 4-5'
};

export const PAGES = {
  cons: { roles: ['wmgr', 'wsup', 'packer'], blocks: [['scan', 'scan'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  decons: { roles: ['wmgr', 'wsup', 'recv'], blocks: [['scan', 'scan'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  transfers: { roles: ['wmgr', 'wsup', 'disp'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  pallets: { roles: ['wmgr', 'wsup', 'packer', 'disp'], blocks: [['scan', 'scan'], ['table', 'list'], ['form', 'form'], ['table', 'hist'], ['note', 'note']] },
  containers: { roles: ['wmgr', 'wsup', 'disp'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  cycle: { roles: ['wmgr', 'wsup', 'invctl'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['steps', 'steps'], ['note', 'note']] },
  physical: { roles: ['wmgr', 'invctl', 'finance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  adjust: { roles: ['wmgr', 'invctl', 'finance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'units', keys: ['cons', 'decons', 'transfers', 'pallets', 'containers'] },
  { key: 'counts', keys: ['cycle', 'physical', 'adjust'] }
];

export default {
  pack: 'wh3',
  badge: 'WH',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'wmgr',
  defaultScreen: 'cons',
  defaultStage: { cons: 2, transfers: 3, cycle: 1, physical: 2 },
  geo: null
};
