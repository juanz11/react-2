/**
 * ec4.js — module config extracted from "TR3SLOG Ecommerce Fulfillment.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'invctl', 'picker', 'packer', 'returns', 'finance', 'support', 'opsadm', 'sysadmin'];

export const NAV_ICONS = {
  shiplabels: 'M4 6h11l5 6-5 6H4z|circle:8,12,1.6',
  prodlabels: 'M5 5h9l5 5v9H5z|M9 13h6M9 16h4',
  fulfil: 'M4 12l4 4 12-12|M4 6h8',
  frules: 'M4 7h10M4 12h10M4 17h6|M17 9l3 3-3 3',
  split: 'M8 4h8v6H8z|M3 14h7v6H3zM14 14h7v6h-7|M12 10v4',
  consolidate: 'M3 4h7v6H3zM14 4h7v6h-7|M7 14h10v6H7z|M12 10v4',
  backorders: 'circle:12,12,9|M12 7v5l3.5 2',
  cancelled: 'circle:12,12,9|M8.5 8.5l7 7M15.5 8.5l-7 7'
};

export const PAGES = {
  shiplabels: { roles: ['fmgr', 'packer', 'opsadm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['form', 'form'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  prodlabels: { roles: ['fmgr', 'packer', 'invctl', 'opsadm'], blocks: [['chips', 'filters'], ['form', 'form'], ['table', 'list'], ['table', 'hist'], ['note', 'note']] },
  fulfil: { roles: ['fmgr', 'ecmgr', 'support', 'opsadm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['steps', 'steps'], ['table', 'events'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  frules: { roles: ['fmgr', 'ecmgr', 'opsadm'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  split: { roles: ['fmgr', 'ecmgr', 'selleradm'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  consolidate: { roles: ['fmgr', 'ecmgr'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  backorders: { roles: ['fmgr', 'ecmgr', 'support', 'selleradm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  cancelled: { roles: ['fmgr', 'ecmgr', 'support', 'finance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'labels', keys: ['shiplabels', 'prodlabels'] },
  { key: 'flow', keys: ['fulfil', 'frules', 'split', 'consolidate', 'backorders', 'cancelled'] }
];

export default {
  pack: 'ec4',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'fmgr',
  defaultScreen: 'shiplabels',
  defaultStage: { fulfil: 5, consolidate: 3 },
  geo: null
};
