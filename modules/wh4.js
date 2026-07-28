/**
 * wh4.js — module config extracted from "TR3SLOG Warehouse Dispatch.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['wmgr', 'wsup', 'recv', 'invctl', 'picker', 'packer', 'disp', 'compliance', 'finance', 'sysadmin'];

export const NAV_ICONS = {
  damaged: 'M12 3l9 18H3z|M12 9v5M12 17v.1',
  lost: 'circle:11,11,6|M15.5 15.5L20 20|M11 8v3M11 13.5v.1',
  hold: 'M5 11h14v9H5z|M8 11V8a4 4 0 018 0v3',
  returns: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5',
  dispatch: 'M4 8h13l3 4v6H4z|circle:8,18,1.8|circle:17,18,1.8',
  docks: 'M3 18h18|M6 18V8h12v10|M9 12h6',
  loading: 'M3 16h11V6H3z|M14 10h4l3 3v3h-7|circle:7,19,1.6|circle:17,19,1.6',
  custody: 'M12 3l8 4v6c0 5-3.4 7.6-8 8-4.6-.4-8-3-8-8V7z|M9 12l2.2 2.2L15.5 10'
};

export const PAGES = {
  damaged: { roles: ['wmgr', 'wsup', 'invctl', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  lost: { roles: ['wmgr', 'wsup', 'invctl', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  hold: { roles: ['wmgr', 'wsup', 'compliance', 'finance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  returns: { roles: ['wmgr', 'wsup', 'recv'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  dispatch: { roles: ['wmgr', 'wsup', 'disp'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['scan', 'scan'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  docks: { roles: ['wmgr', 'wsup', 'disp'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  loading: { roles: ['wmgr', 'wsup', 'disp', 'packer'], blocks: [['scan', 'scan'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  custody: { roles: ['wmgr', 'wsup', 'compliance', 'sysadmin'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'exceptions', keys: ['damaged', 'lost', 'hold', 'returns'] },
  { key: 'outbound', keys: ['dispatch', 'docks', 'loading', 'custody'] }
];

export default {
  pack: 'wh4',
  badge: 'WH',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'wmgr',
  defaultScreen: 'damaged',
  defaultStage: { lost: 1, dispatch: 2, loading: 1 },
  geo: null
};
