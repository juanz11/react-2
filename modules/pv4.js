/**
 * pv4.js — module config extracted from "TR3SLOG Privacy Retention and Rights.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['privadm', 'secadm', 'compliance', 'orgowner', 'ops', 'disp', 'support', 'clientadm', 'driver', 'auditor', 'sysadmin'];

export const NAV_ICONS = {
  rules: 'M6 3h9l4 4v14H6z|M9 9h7M9 13h7M9 17h4',
  hold: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3|M12 15v2',
  queue: 'M5 7h14|M7 7l1 13h8l1-13|M10 4h4M10 11v6M14 11v6',
  secdel: 'M12 3l8 4v6c0 4-3.4 7-8 8-4.6-1-8-4-8-8V7z|M9 12l2.2 2.2L16 9.5',
  anon: 'circle:12,8,3.4|M5 20c1.4-3.6 4-5.4 7-5.4s5.6 1.8 7 5.4|M3 5l18 14',
  reqaccess: 'circle:11,11,6|M20 20l-4.6-4.6|M11 8.6v.1M11 11v3',
  reqfix: 'M4 20l4-1 9.5-9.5a2.1 2.1 0 10-3-3L5 16z|M14 7l3 3',
  reqdel: 'M6 4h9l4 4v12H6z|M10 12l4 4M14 12l-4 4',
  incidents: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  response: 'M12 4v4|M12 16v4|M4 12h4|M16 12h4|circle:12,12,3.2',
  cfgaudit: 'circle:12,12,3|M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2M6.7 6.7l1.4 1.4M15.9 15.9l1.4 1.4',
  reports: 'M5 4h14v16H5z|M9 15V9M12 15v-4M15 15v-7',
  settings: 'M4 7h16M4 12h16M4 17h16|circle:9,7,2|circle:15,12,2|circle:11,17,2'
};

export const PAGES = {
  rules: { roles: ['privadm', 'compliance', 'orgowner', 'auditor'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  hold: { roles: ['privadm', 'compliance', 'orgowner', 'auditor', 'secadm'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  queue: { roles: ['privadm', 'compliance', 'sysadmin'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['steps', 'steps'], ['note', 'note']] },
  secdel: { roles: ['privadm', 'sysadmin', 'compliance', 'auditor'], sensitive: true, blocks: [['table', 'list'], ['timeline', 'timeline'], ['note', 'note']] },
  anon: { roles: ['privadm', 'compliance', 'auditor'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  reqaccess: { roles: ['privadm', 'compliance', 'support'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['steps', 'steps'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  reqfix: { roles: ['privadm', 'support', 'compliance', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  reqdel: { roles: ['privadm', 'compliance', 'orgowner'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['steps', 'steps'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  incidents: { roles: ['privadm', 'secadm', 'compliance', 'orgowner'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  response: { roles: ['privadm', 'secadm', 'compliance'], sensitive: true, blocks: [['steps', 'steps'], ['timeline', 'timeline'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  cfgaudit: { roles: ['privadm', 'secadm', 'compliance', 'auditor'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  reports: { roles: ['privadm', 'compliance', 'orgowner', 'auditor'], blocks: [['cards', 'cards'], ['note', 'note']] },
  settings: { roles: ['privadm', 'secadm', 'orgowner'], blocks: [['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'ret', keys: ['rules', 'hold', 'queue', 'secdel', 'anon'] },
  { key: 'rights', keys: ['reqaccess', 'reqfix', 'reqdel'] },
  { key: 'gov', keys: ['incidents', 'response', 'cfgaudit', 'reports', 'settings'] }
];

export default {
  pack: 'pv4',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'privadm',
  defaultScreen: 'rules',
  defaultStage: {},
  geo: null
};
