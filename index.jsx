/**
 * index.js — one ready-made component per TR3SLOG administration module.
 *
 * Every component is <ModuleConsole> bound to its config. Props: defaultRole,
 * startScreen, dict, lang.
 *
 *   import { WarehouseReceiving } from './react';
 *   <WarehouseReceiving defaultRole="wmgr" startScreen="wdash" />
 */

import React from 'react';
import ModuleConsole from './ModuleConsole.jsx';

import admConfig from './modules/adm.js';
import opsConfig from './modules/ops.js';
import ec4Config from './modules/ec4.js';
import ec1Config from './modules/ec1.js';
import ec3Config from './modules/ec3.js';
import ec5Config from './modules/ec5.js';
import ec2Config from './modules/ec2.js';
import ec6Config from './modules/ec6.js';
import entConfig from './modules/ent.js';
import gvxConfig from './modules/gvx.js';
import finConfig from './modules/fin.js';
import ar3Config from './modules/ar3.js';
import ar2Config from './modules/ar2.js';
import ar1Config from './modules/ar1.js';
import ar4Config from './modules/ar4.js';
import mp1Config from './modules/mp1.js';
import mp3Config from './modules/mp3.js';
import mp2Config from './modules/mp2.js';
import parConfig from './modules/par.js';
import cfgConfig from './modules/cfg.js';
import audConfig from './modules/aud.js';
import pv2Config from './modules/pv2.js';
import pv1Config from './modules/pv1.js';
import pv4Config from './modules/pv4.js';
import pv3Config from './modules/pv3.js';
import govConfig from './modules/gov.js';
import quaConfig from './modules/qua.js';
import supConfig from './modules/sup.js';
import wh4Config from './modules/wh4.js';
import wh2Config from './modules/wh2.js';
import wh3Config from './modules/wh3.js';
import wh1Config from './modules/wh1.js';
import wh5Config from './modules/wh5.js';

export { default as ModuleConsole } from './ModuleConsole.jsx';
export { default as InternationalAndAdmin } from './InternationalAndAdmin.jsx';
export { default as BusinessPortal } from './BusinessPortal.jsx';
export { default as DriverApp } from './DriverApp.jsx';
export { default as PlatformApp } from './PlatformApp.jsx';
export { default as Website } from './Website.jsx';
export * from './tokens.js';

export const AdminConsole = props => <ModuleConsole config={admConfig} {...props} />;
export const AdvancedOperations = props => <ModuleConsole config={opsConfig} {...props} />;
export const EcommerceFulfillment = props => <ModuleConsole config={ec4Config} {...props} />;
export const EcommerceOrders = props => <ModuleConsole config={ec1Config} {...props} />;
export const EcommercePreparation = props => <ModuleConsole config={ec3Config} {...props} />;
export const EcommerceReturns = props => <ModuleConsole config={ec5Config} {...props} />;
export const EcommerceSellers = props => <ModuleConsole config={ec2Config} {...props} />;
export const EcommerceShippingAndBilling = props => <ModuleConsole config={ec6Config} {...props} />;
export const EnterpriseAndContracts = props => <ModuleConsole config={entConfig} {...props} />;
export const ExpansionAndGovernance = props => <ModuleConsole config={gvxConfig} {...props} />;
export const FinanceAndClaims = props => <ModuleConsole config={finConfig} {...props} />;
export const GPSDataAndResilience = props => <ModuleConsole config={ar3Config} {...props} />;
export const GPSEventsAndLive = props => <ModuleConsole config={ar2Config} {...props} />;
export const GPSIngestion = props => <ModuleConsole config={ar1Config} {...props} />;
export const GPSObservability = props => <ModuleConsole config={ar4Config} {...props} />;
export const MapOperations = props => <ModuleConsole config={mp1Config} {...props} />;
export const MapQualityAndRoles = props => <ModuleConsole config={mp3Config} {...props} />;
export const MapStates = props => <ModuleConsole config={mp2Config} {...props} />;
export const PartnersAndCarriers = props => <ModuleConsole config={parConfig} {...props} />;
export const PlatformConfiguration = props => <ModuleConsole config={cfgConfig} {...props} />;
export const PreHandoffAudit = props => <ModuleConsole config={audConfig} {...props} />;
export const PrivacyAccessControl = props => <ModuleConsole config={pv2Config} {...props} />;
export const PrivacyGPSTracking = props => <ModuleConsole config={pv1Config} {...props} />;
export const PrivacyRetentionAndRights = props => <ModuleConsole config={pv4Config} {...props} />;
export const PrivacySecurityControls = props => <ModuleConsole config={pv3Config} {...props} />;
export const SecurityAndGovernance = props => <ModuleConsole config={govConfig} {...props} />;
export const ServiceQuality = props => <ModuleConsole config={quaConfig} {...props} />;
export const SupportAndCompliance = props => <ModuleConsole config={supConfig} {...props} />;
export const WarehouseDispatch = props => <ModuleConsole config={wh4Config} {...props} />;
export const WarehouseInventory = props => <ModuleConsole config={wh2Config} {...props} />;
export const WarehouseMovements = props => <ModuleConsole config={wh3Config} {...props} />;
export const WarehouseReceiving = props => <ModuleConsole config={wh1Config} {...props} />;
export const WarehouseResources = props => <ModuleConsole config={wh5Config} {...props} />;

/** All module configs, keyed by i18n pack name. */
export const CONFIGS = {
  'adm': admConfig,
  'ops': opsConfig,
  'ec4': ec4Config,
  'ec1': ec1Config,
  'ec3': ec3Config,
  'ec5': ec5Config,
  'ec2': ec2Config,
  'ec6': ec6Config,
  'ent': entConfig,
  'gvx': gvxConfig,
  'fin': finConfig,
  'ar3': ar3Config,
  'ar2': ar2Config,
  'ar1': ar1Config,
  'ar4': ar4Config,
  'mp1': mp1Config,
  'mp3': mp3Config,
  'mp2': mp2Config,
  'par': parConfig,
  'cfg': cfgConfig,
  'aud': audConfig,
  'pv2': pv2Config,
  'pv1': pv1Config,
  'pv4': pv4Config,
  'pv3': pv3Config,
  'gov': govConfig,
  'qua': quaConfig,
  'sup': supConfig,
  'wh4': wh4Config,
  'wh2': wh2Config,
  'wh3': wh3Config,
  'wh1': wh1Config,
  'wh5': wh5Config
};
