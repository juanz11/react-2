/**
 * ar3.js — module config extracted from "TR3SLOG GPS Data and Resilience.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['sysadmin', 'arch', 'devops', 'secadm', 'backend', 'mobile', 'datadm', 'qa', 'privadm', 'ops'];

export const NAV_ICONS = {
  decision: 'M12 4v6|M12 10l-6 4M12 10l6 4|circle:6,15.5,2|circle:18,15.5,2|circle:12,4,1.6',
  eta: 'circle:12,12,8|M12 8v4l3 2',
  recalc: 'M5 19c4 0 3-6 7-6s3-8 7-8|M17 3l3 2-3 2',
  db: 'M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z|M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7|M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  posmodel: 'M5 4h14v16H5z|M8 8h8M8 12h8M8 16h5',
  storage: 'M4 5h16v4H4z|M4 11h16v4H4z|M4 17h16v3H4z',
  routemodel: 'M6 4h9l4 4v12H6z|M9 12h7M9 16h4',
  idempotency: 'M4 12l4 4 4-4|M8 16V6h8|M20 12l-4-4-4 4',
  dlq: 'M4 6h16v4H4z|M4 12h16v4H4z|M12 18v3|M12 21h.1',
  recovery: 'M20 12a8 8 0 11-3-6.2M20 4v5h-5|M9 12l2 2 4-4'
};

export const PAGES = {
  decision: { roles: ['arch', 'sysadmin', 'devops', 'backend'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  eta: { roles: ['arch', 'backend', 'ops', 'qa'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  recalc: { roles: ['arch', 'backend', 'ops', 'devops'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  db: { roles: ['arch', 'datadm', 'backend', 'sysadmin'], sensitive: true, blocks: [['table', 'list'], ['note', 'note']] },
  posmodel: { roles: ['arch', 'datadm', 'backend', 'privadm'], sensitive: true, blocks: [['code', 'code'], ['table', 'list'], ['note', 'note']] },
  storage: { roles: ['arch', 'datadm', 'privadm', 'devops'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  routemodel: { roles: ['arch', 'datadm', 'backend', 'ops'], blocks: [['code', 'code'], ['table', 'list'], ['note', 'note']] },
  idempotency: { roles: ['arch', 'backend', 'qa', 'devops'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  dlq: { roles: ['devops', 'backend', 'sysadmin', 'qa'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  recovery: { roles: ['arch', 'devops', 'backend', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'dec', keys: ['decision', 'eta', 'recalc'] },
  { key: 'data', keys: ['db', 'posmodel', 'storage', 'routemodel'] },
  { key: 'res', keys: ['idempotency', 'dlq', 'recovery'] }
];

export default {
  pack: 'ar3',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'arch',
  defaultScreen: 'decision',
  defaultStage: {},
  geo: null
};
