/**
 * ec1.js — module config extracted from "TR3SLOG Ecommerce Orders.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'invctl', 'picker', 'packer', 'returns', 'finance', 'support', 'opsadm', 'sysadmin'];

export const NAV_ICONS = {
  ecdash: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  stores: 'M4 8l1.5-4h13L20 8|M4 8h16v12H4z|M9 20v-6h6v6',
  cfg: 'circle:12,12,3.2|M12 4v2M12 18v2M4.9 8.5l1.7 1M17.4 14.5l1.7 1M4.9 15.5l1.7-1M17.4 9.5l1.7-1',
  sync: 'M4 12a8 8 0 0113.7-5.6M20 12a8 8 0 01-13.7 5.6|M18 4v3h-3M6 20v-3h3',
  inbox: 'M4 13h5l1.5 3h3L15 13h5|M4 13l2.5-8h11L20 13v6H4z',
  order: 'M6 3h9l4 4v14H6z|M9 12h7M9 16h5',
  validate: 'M5 12l4 4 10-10|M5 6h8'
};

export const PAGES = {
  ecdash: { roles: ['ecmgr', 'fmgr', 'opsadm', 'sysadmin'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'stores'], ['table', 'inv'], ['note', 'note']] },
  stores: { roles: ['ecmgr', 'opsadm', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  cfg: { roles: ['ecmgr', 'sysadmin'], sensitive: true, blocks: [['form', 'form'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  sync: { roles: ['ecmgr', 'opsadm', 'sysadmin'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  inbox: { roles: ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'support', 'opsadm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  order: { roles: ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'support'], blocks: [['panels', 'panels', { cols: 3 }], ['table', 'items'], ['timeline', 'timeline'], ['form', 'form'], ['note', 'note']] },
  validate: { roles: ['ecmgr', 'fmgr', 'support'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'integrations', keys: ['ecdash', 'stores', 'cfg', 'sync'] },
  { key: 'orders', keys: ['inbox', 'order', 'validate'] }
];

export default {
  pack: 'ec1',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'ecmgr',
  defaultScreen: 'ecdash',
  defaultStage: { sync: 3 },
  geo: null
};
