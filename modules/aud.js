/**
 * aud.js — module config extracted from "TR3SLOG Pre-Handoff Audit.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['qa', 'arch', 'pm', 'secadm', 'privadm', 'devops', 'design', 'ops', 'exec', 'sysadmin'];

export const NAV_ICONS = {
  summary: 'M6 3h9l4 4v14H6z|M9 13l2 2 4-4',
  inventory: 'M4 5h16v14H4z|M4 10h16M9 10v9',
  functionality: 'M5 12l4 4 10-10|M5 19h14',
  flows: 'circle:5,6,2|circle:5,18,2|circle:19,12,2|M7 6h5a4 4 0 014 4v0M7 18h5a4 4 0 004-4v0',
  roles: 'circle:9,8,3|M4 19c0-3 2.2-5 5-5s5 2 5 5|M16 5l4 2v4c0 2.5-1.7 4.3-4 5',
  gps: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z|circle:12,10,2.4',
  data: 'M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z|M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7|M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  a11y: 'circle:12,5,2|M5 9h14|M12 9v5l-3 6M12 14l3 6',
  langs: 'circle:12,12,8|M4 12h16|M12 4c2.5 2.6 2.5 12.4 0 16M12 4c-2.5 2.6-2.5 12.4 0 16',
  gate: 'M5 21V4h9l-1 3h6v8h-7l-1-3H5|M5 21h5'
};

export const PAGES = {
  summary: { roles: ['qa', 'arch', 'pm', 'exec', 'sysadmin'], blocks: [['stats', 'stats', { cols: 4 }], ['table', 'list'], ['note', 'note']] },
  inventory: { roles: ['qa', 'arch', 'pm', 'design'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  functionality: { roles: ['qa', 'pm', 'design', 'arch'], blocks: [['table', 'list'], ['note', 'note']] },
  flows: { roles: ['qa', 'pm', 'ops', 'arch'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  roles: { roles: ['secadm', 'privadm', 'qa', 'arch'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['table', 'list'], ['note', 'note']] },
  gps: { roles: ['qa', 'privadm', 'arch', 'ops'], blocks: [['table', 'list'], ['note', 'note']] },
  data: { roles: ['arch', 'devops', 'qa', 'sysadmin'], blocks: [['table', 'list'], ['note', 'note']] },
  a11y: { roles: ['design', 'qa', 'pm'], blocks: [['table', 'list'], ['note', 'note']] },
  langs: { roles: ['qa', 'design', 'pm'], blocks: [['stats', 'stats', { cols: 4 }], ['table', 'list'], ['note', 'note']] },
  gate: { roles: ['qa', 'pm', 'exec', 'arch'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'scope', keys: ['summary', 'inventory', 'functionality', 'flows'] },
  { key: 'risk', keys: ['roles', 'gps', 'data'] },
  { key: 'quality', keys: ['a11y', 'langs', 'gate'] }
];

export default {
  pack: 'aud',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'qa',
  defaultScreen: 'summary',
  defaultStage: {},
  geo: null
};
