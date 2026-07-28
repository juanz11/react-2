/**
 * qua.js — module config extracted from "TR3SLOG Service Quality.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'exec', 'finance', 'ops', 'support', 'compliance', 'partner'];

export const NAV_ICONS = {
  qdash: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  feedback: 'M4 5h16v11H9l-5 4z|M9 10h6',
  surveys: 'M6 3h12v18H6z|M9 8h6M9 12h6|M9 16h3',
  complaints: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  rca: 'circle:11,11,6|M15.5 15.5L20 20|M11 8v6M8 11h6',
  capa: 'M5 12l4 4 10-10|M5 6h8'
};

export const PAGES = {
  qdash: { roles: ['super', 'exec', 'ops', 'support'], blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'markets'], ['table', 'trends'], ['note', 'note']] },
  feedback: { roles: ['super', 'ops', 'support'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  surveys: { roles: ['super', 'support'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  complaints: { roles: ['super', 'exec', 'ops', 'support'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  rca: { roles: ['super', 'exec', 'ops', 'compliance'], blocks: [['panels', 'panels', { cols: 2 }], ['timeline', 'timeline'], ['table', 'factors'], ['form', 'form'], ['note', 'note']] },
  capa: { roles: ['super', 'exec', 'ops', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['panels', 'panels', { cols: 1 }], ['steps', 'steps'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'quality', keys: ['qdash', 'feedback', 'surveys'] },
  { key: 'improve', keys: ['complaints', 'rca', 'capa'] }
];

export default {
  pack: 'qua',
  badge: 'QA',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'qdash',
  defaultStage: { complaints: 3, capa: 2 },
  geo: null
};
