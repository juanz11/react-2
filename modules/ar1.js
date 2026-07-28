/**
 * ar1.js — module config extracted from "TR3SLOG GPS Ingestion.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['sysadmin', 'arch', 'devops', 'secadm', 'backend', 'mobile', 'datadm', 'qa', 'privadm', 'ops'];

export const NAV_ICONS = {
  dash: 'M4 5h16v14H4z|M4 10h16M9 10v9',
  devices: 'M7 3h10v18H7z|M10 6h4|circle:12,17,1.4',
  capture: 'circle:12,12,3|M12 3v3M12 18v3M3 12h3M18 12h3',
  ingest: 'M12 4v10|M8 10l4 4 4-4|M4 18h16v2H4z',
  batch: 'M4 6h16v4H4z|M4 12h16v4H4z|M8 18h8',
  deviceauth: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3|M12 14v3',
  validation: 'M4 12l5 5L20 6|M4 19h16',
  quality: 'M4 16c3 0 4-8 8-8s5 8 8 8|M4 20h16',
  tracker: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z|circle:12,10,2.4',
  trackersync: 'M20 12a8 8 0 11-3-6.2M20 4v5h-5|circle:12,12,2'
};

export const PAGES = {
  dash: { roles: ['sysadmin', 'arch', 'devops', 'secadm'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  devices: { roles: ['sysadmin', 'devops', 'secadm', 'ops', 'mobile'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  capture: { roles: ['arch', 'mobile', 'devops', 'privadm', 'ops'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  ingest: { roles: ['arch', 'backend', 'devops', 'qa'], sensitive: true, blocks: [['code', 'code'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  batch: { roles: ['arch', 'backend', 'mobile', 'qa'], sensitive: true, blocks: [['code', 'code'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  deviceauth: { roles: ['secadm', 'arch', 'backend', 'mobile'], sensitive: true, blocks: [['steps', 'steps'], ['table', 'list'], ['note', 'note']] },
  validation: { roles: ['arch', 'backend', 'secadm', 'privadm'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  quality: { roles: ['arch', 'backend', 'datadm', 'qa'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  tracker: { roles: ['arch', 'devops', 'datadm', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  trackersync: { roles: ['arch', 'backend', 'devops', 'qa'], blocks: [['steps', 'steps'], ['table', 'list'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'ingest', keys: ['dash', 'ingest', 'batch', 'validation'] },
  { key: 'devices', keys: ['devices', 'capture', 'deviceauth'] },
  { key: 'tracker', keys: ['quality', 'tracker', 'trackersync'] }
];

export default {
  pack: 'ar1',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'arch',
  defaultScreen: 'dash',
  defaultStage: {},
  geo: null
};
