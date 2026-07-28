/**
 * pv3.js — module config extracted from "TR3SLOG Privacy Security Controls.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['privadm', 'secadm', 'compliance', 'orgowner', 'ops', 'disp', 'support', 'clientadm', 'driver', 'auditor', 'sysadmin'];

export const NAV_ICONS = {
  transit: 'M4 12a8 8 0 0113.7-5.6M20 12a8 8 0 01-13.7 5.6|M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3',
  atrest: 'M4 6h16v5H4zM4 13h16v5H4z|circle:7,8.5,1|circle:7,15.5,1',
  keys: 'circle:8,12,4|M12 12h9M17 12v4M20 12v3',
  inventory: 'M4 5h16v14H4z|M4 10h16M4 15h16',
  classification: 'M4 6h11l5 6-5 6H4z|M8 12h6',
  accesslog: 'M6 3h9l4 4v14H6z|M9 12h7M9 16h5|M9 8h3',
  exportlog: 'M12 4v10|M8 10l4 4 4-4|M4 18h16v2H4z',
  anomalies: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  sessions: 'M4 5h16v11H4z|M9 20h6M12 16v4',
  mfa: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3|M12 14v3',
  devices: 'M7 3h10v18H7z|M10 6h4|circle:12,17,1.4',
  retention: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5|M12 9v4l3 2'
};

export const PAGES = {
  transit: { roles: ['secadm', 'sysadmin', 'compliance', 'auditor'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  atrest: { roles: ['secadm', 'sysadmin', 'compliance', 'auditor'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  keys: { roles: ['secadm', 'sysadmin'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  inventory: { roles: ['privadm', 'compliance', 'auditor', 'sysadmin'], blocks: [['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  classification: { roles: ['privadm', 'secadm', 'compliance', 'auditor'], blocks: [['table', 'list'], ['note', 'note']] },
  accesslog: { roles: ['privadm', 'secadm', 'compliance', 'auditor'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  exportlog: { roles: ['privadm', 'secadm', 'compliance', 'auditor'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  anomalies: { roles: ['secadm', 'privadm', 'compliance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  sessions: { roles: ['secadm', 'sysadmin', 'privadm'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  mfa: { roles: ['secadm', 'sysadmin', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  devices: { roles: ['secadm', 'ops', 'sysadmin'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  retention: { roles: ['privadm', 'compliance', 'orgowner'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'crypto', keys: ['transit', 'atrest', 'keys', 'inventory', 'classification'] },
  { key: 'audit', keys: ['accesslog', 'exportlog', 'anomalies', 'sessions', 'mfa', 'devices', 'retention'] }
];

export default {
  pack: 'pv3',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'secadm',
  defaultScreen: 'transit',
  defaultStage: {},
  geo: null
};
