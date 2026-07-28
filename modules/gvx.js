/**
 * gvx.js — module config extracted from "TR3SLOG Expansion and Governance.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'exec', 'finance', 'ops', 'support', 'compliance', 'partner'];

export const NAV_ICONS = {
  expdash: 'circle:12,12,9|M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18',
  ve: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z|M12 8v4',
  checklist: 'M5 5h14v14H5z|M8.5 10l2 2 4-4M8.5 15.5h7',
  activation: 'M12 4v8|M7.5 7a7 7 0 109 0',
  exec: 'M4 19V5M4 19h16M9 16V9M13 16v-4M17 16v-7',
  execrep: 'M6 3h9l4 4v14H6zM15 3v4h4|M9 13h7M9 17h5',
  kpi: 'circle:12,12,8|M12 12l4-3|M12 4v2M20 12h-2M12 20v-2M4 12h2',
  risk: 'M12 4l9 16H3z|M12 10v4M12 17v.1',
  bcp: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5|M12 9v4',
  vendors: 'M4 6h7v6H4zM13 6h7v6h-7|M8 12v6h8v-6',
  policies: 'M6 3h12v18H6z|M9 8h6M9 12h6M9 16h3',
  ack: 'M5 5h14v14H5z|M8.5 12l2.5 2.5 4.5-5',
  training: 'M3 8l9-4 9 4-9 4z|M7 11v4c0 1.6 2.2 3 5 3s5-1.4 5-3v-4',
  release: 'M4 7h16v10H4z|M8 7V4h8v3|M9 12h6'
};

export const PAGES = {
  expdash: { roles: ['super', 'exec', 'ops', 'finance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  ve: { roles: ['super', 'exec', 'compliance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  checklist: { roles: ['super', 'exec', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['steps', 'steps'], ['note', 'note']] },
  activation: { roles: ['super', 'exec'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  exec: { roles: ['super', 'exec'], sensitive: true, blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'markets'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  execrep: { roles: ['super', 'exec', 'finance'], sensitive: true, blocks: [['chips', 'filters'], ['cards', 'cards'], ['note', 'note']] },
  kpi: { roles: ['super', 'exec', 'finance', 'ops'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  risk: { roles: ['super', 'exec', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  bcp: { roles: ['super', 'exec', 'ops', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  vendors: { roles: ['super', 'exec', 'compliance'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  policies: { roles: ['super', 'exec', 'compliance'], blocks: [['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['note', 'note']] },
  ack: { roles: ['super', 'exec', 'compliance', 'ops'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  training: { roles: ['super', 'ops', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  release: { roles: ['super', 'exec'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'expansion', keys: ['expdash', 've', 'checklist', 'activation'] },
  { key: 'governance', keys: ['exec', 'execrep', 'kpi', 'risk', 'bcp', 'vendors', 'policies', 'ack', 'training', 'release'] }
];

export default {
  pack: 'gvx',
  badge: 'EG',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'expdash',
  defaultStage: { checklist: 1, release: 1 },
  geo: null
};
