/**
 * mp1.js — module config extracted from "TR3SLOG Map Operations.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['ops', 'disp', 'driver', 'clientadm', 'exec', 'support', 'privadm', 'sysadmin'];

export const NAV_ICONS = {
  dash: 'M4 5h16v14H4z|M4 10h16M9 10v9',
  full: 'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z|M9 4v14M15 6v14',
  desktop: 'M3 5h18v11H3z|M9 20h6M12 16v4',
  tablet: 'M5 3h14v18H5z|M10 18h4',
  mobile: 'M7 2h10v20H7z|M10 5h4|circle:12,18.5,1.2',
  tokens: 'circle:9,9,5|circle:15,15,5',
  basestyle: 'M4 7l6-3 4 3 6-3v13l-6 3-4-3-6 3z',
  vmarkers: 'M5 13h14l-2-5H7z|circle:8,17,1.7|circle:16,17,1.7',
  smarkers: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z|circle:12,10,2.4',
  routes: 'M5 19c4 0 3-6 7-6s3-8 7-8|circle:5,19,1.8|circle:19,5,1.8',
  sidepanel: 'M3 5h18v14H3z|M14 5v14',
  vdetail: 'M5 13h10l-1.6-4H6.6z|circle:8,16.5,1.5|M17 6h4v12h-4z',
  sdetail: 'M4 8l8-4 8 4v8l-8 4-8-4z|M12 12v8M4 8l8 4 8-4'
};

export const PAGES = {
  dash: { roles: ['ops', 'disp', 'sysadmin', 'exec', 'privadm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  full: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '620px', panel: true }], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  desktop: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '560px', panel: true }], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  tablet: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '620px', panel: true, frame: 'tablet' }], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  mobile: { roles: ['driver', 'ops', 'disp'], blocks: [['map', 'map', { scene: 'client', h: '640px', panel: true, frame: 'mobile' }], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  tokens: { roles: ['ops', 'disp', 'sysadmin', 'exec'], blocks: [['swatches', 'swatches'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  basestyle: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'plain', h: '460px', panel: false }], ['table', 'list'], ['note', 'note']] },
  vmarkers: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '480px', panel: false }], ['markers', 'markers', { set: 'v' }], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  smarkers: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '440px', panel: false }], ['markers', 'markers', { set: 's' }], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  routes: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '480px', panel: false }], ['lines', 'lines'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  sidepanel: { roles: ['ops', 'disp', 'sysadmin'], blocks: [['map', 'map', { scene: 'ops', h: '540px', panel: true }], ['table', 'list'], ['note', 'note']] },
  vdetail: { roles: ['ops', 'disp', 'support'], blocks: [['map', 'map', { scene: 'ops', h: '540px', panel: true, panelW: '340px' }], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  sdetail: { roles: ['clientadm', 'support', 'ops', 'disp'], sensitive: true, blocks: [['map', 'map', { scene: 'client', h: '520px', panel: true }], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'base', keys: ['dash', 'full', 'desktop', 'tablet', 'mobile'] },
  { key: 'visual', keys: ['tokens', 'basestyle', 'vmarkers', 'smarkers', 'routes'] },
  { key: 'panels', keys: ['sidepanel', 'vdetail', 'sdetail'] }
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
  pack: 'mp1',
  badge: 'MP',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'ops',
  defaultScreen: 'full',
  defaultStage: {},
  geo: { SCENES, PANEL_ROWS, V_STATES, S_STATES, LINE_STYLES, ST_FG }
};
