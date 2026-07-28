/**
 * adm.js — module config extracted from "TR3SLOG Admin Console.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['sysadmin', 'secadmin', 'compliance', 'opsmgr', 'finance', 'support'];

export const NAV_ICONS = {
  adash: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  users: 'circle:9,8,3.2|M3 20c0-3.2 2.7-5 6-5s6 1.8 6 5|M17 15c2 .6 3.4 2.2 3.4 4.6|circle:17.5,9,2.6',
  roles: 'M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z|M9.5 12l1.8 1.8L15 10',
  audit: 'M6 3h9l4 4v14H6z|M9 11h7M9 15h7M9 7h4',
  integr: 'circle:6,12,2.6|circle:18,6,2.6|circle:18,18,2.6|M8.4 11l7.2-4M8.4 13l7.2 4',
  flags: 'M6 21V4h11l-2 3.5L17 11H6',
  keys: 'circle:8,12,3.4|M11.4 12H21M17 12v3.4M19.5 12v2.4',
  maint: 'M4 7h16v11H4z|M4 11h16|M9 15h6|M9 4v3M15 4v3'
};

export const PAGES = {
  adash: { roles: ['sysadmin', 'secadmin', 'compliance', 'opsmgr'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'health'], ['table', 'activity'], ['note', 'note']] },
  users: { roles: ['sysadmin', 'secadmin'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['toggles', 'toggles'], ['note', 'note']] },
  roles: { roles: ['sysadmin', 'secadmin', 'compliance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'matrix'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  audit: { roles: ['sysadmin', 'secadmin', 'compliance', 'finance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  integr: { roles: ['sysadmin', 'secadmin', 'opsmgr'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  flags: { roles: ['sysadmin', 'opsmgr'], blocks: [['toggles', 'toggles'], ['table', 'list'], ['note', 'note']] },
  keys: { roles: ['sysadmin', 'secadmin'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['table', 'hist'], ['note', 'note']] },
  maint: { roles: ['sysadmin'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['steps', 'steps'], ['panels', 'panels', { cols: 2 }], ['table', 'hist'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'platform', keys: ['adash', 'integr', 'flags'] },
  { key: 'access', keys: ['users', 'roles', 'audit'] },
  { key: 'system', keys: ['keys', 'maint'] }
];

export default {
  pack: 'adm',
  badge: 'AD',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'sysadmin',
  defaultScreen: 'adash',
  defaultStage: { maint: 2 },
  geo: null
};
