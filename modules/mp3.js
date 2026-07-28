/**
 * mp3.js — module config extracted from "TR3SLOG Map Quality and Roles.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ops', 'disp', 'driver', 'clientadm', 'exec', 'support', 'privadm', 'sysadmin'];

export const NAV_ICONS = {
  lightmode: 'circle:12,12,4|M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4',
  contrast: 'circle:12,12,8|M12 4v16a8 8 0 000-16z',
  keyboard: 'M3 7h18v10H3z|M7 11h.1M11 11h.1M15 11h.1M8 14h8',
  screenreader: 'M4 10v4h3l4 4V6L7 10z|M16 9a4 4 0 010 6',
  touch: 'M9 11V6a2 2 0 014 0v6|M13 11l4 1.5V18a3 3 0 01-3 3h-3l-4-5',
  animation: 'M4 16c4 0 4-8 8-8s4 8 8 8|circle:20,16,1.6',
  realtime: 'circle:12,12,2.5|M8 8a5.6 5.6 0 000 8M16 8a5.6 5.6 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14',
  clustering: 'circle:9,10,3|circle:16,9,2.4|circle:13,16,2.4',
  overlap: 'M4 5h10v10H4z|M10 9h10v10H10z',
  tooltips: 'M4 5h16v10H4z|M9 15l3 4 3-4',
  clientmap: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z|circle:12,10,2.4',
  drivermap: 'M12 3l8 18-8-4-8 4z',
  dispatchmap: 'M3 5h18v14H3z|M14 5v14|M6 9h5M6 13h5',
  execmap: 'M4 18h16|M7 18V9M12 18V5M17 18v-6',
  settings: 'M4 7h16M4 12h16M4 17h16|circle:9,7,2|circle:15,12,2|circle:11,17,2'
};

export const PAGES = {
  lightmode: { roles: ['ops', 'disp', 'sysadmin', 'exec'], blocks: [['map', 'map', { scene: 'ops', h: '480px', panel: true }], ['table', 'list'], ['note', 'note']] },
  contrast: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  keyboard: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  screenreader: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  touch: { roles: ['ops', 'disp', 'driver', 'sysadmin'], blocks: [['map', 'map', { scene: 'client', h: '600px', panel: true, frame: 'mobile' }], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  animation: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '460px', panel: false }], ['table', 'list'], ['note', 'note']] },
  realtime: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '440px', panel: true }], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  clustering: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '460px', panel: false }], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  overlap: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '480px', panel: true, panelW: '340px' }], ['table', 'list'], ['note', 'note']] },
  tooltips: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '440px', panel: true }], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  clientmap: { roles: ['clientadm', 'support', 'ops', 'privadm'], sensitive: true, blocks: [['map', 'map', { scene: 'client', h: '480px', panel: true }], ['table', 'list'], ['note', 'note']] },
  drivermap: { roles: ['driver', 'ops', 'disp'], blocks: [['map', 'map', { scene: 'client', h: '620px', panel: true, frame: 'mobile' }], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  dispatchmap: { roles: ['disp', 'ops', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '560px', panel: true }], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  execmap: { roles: ['exec', 'ops', 'privadm'], blocks: [['stats', 'stats', { cols: 4 }], ['map', 'map', { scene: 'plain', h: '440px', panel: false }], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  settings: { roles: ['ops', 'disp', 'sysadmin', 'privadm'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'a11y', keys: ['lightmode', 'contrast', 'keyboard', 'screenreader', 'touch'] },
  { key: 'live', keys: ['animation', 'realtime', 'clustering', 'overlap', 'tooltips'] },
  { key: 'roles', keys: ['clientmap', 'drivermap', 'dispatchmap', 'execmap', 'settings'] }
];

export const SCENES = {
  ops: {
    vehicles: [
      { id: 'TR3-204', short: '04', st: 'active', x: 30, y: 26, rot: 42 },
      { id: 'TR3-118', short: '18', st: 'delayed', x: 55, y: 55, rot: 315 },
      { id: 'TR3-090', short: '90', st: 'stopped', x: 17, y: 66, rot: 0 },
      { id: 'TR3-231', short: '31', st: 'nosignal', x: 68, y: 22, rot: 0 },
      { id: 'TR3-077', short: '77', st: 'offroute', x: 44, y: 79, rot: 190 },
      { id: 'TR3-145', short: '45', st: 'incident', x: 74, y: 66, rot: 95 },
      { id: 'TR3-012', short: '12', st: 'inactive', x: 9, y: 40, rot: 0 }
    ],
    stops: [
      { t: 'hub', x: 22, y: 44 }, { t: 'wh', x: 62, y: 39 },
      { t: 'pickdone', x: 33, y: 34 }, { t: 'pickpend', x: 41, y: 48 },
      { t: 'delpend', x: 52, y: 63 }, { t: 'deldone', x: 27, y: 57 },
      { t: 'delfail', x: 71, y: 52 }, { t: 'transfer', x: 47, y: 30 },
      { t: 'incident', x: 74, y: 74 }
    ],
    routes: [
      { k: 'traveled', d: 'M262 305 C300 250 340 240 396 236 C450 232 500 250 560 210' },
      { k: 'pending', d: 'M560 210 C620 175 660 200 700 250 C740 300 760 330 852 360' },
      { k: 'planned', d: 'M262 305 C320 360 380 400 490 440 C560 465 600 470 626 440' },
      { k: 'detour', d: 'M490 440 C520 500 560 540 624 520' },
      { k: 'alt', d: 'M262 305 C340 300 420 330 470 380 C520 430 560 470 626 440' },
      { k: 'delayed', d: 'M560 545 C600 560 640 545 660 520' }
    ],
    zones: [{ left: '76%', top: '10%', w: '18%', h: '22%' }],
    cluster: { n: '6', x: 88, y: 46 }
  },
  client: {
    vehicles: [{ id: 'TR3-204', short: '04', st: 'active', x: 46, y: 44, rot: 60 }],
    stops: [{ t: 'hub', x: 20, y: 62 }, { t: 'delpend', x: 74, y: 28 }],
    routes: [
      { k: 'traveled', d: 'M240 434 C320 420 420 380 552 308' },
      { k: 'pending', d: 'M552 308 C650 250 760 230 888 196' }
    ],
    zones: [],
    cluster: null
  },
  plain: { vehicles: [], stops: [], routes: [], zones: [], cluster: null }
};

export const PANEL_ROWS = [
  { id: 'TR3-204', st: 'active', route: 'RUT-0112', next: '4', eta: '——:——', sig: '—— s' },
  { id: 'TR3-118', st: 'delayed', route: 'RUT-0114', next: '7', eta: '——:——', sig: '—— s' },
  { id: 'TR3-090', st: 'stopped', route: 'RUT-0109', next: '2', eta: '——:——', sig: '—— s' },
  { id: 'TR3-231', st: 'nosignal', route: 'RUT-0121', next: '5', eta: '——:——', sig: '—— min' },
  { id: 'TR3-077', st: 'offroute', route: 'RUT-0117', next: '3', eta: '——:——', sig: '—— s' },
  { id: 'TR3-145', st: 'incident', route: 'RUT-0118', next: '6', eta: '——:——', sig: '—— s' },
  { id: 'TR3-012', st: 'inactive', route: '—', next: '—', eta: '—', sig: '—— h' }
];

export const V_STATES = {
  active: { bg: '#087CF0', bd: '#fff', bw: '2px', bstyle: 'solid', fg: '#fff', tip: '#087CF0', tipShow: true, op: 1, halo: '38px', haloBg: 'rgba(8,124,240,.18)' },
  stopped: { bg: '#001B45', bd: '#fff', bw: '2px', bstyle: 'solid', fg: '#fff', tip: '#001B45', tipShow: false, op: 1, halo: '0', haloBg: 'transparent' },
  delayed: { bg: '#fff', bd: '#D99A00', bw: '3px', bstyle: 'solid', fg: '#8A6300', tip: '#D99A00', tipShow: true, op: 1, halo: '38px', haloBg: 'rgba(217,154,0,.2)' },
  nosignal: { bg: '#fff', bd: '#8B9DBA', bw: '2.5px', bstyle: 'dashed', fg: '#6C82A6', tip: '#8B9DBA', tipShow: false, op: 1, halo: '0', haloBg: 'transparent' },
  offroute: { bg: '#fff', bd: '#A93226', bw: '3px', bstyle: 'solid', fg: '#A93226', tip: '#A93226', tipShow: true, op: 1, halo: '38px', haloBg: 'rgba(169,50,38,.16)' },
  incident: { bg: '#A93226', bd: '#fff', bw: '2px', bstyle: 'solid', fg: '#fff', tip: '#A93226', tipShow: true, op: 1, halo: '38px', haloBg: 'rgba(169,50,38,.2)', badge: true },
  inactive: { bg: '#DCE6F5', bd: '#fff', bw: '2px', bstyle: 'solid', fg: '#6C82A6', tip: '#DCE6F5', tipShow: false, op: 0.62, halo: '0', haloBg: 'transparent' }
};

export const S_STATES = {
  pickpend: { bg: '#fff', bd: '#001B45', radius: '50%', rot: '0deg', fg: '#001B45', glyph: '1' },
  pickdone: { bg: '#001B45', bd: '#001B45', radius: '50%', rot: '0deg', fg: '#fff', glyph: '✓' },
  delpend: { bg: '#fff', bd: '#087CF0', radius: '5px', rot: '0deg', fg: '#0768C9', glyph: '2' },
  deldone: { bg: '#137A45', bd: '#137A45', radius: '5px', rot: '0deg', fg: '#fff', glyph: '✓' },
  delfail: { bg: '#A93226', bd: '#A93226', radius: '5px', rot: '0deg', fg: '#fff', glyph: '✕' },
  hub: { bg: '#001B45', bd: '#001B45', radius: '4px', rot: '45deg', fg: '#fff', glyph: 'H' },
  wh: { bg: '#fff', bd: '#001B45', radius: '4px', rot: '45deg', fg: '#001B45', glyph: 'W' },
  transfer: { bg: '#fff', bd: '#10233F', radius: '100px', rot: '0deg', fg: '#10233F', glyph: '⇄' },
  incident: { bg: '#D99A00', bd: '#8A6300', radius: '3px', rot: '0deg', fg: '#fff', glyph: '!' }
};

export const LINE_STYLES = {
  planned: { stroke: '#087CF0', w: 4, dash: '', op: 1, h: '4px', sample: '#087CF0' },
  traveled: { stroke: '#001B45', w: 5.5, dash: '', op: 1, h: '5px', sample: '#001B45' },
  pending: { stroke: '#087CF0', w: 4, dash: '14 11', op: .95, h: '4px', sample: 'repeating-linear-gradient(90deg,#087CF0 0 10px,transparent 10px 18px)' },
  detour: { stroke: '#D99A00', w: 4.5, dash: '16 10', op: 1, h: '4px', sample: 'repeating-linear-gradient(90deg,#D99A00 0 12px,transparent 12px 20px)' },
  alt: { stroke: '#8B9DBA', w: 3, dash: '3 8', op: .9, h: '3px', sample: 'repeating-linear-gradient(90deg,#8B9DBA 0 3px,transparent 3px 9px)' },
  delayed: { stroke: '#A93226', w: 7, dash: '', op: .95, h: '7px', sample: '#A93226' },
  restricted: { stroke: '#A93226', w: 2, dash: '9 7', op: .8, h: '14px', sample: 'repeating-linear-gradient(45deg,rgba(169,50,38,.35) 0 5px,transparent 5px 11px)' }
};

export const ST_FG = { active: '#0768C9', delayed: '#8A6300', stopped: '#10233F', nosignal: '#6C82A6', offroute: '#A93226', incident: '#A93226', inactive: '#8B9DBA' };

export default {
  pack: 'mp3',
  badge: 'MP',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'ops',
  defaultScreen: 'lightmode',
  defaultStage: {},
  geo: { SCENES, PANEL_ROWS, V_STATES, S_STATES, LINE_STYLES, ST_FG }
};
