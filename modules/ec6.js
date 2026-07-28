/**
 * ec6.js — module config extracted from "TR3SLOG Ecommerce Shipping and Billing.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'invctl', 'picker', 'packer', 'returns', 'finance', 'support', 'opsadm', 'sysadmin'];

export const NAV_ICONS = {
  carriers: 'M3 17V8h11v9M14 11h4l3 3v3h-7|circle:7,18,1.8|circle:17,18,1.8',
  shipmethod: 'M4 7h9M4 12h9M4 17h6|M16 9l3 3-3 3',
  tracking: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|circle:12,10,2.6',
  notifications: 'M6 9a6 6 0 1112 0v5l2 2H4l2-2z|M10 19h4',
  fbilling: 'M6 3h9l4 4v14H6z|M9 13h7M9 17h5',
  srates: 'M3 7h18v10H3zM3 11h18|M8 15h4',
  settlements: 'M4 6h16v12H4z|M4 10h16|circle:9,14,1.5|M13 14h4',
  ecreports: 'M4 19V5M4 19h16|M7 15l4-5 3 3 4-6',
  analytics: 'M4 19V5M4 19h16M8 16V11M12 16V8M16 16v-4',
  incidents: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  disputes: 'M4 5h16v10H9l-5 4z|M9 9h6M9 12h4',
  sla: 'circle:12,12,9|M12 7v5l3.5 2',
  channelcfg: 'M4 5h16v14H4z|M4 9h16M9 9v10',
  fulfilcfg: 'circle:12,12,3.2|M12 4v2M12 18v2M4.9 8.5l1.7 1M17.4 14.5l1.7 1M4.9 15.5l1.7-1M17.4 9.5l1.7-1'
};

export const PAGES = {
  carriers: { roles: ['fmgr', 'ecmgr', 'opsadm'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  shipmethod: { roles: ['fmgr', 'packer', 'ecmgr'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  tracking: { roles: ['fmgr', 'support', 'selleradm', 'selleruser', 'ecmgr'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['timeline', 'timeline'], ['note', 'note']] },
  notifications: { roles: ['ecmgr', 'support', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  fbilling: { roles: ['finance', 'ecmgr', 'selleradm'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  srates: { roles: ['finance', 'ecmgr'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  settlements: { roles: ['finance', 'ecmgr', 'selleradm'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  ecreports: { roles: ['ecmgr', 'fmgr', 'finance', 'selleradm'], blocks: [['chips', 'filters'], ['cards', 'cards'], ['note', 'note']] },
  analytics: { roles: ['ecmgr', 'fmgr', 'opsadm'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  incidents: { roles: ['ecmgr', 'fmgr', 'support', 'selleradm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  disputes: { roles: ['ecmgr', 'finance', 'selleradm', 'fmgr'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  sla: { roles: ['ecmgr', 'fmgr', 'opsadm'], blocks: [['table', 'list'], ['toggles', 'toggles'], ['note', 'note']] },
  channelcfg: { roles: ['ecmgr', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  fulfilcfg: { roles: ['ecmgr', 'fmgr', 'sysadmin'], sensitive: true, blocks: [['form', 'form'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'shipping', keys: ['carriers', 'shipmethod', 'tracking', 'notifications'] },
  { key: 'commercial', keys: ['fbilling', 'srates', 'settlements', 'ecreports', 'analytics', 'incidents', 'disputes', 'sla', 'channelcfg', 'fulfilcfg'] }
];

export default {
  pack: 'ec6',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'ecmgr',
  defaultScreen: 'carriers',
  defaultStage: {},
  geo: null
};
