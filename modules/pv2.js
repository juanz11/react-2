/**
 * pv2.js — module config extracted from "TR3SLOG Privacy Access Control.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['privadm', 'secadm', 'compliance', 'orgowner', 'ops', 'disp', 'support', 'clientadm', 'driver', 'auditor', 'sysadmin'];

export const NAV_ICONS = {
  orgsep: 'M4 6h7v12H4zM13 6h7v12h-7|M11 12h2',
  clientsep: 'circle:9,8,3.2|M3.5 19c1.2-3 3.1-4.4 5.5-4.4S13.3 16 14.5 19|M18 8v8',
  matrix: 'M4 5h16v14H4z|M4 10h16M4 15h16|M10 5v14M15 5v14',
  temp: 'circle:12,12,9|M12 7v5l3.5 2|M18 4l2 2',
  addresses: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|M9 11l3-2 3 2v4H9z',
  precision: 'circle:12,12,8|circle:12,12,3.4|M12 2v3M12 19v3M2 12h3M19 12h3',
  masking: 'M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z|M4 4l16 16'
};

export const PAGES = {
  orgsep: { roles: ['privadm', 'secadm', 'compliance', 'orgowner', 'auditor', 'sysadmin'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'fields'], ['table', 'rules'], ['note', 'note']] },
  clientsep: { roles: ['privadm', 'compliance', 'clientadm', 'support'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  matrix: { roles: ['privadm', 'secadm', 'compliance', 'auditor'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  temp: { roles: ['privadm', 'secadm', 'support', 'compliance', 'ops'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  addresses: { roles: ['privadm', 'compliance', 'ops', 'disp'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  precision: { roles: ['privadm', 'secadm', 'ops', 'compliance'], blocks: [['table', 'list'], ['toggles', 'toggles'], ['note', 'note']] },
  masking: { roles: ['privadm', 'secadm', 'compliance', 'auditor'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'separation', keys: ['orgsep', 'clientsep', 'matrix', 'temp'] },
  { key: 'masking', keys: ['addresses', 'precision', 'masking'] }
];

export default {
  pack: 'pv2',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'privadm',
  defaultScreen: 'orgsep',
  defaultStage: {},
  geo: null
};
