/**
 * pv1.js — module config extracted from "TR3SLOG Privacy GPS Tracking.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['privadm', 'secadm', 'compliance', 'orgowner', 'ops', 'disp', 'support', 'clientadm', 'driver', 'auditor', 'sysadmin'];

export const NAV_ICONS = {
  pdash: 'M12 3l8 4v6c0 5-3.4 7.6-8 8-4.6-.4-8-3-8-8V7z|M9.5 12.5l2 2 3.5-4',
  auth: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3|M12 15v2',
  startstop: 'circle:12,12,9|M10 9.5l5 2.5-5 2.5z',
  indicator: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|circle:12,10,2.6',
  perms: 'M7 3h10v18H7z|M10 6h4|circle:12,17,1.4',
  consent: 'M6 3h12v18H6z|M9 9h6M9 13h6|M9 17h3',
  prefs: 'circle:12,12,3.2|M12 4v2M12 18v2M4.9 8.5l1.7 1M17.4 14.5l1.7 1M4.9 15.5l1.7-1M17.4 9.5l1.7-1',
  history: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5|M12 9v4l3 2'
};

export const PAGES = {
  pdash: { roles: ['privadm', 'secadm', 'compliance', 'auditor', 'sysadmin'], sensitive: true, blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'alerts'], ['table', 'posture'], ['note', 'note']] },
  auth: { roles: ['privadm', 'secadm', 'ops', 'disp', 'compliance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  startstop: { roles: ['ops', 'disp', 'driver', 'privadm'], blocks: [['steps', 'steps'], ['table', 'checks'], ['table', 'list'], ['note', 'note']] },
  indicator: { roles: ['driver', 'privadm', 'ops', 'compliance'], blocks: [['panels', 'panels', { cols: 2 }], ['table', 'rules'], ['note', 'note']] },
  perms: { roles: ['ops', 'disp', 'secadm', 'sysadmin'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  consent: { roles: ['driver', 'privadm', 'compliance'], blocks: [['panels', 'panels', { cols: 2 }], ['table', 'list'], ['note', 'note']] },
  prefs: { roles: ['driver', 'privadm'], blocks: [['panels', 'panels', { cols: 2 }], ['table', 'list'], ['note', 'note']] },
  history: { roles: ['driver', 'privadm', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'overview', keys: ['pdash', 'auth', 'startstop'] },
  { key: 'driver', keys: ['indicator', 'perms', 'consent', 'prefs', 'history'] }
];

export default {
  pack: 'pv1',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'privadm',
  defaultScreen: 'pdash',
  defaultStage: { startstop: 4 },
  geo: null
};
