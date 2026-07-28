/**
 * ec5.js — module config extracted from "TR3SLOG Ecommerce Returns.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'invctl', 'picker', 'packer', 'returns', 'finance', 'support', 'opsadm', 'sysadmin'];

export const NAV_ICONS = {
  requests: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5',
  rma: 'M6 3h9l4 4v14H6z|M9 12h7M9 16h4',
  receive: 'M4 8h13l3 4v6H4z|circle:8,18,1.8|circle:17,18,1.8',
  inspect: 'circle:11,11,6|M15.5 15.5L20 20|M9 11l1.6 1.6L14 9.6',
  refunds: 'M3 7h18v10H3zM3 11h18|M8 15h4',
  exchanges: 'M4 8h12l-3-3M20 16H8l3 3',
  disposition: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z|M8 12h8'
};

export const PAGES = {
  requests: { roles: ['returns', 'support', 'fmgr', 'selleradm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  rma: { roles: ['returns', 'support', 'fmgr'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  receive: { roles: ['returns', 'fmgr', 'invctl'], blocks: [['scan', 'scan'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  inspect: { roles: ['returns', 'fmgr', 'invctl'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  refunds: { roles: ['returns', 'finance', 'support'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  exchanges: { roles: ['returns', 'support', 'fmgr'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  disposition: { roles: ['returns', 'fmgr', 'selleradm', 'finance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'returns', keys: ['requests', 'rma', 'receive', 'inspect'] },
  { key: 'resolution', keys: ['refunds', 'exchanges', 'disposition'] }
];

export default {
  pack: 'ec5',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'returns',
  defaultScreen: 'requests',
  defaultStage: {},
  geo: null
};
