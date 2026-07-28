/**
 * sup.js — module config extracted from "TR3SLOG Support and Compliance.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'finance', 'support', 'compliance', 'ops'];

export const NAV_ICONS = {
  sup: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  tickets: 'M4 6h16v6a2 2 0 000 4v2H4v-2a2 2 0 000-4z|M9 9h6M9 14h4',
  comms: 'M4 5h16v11H9l-5 4z|M8 9h8M8 12h5',
  help: 'M6 3h12v18H6z|M9 8h6M9 12h6M9 16h3',
  comp: 'M12 3l8 4v6c0 5-3.4 7.6-8 8-4.6-.4-8-3-8-8V7z|M9.5 12.5l2 2 3.5-4',
  verify: 'M5 5h14v14H5z|circle:12,10,2.6|M8 17c1-2.2 2.4-3.2 4-3.2s3 1 4 3.2',
  items: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z|M8 8.5l8 7M16 8.5l-8 7',
  risk: 'M12 4l9 16H3z|M12 10v4M12 17v.1'
};

export const PAGES = {
  sup: { roles: ['super', 'support', 'ops'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'cat'], ['table', 'agents'], ['note', 'note']] },
  tickets: { roles: ['super', 'support', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['panels', 'panels', { cols: 3 }], ['timeline', 'thread'], ['form', 'reply'], ['table', 'attach'], ['note', 'note']] },
  comms: { roles: ['super', 'support', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'channels'], ['table', 'log'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  help: { roles: ['super', 'support'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  comp: { roles: ['super', 'compliance', 'ops'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'docs'], ['table', 'reviews'], ['note', 'note']] },
  verify: { roles: ['super', 'compliance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'queue'], ['panels', 'panels', { cols: 3 }], ['form', 'form'], ['note', 'note']] },
  items: { roles: ['super', 'compliance', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 1 }], ['table', 'hist'], ['note', 'note']] },
  risk: { roles: ['super', 'compliance', 'finance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'queue'], ['panels', 'panels', { cols: 2 }], ['form', 'form'], ['steps', 'steps'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'support', keys: ['sup', 'tickets', 'comms', 'help'] },
  { key: 'compliance', keys: ['comp', 'verify', 'items', 'risk'] }
];

export default {
  pack: 'sup',
  badge: 'SC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'sup',
  defaultStage: { risk: 2 },
  geo: null
};
