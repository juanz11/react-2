/**
 * ent.js — module config extracted from "TR3SLOG Enterprise and Contracts.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['super', 'exec', 'finance', 'ops', 'support', 'compliance', 'partner'];

export const NAV_ICONS = {
  eacc: 'M4 20V8l6-4 6 4v12|M8 12h4M8 16h4|M16 20V11l4 2v7',
  edet: 'M5 4h14v16H5z|M9 9h6M9 13h6M9 17h3',
  contracts: 'M6 3h9l4 4v14H6zM15 3v4h4|M9 13h7M9 17h4',
  sla: 'circle:12,12,9|M12 7v5l3.5 2',
  approvals: 'M5 12l4 4 10-10|M5 19h14'
};

export const PAGES = {
  eacc: { roles: ['super', 'exec', 'finance', 'ops'], sensitive: true, blocks: [['stats', 'stats', { cols: 3 }], ['chips', 'filters'], ['table', 'list'], ['note', 'note']] },
  edet: { roles: ['super', 'exec', 'finance', 'ops', 'support'], sensitive: true, blocks: [['panels', 'panels', { cols: 3 }], ['table', 'services'], ['table', 'users'], ['table', 'docs'], ['note', 'note']] },
  contracts: { roles: ['super', 'exec', 'finance'], sensitive: true, blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['form', 'form'], ['steps', 'steps'], ['table', 'hist'], ['note', 'note']] },
  sla: { roles: ['super', 'exec', 'ops', 'finance'], blocks: [['chips', 'filters'], ['table', 'list'], ['toggles', 'toggles'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['note', 'note']] },
  approvals: { roles: ['super', 'exec', 'ops', 'finance', 'compliance'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['steps', 'steps'], ['table', 'hist'], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'accounts', keys: ['eacc', 'edet'] },
  { key: 'agreements', keys: ['contracts', 'sla', 'approvals'] }
];

export default {
  pack: 'ent',
  badge: 'EC',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'super',
  defaultScreen: 'eacc',
  defaultStage: { contracts: 2, sla: 1, approvals: 1 },
  geo: null
};
