/**
 * ar2.js — module config extracted from "TR3SLOG GPS Events and Live.dc.html".
 *
 * Screen identifiers, roles, permissions, navigation and block definitions are
 * copied verbatim from the HTML module. Do not rename or remove entries: they
 * are the product's routes and permission rules.
 */

export const ROLES = ['sysadmin', 'arch', 'devops', 'secadm', 'backend', 'mobile', 'datadm', 'qa', 'privadm', 'ops'];

export const NAV_ICONS = {
  geofences: 'M5 6h14v12H5z|circle:12,12,3.4',
  trackergeo: 'circle:7,12,3|circle:17,12,3|M10 12h4',
  geoevents: 'M13 3L5 14h6l-1 7 8-11h-6z',
  geohistory: 'M4 12a8 8 0 1114 5|M4 12V7M4 12h5|M12 9v4l3 2',
  live: 'circle:12,12,2.5|M8 8a5.6 5.6 0 000 8M16 8a5.6 5.6 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14',
  channels: 'M4 7h16M4 12h11M4 17h7',
  wsconn: 'M4 12h4l2-4 4 8 2-4h4|circle:4,12,1.4|circle:20,12,1.4',
  distribution: 'circle:5,12,2|circle:19,6,2|circle:19,18,2|M7 12l10-5M7 12l10 5',
  gmaps: 'M4 7l6-3 4 3 6-3v13l-6 3-4-3-6 3z|M10 4v14M14 7v14',
  fleetengine: 'M5 13h9l-1.6-4H6.6z|circle:8,16.5,1.5|M16 8h4v9h-4z|M4 4l16 16'
};

export const PAGES = {
  geofences: { roles: ['arch', 'backend', 'devops', 'ops', 'datadm'], blocks: [['stats', 'stats', { cols: 4 }], ['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  trackergeo: { roles: ['arch', 'devops', 'datadm', 'sysadmin'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  geoevents: { roles: ['arch', 'backend', 'devops', 'qa'], sensitive: true, blocks: [['code', 'code'], ['table', 'list'], ['note', 'note']] },
  geohistory: { roles: ['arch', 'backend', 'devops', 'ops', 'privadm'], sensitive: true, blocks: [['chips', 'filters'], ['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  live: { roles: ['arch', 'backend', 'devops', 'qa'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 1 }], ['note', 'note']] },
  channels: { roles: ['arch', 'backend', 'secadm', 'privadm'], sensitive: true, blocks: [['code', 'code'], ['table', 'list'], ['note', 'note']] },
  wsconn: { roles: ['arch', 'backend', 'devops', 'mobile'], blocks: [['steps', 'steps'], ['table', 'list'], ['note', 'note']] },
  distribution: { roles: ['arch', 'backend', 'devops', 'qa'], blocks: [['steps', 'steps'], ['table', 'list'], ['note', 'note']] },
  gmaps: { roles: ['arch', 'backend', 'devops', 'secadm'], sensitive: true, blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] },
  fleetengine: { roles: ['arch', 'devops', 'sysadmin', 'ops'], blocks: [['table', 'list'], ['panels', 'panels', { cols: 2 }], ['note', 'note']] }
};

export const NAV_GROUPS = [
  { key: 'geo', keys: ['geofences', 'trackergeo', 'geoevents', 'geohistory'] },
  { key: 'live', keys: ['live', 'channels', 'wsconn', 'distribution'] },
  { key: 'maps', keys: ['gmaps', 'fleetengine'] }
];

export default {
  pack: 'ar2',
  badge: 'PV',
  roles: ROLES,
  pages: PAGES,
  navGroups: NAV_GROUPS,
  navIcons: NAV_ICONS,
  defaultRole: 'arch',
  defaultScreen: 'geofences',
  defaultStage: {},
  geo: null
};
