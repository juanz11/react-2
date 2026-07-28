# TR3SLOG — React export

React source for the TR3SLOG platform. Same screens, same routes, same
permissions and same translations as the HTML modules in the project root — only
the rendering layer changed.

## What is here

| Path | Purpose |
| --- | --- |
| `tokens.js` | Brand tokens (navy, electric blue, gold accent, borders, type stacks) |
| `blocks.jsx` | The 16 content blocks + `renderBlock` dispatcher |
| `GeoMap.jsx` | Geographic operations map (map modules only) |
| `ModuleConsole.jsx` | Shared application shell driven by a module config |
| `Website.jsx` | Public site: home, services, tracking, quote, pickup, coverage, how, about, contact, FAQ |
| `PlatformApp.jsx` | Auth + customer portal + operations console (role switch) |
| `DriverApp.jsx` | Driver mobile app (480px frame, 5 tabs, proof of delivery) |
| `BusinessPortal.jsx` | Business customer portal (bulk, recurring, team, billing, invoices) |
| `InternationalAndAdmin.jsx` | International shipping + API, webhooks, rate card, analytics |
| `modules/<pack>.js` | One config per module: `PAGES`, `NAV_GROUPS`, `NAV_ICONS`, `ROLES`, defaults |
| `index.jsx` | One ready-made component per module + `CONFIGS` map |
| `i18n/` | Translation packs (`en`, `es`, `zh-CN`) — unchanged, load before mounting |

## Usage

```jsx
// load the base + module packs once (side-effect scripts)
import './i18n/en.js';
import './i18n/es.js';
import './i18n/zh-CN.js';
import './i18n/wh1.en.js';
import './i18n/wh1.es.js';
import './i18n/wh1.zh-CN.js';

import { WarehouseReceiving } from './index.jsx';

<WarehouseReceiving defaultRole="wmgr" startScreen="wdash" />
```

Or drive the shell directly:

```jsx
import ModuleConsole from './ModuleConsole.jsx';
import wh1 from './modules/wh1.js';

<ModuleConsole config={wh1} startScreen="recv" />
```

Props on every module component: `defaultRole`, `startScreen`, `dict` (own
dictionary instead of `window.TR3S_I18N`), `lang` (pins the language and skips
the stored preference).

## Modules included (33)

`adm` AdminConsole · `ops` AdvancedOperations · `ec1`–`ec6` Ecommerce (Orders,
Sellers, Preparation, Fulfillment, Returns, ShippingAndBilling) · `ent`
EnterpriseAndContracts · `gvx` ExpansionAndGovernance · `fin` FinanceAndClaims ·
`ar1`–`ar4` GPS (Ingestion, EventsAndLive, DataAndResilience, Observability) ·
`mp1`–`mp3` Maps (Operations, States, QualityAndRoles) · `par`
PartnersAndCarriers · `cfg` PlatformConfiguration · `aud` PreHandoffAudit ·
`pv1`–`pv4` Privacy (GPSTracking, AccessControl, SecurityControls,
RetentionAndRights) · `gov` SecurityAndGovernance · `qua` ServiceQuality · `sup`
SupportAndCompliance · `wh1`–`wh5` Warehouse (Receiving, Inventory, Movements,
Dispatch, Resources)

Not yet converted (bespoke layouts, phase 2): Website, App, Driver App, Business
Portal, International and Admin.

### Bespoke modules (converted individually)

`Website` · `PlatformApp` · `DriverApp` · `BusinessPortal` ·
`InternationalAndAdmin` — these do not use `ModuleConsole`; each owns its own
layout. Props: `startScreen` (or `startPage` on `Website`), `dict`, `lang`.

```jsx
import { Website, PlatformApp, DriverApp } from './index.jsx';

<Website startPage="home" />
<PlatformApp startScreen="signin" />
<DriverApp startScreen="dash" />
```

The photo and image slots in these five are plain file inputs with a local
preview — nothing is uploaded. Replace them with your CMS or upload service.

## Block types

`stats` · `chips` · `table` · `panels` · `cards` · `form` · `toggles` · `steps` ·
`timeline` · `scan` · `map` (zone map, or geographic map when the config has
`geo`) · `code` · `swatches` · `markers` · `lines` · `note`

A screen declares blocks as `[type, dataKey, options]`; the data comes from the
i18n pack under that key. Add a block by adding it to the module config and the
matching key in all three language files.

## Requirements

- React 16.8+ (hooks). JSX — needs a bundler; the files do not run uncompiled.
- No CSS files, no UI library. All styling is inline with the tokens.
- Language preference is stored in `localStorage` under `tr3slog.lang`.

## Product rules that must survive any refactor

- No backend is connected. Every visible figure is an identified placeholder (`——`).
- MFA, Fleet Engine, marketplaces (Amazon, eBay, Etsy, Walmart), carrier labels
  and payments are shown as **not implemented** — never as active.
- Maps carry the **Demo Data · no live GPS** badge; a stale position is never
  presented as current.
- Geofence entry does not close a delivery · inventory is not deducted on
  reservation · discrepancies block dispatch · refunds and credits require
  approval · tracking happens only with an active route and shift · the customer
  never sees the fleet.
- Chain of custody, adjustments and the audit log are append-only.
- Do not rename or delete screen identifiers, roles, permission rules or i18n
  keys. Never mix languages on one screen.
