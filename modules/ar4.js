/**
 * ar4.js — module config extracted from "TR3SLOG GPS Observability.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['sysadmin', 'arch', 'devops', 'secadm', 'backend', 'mobile', 'datadm', 'qa', 'privadm', 'ops'];

export const NAV_ICONS = {
  logs: 'M6 3h9l4 4v14H6z|M9 12h7M9 16h5|M9 8h3',
  metrics: 'M4 18h16|M7 18V9M12 18V5M17 18v-6',
  alarms: 'M12 4a5 5 0 015 5v4l2 3H5l2-3V9a5 5 0 015-5z|M10 19a2 2 0 004 0',
  correlation: 'circle:5,7,2|circle:19,17,2|M7 7h7a3 3 0 013 3v5',
  audit: 'M6 3h9l4 4v14H6z|M9 13l2 2 4-4',
  secrets: 'circle:8,12,4|M12 12h9M17 12v4M20 12v3',
  iac: 'M8 8l-4 4 4 4|M16 8l4 4-4 4|M13 6l-2 12',
  envs: 'M4 5h6v6H4z|M14 5h6v6h-6z|M4 15h6v4H4z|M14 15h6v4h-6z',
  tests: 'M9 3h6v5l4 9a2 2 0 01-2 3H7a2 2 0 01-2-3l4-9z|M9 12h6',
  health: 'M4 12h4l2-4 3 8 2-4h5|circle:12,12,9'
};

export const PAGES = {
  logs: { roles: ['devops', 'backend', 'sysadmin', 'secadm'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  metrics: { roles: ['devops', 'arch', 'backend', 'ops'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  alarms: { roles: ['devops', 'sysadmin', 'arch', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['table', 'list'], ['note', 'note']] },
  correlation: { roles: ['arch', 'backend', 'devops', 'qa'], blocks: [['code', 'code'], ['table', 'list'], ['note', 'note']] },
  audit: { roles: ['secadm', 'sysadmin', 'privadm', 'arch'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  secrets: { roles: ['secadm', 'devops', 'sysadmin'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  iac: { roles: ['devops', 'arch', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  envs: { roles: ['devops', 'arch', 'qa', 'privadm'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  tests: { roles: ['qa', 'arch', 'devops', 'backend'], blocks: [['table', 'list'], ['note', 'note']] },
  health: { roles: ['devops', 'sysadmin', 'arch', 'ops', 'backend'], blocks: [['stats', 'stats', { cols: 4 }], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'obs', keys: ['health', 'logs', 'metrics', 'alarms', 'correlation'] },
  { key: 'sec', keys: ['audit', 'secrets'] },
  { key: 'del', keys: ['iac', 'envs', 'tests'] }
];

export default {
  pack: 'ar4',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'devops',
  defaultScreen: 'health',
  defaultStage: {},
  geo: null
};
