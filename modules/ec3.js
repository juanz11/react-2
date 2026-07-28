/**
 * ec3.js — module config extracted from "TR3SLOG Ecommerce Preparation.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'invctl', 'picker', 'packer', 'returns', 'finance', 'support', 'opsadm', 'sysadmin'];

export const NAV_ICONS = {
  reserves: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3',
  replenish: 'M12 20V8|M7 13l5-5 5 5|M4 20h16',
  alerts: 'M6 9a6 6 0 1112 0v5l2 2H4l2-2z|M10 19h4',
  queue: 'M4 7h16M4 12h16M4 17h10|circle:19,17,1.6',
  pick: 'M5 5h11l3 4v10H5z|M9 12h6M9 16h4',
  pack: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z|M4 7.5l8 4.5 8-4.5',
  packrules: 'M4 7h16v13H4z|M4 11h16|M8 3v4M16 3v4'
};

export const PAGES = {
  reserves: { roles: ['ecmgr', 'fmgr', 'invctl'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  replenish: { roles: ['ecmgr', 'invctl', 'selleradm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  alerts: { roles: ['ecmgr', 'fmgr', 'invctl', 'selleradm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  queue: { roles: ['fmgr', 'picker', 'packer', 'opsadm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  pick: { roles: ['fmgr', 'picker'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['scan', 'scan'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  pack: { roles: ['fmgr', 'packer'], blocks: [['scan', 'scan'], ['form', 'form'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  packrules: { roles: ['fmgr', 'ecmgr', 'opsadm'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'inventory', keys: ['reserves', 'replenish', 'alerts'] },
  { key: 'prep', keys: ['queue', 'pick', 'pack', 'packrules'] }
];

export default {
  pack: 'ec3',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'fmgr',
  defaultScreen: 'reserves',
  defaultStage: { pick: 2, pack: 1 },
  geo: null
};
