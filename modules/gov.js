/**
 * gov.js — module config extracted from "TR3SLOG Security and Governance.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'finance', 'support', 'compliance', 'ops'];

export const NAV_ICONS = {
  roles: 'circle:9,8,3|M3.5 19c1.2-3 3.1-4.4 5.5-4.4S13.3 16 14.5 19|M16 6.5a3 3 0 010 5.6M17.5 19c-.3-1.6-.9-2.9-1.8-3.8',
  sec: 'M12 3l8 4v6c0 5-3.4 7.6-8 8-4.6-.4-8-3-8-8V7z|M12 11v3',
  audit: 'M6 3h9l4 4v14H6z|M9 12h7M9 16h5M9 8h4',
  privacy: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3',
  ntpl: 'M4 5h16v11H9l-5 4z|M8 9h8M8 12h5',
  nrules: 'M6 9a6 6 0 1112 0v5l2 2H4l2-2z|M10 19h4',
  cms: 'M4 5h16v14H4z|M4 9h16M9 9v10',
  trans: 'M4 6h9M8.5 6v2c0 3-2 5-4.5 6|M11 18l3.5-8 3.5 8M12.4 15h4.2'
};

export const PAGES = {
  roles: { roles: ['super'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['table', 'hist'], ['note', 'note']] },
  sec: { roles: ['super'], sensitive: true, blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'sessions'], ['table', 'logins'], ['toggles', 'toggles'], ['note', 'note']] },
  audit: { roles: ['super', 'compliance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'log'], ['note', 'note']] },
  privacy: { roles: ['super', 'compliance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['form', 'form'], ['steps', 'steps'], ['note', 'note']] },
  ntpl: { roles: ['super', 'support', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 2 }], ['table', 'hist'], ['note', 'note']] },
  nrules: { roles: ['super', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  cms: { roles: ['super', 'support'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  trans: { roles: ['super', 'support', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['form', 'form'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'security', keys: ['roles', 'sec', 'audit', 'privacy'] },
  { key: 'platform', keys: ['ntpl', 'nrules', 'cms', 'trans'] }
];

export default {
  pack: 'gov',
  badge: 'SG',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'roles',
  defaultStage: { privacy: 3 },
  geo: null
};
