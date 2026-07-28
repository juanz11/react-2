/**
 * ec2.js — module config extracted from "TR3SLOG Ecommerce Sellers.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ecmgr', 'fmgr', 'selleradm', 'selleruser', 'invctl', 'picker', 'packer', 'returns', 'finance', 'support', 'opsadm', 'sysadmin'];

export const NAV_ICONS = {
  sellers: 'circle:9,8,3.2|M3.5 19c1.2-3 3.1-4.4 5.5-4.4S13.3 16 14.5 19|M16 6.5a3 3 0 010 5.6',
  onboard: 'circle:10,8,3.2|M3.5 19c1.2-3 3.4-4.5 6.5-4.5|M16 12l2 2 4-4',
  portal: 'M4 5h16v14H4z|M4 9h16M8 9v10',
  catalog: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z|M4 7.5l8 4.5 8-4.5M12 12v9',
  variants: 'M4 6h7v7H4z|M13 6h7v7h-7|M8.5 16v4M15.5 16v4',
  sinv: 'M4 6h16v12H4z|M4 10h16M9 10v8M15 10v8',
  isync: 'M4 12a8 8 0 0113.7-5.6M20 12a8 8 0 01-13.7 5.6|M18 4v3h-3M6 20v-3h3'
};

export const PAGES = {
  sellers: { roles: ['ecmgr', 'selleradm', 'opsadm', 'finance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  onboard: { roles: ['selleradm', 'opsadm', 'ecmgr'], blocks: [['steps', 'steps'], ['form', 'form'], ['table', 'docs'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  portal: { roles: ['selleruser', 'selleradm', 'ecmgr'], blocks: [['stats', 'stats', { cols: 3 }], ['table', 'orders'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  catalog: { roles: ['ecmgr', 'selleradm', 'selleruser', 'invctl'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  variants: { roles: ['ecmgr', 'selleradm', 'selleruser', 'invctl'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  sinv: { roles: ['ecmgr', 'fmgr', 'invctl', 'selleradm', 'selleruser'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  isync: { roles: ['ecmgr', 'invctl', 'sysadmin'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'sellers', keys: ['sellers', 'onboard', 'portal'] },
  { key: 'catalog', keys: ['catalog', 'variants', 'sinv', 'isync'] }
];

export default {
  pack: 'ec2',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'ecmgr',
  defaultScreen: 'sellers',
  defaultStage: { onboard: 2 },
  geo: null
};
