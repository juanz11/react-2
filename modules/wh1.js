/**
 * wh1.js — module config extracted from "TR3SLOG Warehouse Receiving.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['wmgr', 'wsup', 'recv', 'invctl', 'picker', 'packer', 'disp', 'compliance', 'finance', 'sysadmin'];

export const NAV_ICONS = {
  wdash: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  whs: 'M3 10l9-5 9 5v10H3z|M8 20v-6h8v6',
  layout: 'M4 4h16v16H4z|M4 10h16M10 10v10|M14 4v6',
  recv: 'M4 8h13l3 4v6H4z|circle:8,18,1.8|circle:17,18,1.8|M8 8V4h6v4',
  unplanned: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  inspect: 'circle:11,11,6|M15.5 15.5L20 20|M9 11l1.6 1.6L14 9.6',
  labels: 'M4 6h11l5 6-5 6H4z|circle:8,12,1.6',
  putaway: 'M4 6h16v12H4z|M4 12h16M12 6v12|M8 15l2-2 2 2'
};

export const PAGES = {
  wdash: { roles: ['wmgr', 'wsup', 'invctl', 'sysadmin'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'flow'], ['table', 'alerts'], ['note', 'note']] },
  whs: { roles: ['wmgr', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['toggles', 'toggles'], ['note', 'note']] },
  layout: { roles: ['wmgr', 'wsup', 'invctl'], blocks: [['map', 'map'], ['table', 'locations'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  recv: { roles: ['wmgr', 'wsup', 'recv'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['scan', 'scan'], ['table', 'list'], ['form', 'form'], ['steps', 'steps'], ['note', 'note']] },
  unplanned: { roles: ['wmgr', 'wsup', 'recv'], blocks: [['form', 'form'], ['scan', 'scan'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  inspect: { roles: ['wmgr', 'wsup', 'recv', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['form', 'form'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  labels: { roles: ['wmgr', 'wsup', 'recv', 'packer'], blocks: [['chips', 'filters'], ['form', 'form'], ['table', 'list'], ['table', 'hist'], ['note', 'note']] },
  putaway: { roles: ['wmgr', 'wsup', 'recv', 'invctl'], blocks: [['scan', 'scan'], ['table', 'suggest'], ['panels', 'panels', { cols: 2 }], ['table', 'hist'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'setup', keys: ['wdash', 'whs', 'layout'] },
  { key: 'inbound', keys: ['recv', 'unplanned', 'inspect', 'labels', 'putaway'] }
];

export default {
  pack: 'wh1',
  badge: 'WH',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'wmgr',
  defaultScreen: 'wdash',
  defaultStage: { recv: 2 },
  geo: null
};
