// Platform administration console (341–348) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.adm = {
    shell: { portal:'Administration console', account:'TR3SLOG · Platform', signout:'Sign out', searchPh:'Search users, roles, integrations or audit events',
      demo:'Reference figures', section:{platform:'Platform',access:'Access and control',system:'System'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{sysadmin:'System administrator',secadmin:'Security administrator',compliance:'Compliance reviewer',opsmgr:'Operations manager',finance:'Finance',support:'Support'} },
    nav: { adash:'Administration overview', users:'Users', roles:'Roles and permissions', audit:'Audit log', integr:'Integrations', flags:'Features and rollout', keys:'API keys and webhooks', maint:'Maintenance and backups' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the role, module or date range to see results.',
      errorT:'The information could not be loaded', errorHint:'The administration service did not respond. Please try again shortly.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'The administration console requires a connection; access changes are not allowed without network.',
      deniedT:'You do not have access to this section', deniedHint:'Platform administration is limited to authorized roles. Request access from the system administrator.',
      required:'Complete the required fields.', exported:'Export prepared and sent to your email.',
      restricted:'Restricted to authorized roles' },
    adash: {
      title:'Administration overview', sub:'Platform status, active access and recent configuration changes.',
      stats:[{k:'Active users',v:'——',d:'Reference'},{k:'Open sessions',v:'——',d:'Reference'},{k:'Defined roles',v:'6',d:'Defined in the product'},{k:'Active integrations',v:'——',d:'Reference'},{k:'Changes awaiting approval',v:'——',d:'Action required'},{k:'Audit events (7 days)',v:'——',d:'Reference'}],
      filters:['Entire platform','United States','Puerto Rico','Dominican Republic','Last 24 h','Last 7 days'],
      health:{t:'Service status',exp:true,cols:['Service','Scope','Last check','Owner','Implementation'],rows:[
        {c:['User authentication','Platform','——','Security administrator'],st:'ok',pill:'Active'},
        {c:['Multi-factor authentication (MFA)','Platform','——','Security administrator'],st:'bad',pill:'Not implemented'},
        {c:['Positions · Amazon Location','Maps and tracking','——','Operations manager'],st:'ok',pill:'Active'},
        {c:['Fleet Engine','Maps and tracking','——','Operations manager'],st:'bad',pill:'Not implemented'},
        {c:['Carrier labels','Fulfillment','——','Operations manager'],st:'bad',pill:'Not implemented'},
        {c:['Marketplaces (Amazon · eBay · Etsy · Walmart)','E-commerce','——','Operations manager'],st:'bad',pill:'Not implemented'}]},
      activity:{t:'Recent configuration changes',cols:['Event','Module','Author','Date and time','Approval','Status'],rows:[
        {c:['Support user created','Users','System administrator','——','Not required'],st:'ok',pill:'Applied'},
        {c:['Dispatch permission change','Roles and permissions','Security administrator','——','Second signature required'],st:'warn',pill:'Pending'},
        {c:['Venezuela market activation','International','System administrator','——','Executive approval'],st:'bad',pill:'Blocked'},
        {c:['API key rotation','Keys and webhooks','Security administrator','——','Not required'],st:'ok',pill:'Applied'}]},
      note:'Figures are reference values until the platform is connected; no service marked as not implemented is presented as active.'
    },
    users: {
      title:'Users', sub:'Platform accounts, assigned role, market scope and session status.',
      filters:['All','Active','Suspended','No recent sign-in','United States','Puerto Rico','Dominican Republic'],
      list:{t:'User accounts',exp:true,cols:['User','Email','Role','Scope','Last sign-in','Created by','MFA','Status'],rows:[
        {c:['C. Méndez','c.mendez@tr3slog.com','Operations manager','US · MIA','——','System administrator','Not implemented'],st:'ok',pill:'Active'},
        {c:['R. Vega','r.vega@tr3slog.com','Warehouse manager','PR · SJU','——','System administrator','Not implemented'],st:'ok',pill:'Active'},
        {c:['L. Peña','l.pena@tr3slog.com','Dispatcher','DO · SDQ','——','Operations manager','Not implemented'],st:'ok',pill:'Active'},
        {c:['A. Rojas','a.rojas@tr3slog.com','Support','Platform','——','System administrator','Not implemented'],st:'warn',pill:'Suspended'}]},
      form:{t:'New user account',fields:[{l:'Full name',ph:'First and last name',span:1},{l:'Corporate email',ph:'user@tr3slog.com',span:1},{l:'Assigned role',ph:'Select a defined role',span:1},{l:'Market scope',ph:'US · PR · DO',span:1},{l:'Reason for access',ph:'Justification recorded in the audit log',span:2}],submit:'Create user',ok:'Account created. The change is recorded in the audit log.'},
      toggles:{t:'Account policy',items:[
        {k:'Require password change on first sign-in',on:true},
        {k:'Sign out automatically on inactivity',on:true},
        {k:'Allow sign-in from the driver app',on:false},
        {k:'Multi-factor authentication required',on:false}]},
      note:'Multi-factor authentication is not implemented; the switch is shown for future configuration and does not protect the account today.'
    },
    roles: {
      title:'Roles and permissions', sub:'Per-module permissions for each defined role. Changes require a second signature.',
      filters:['All modules','Operations','Warehouse','Finance','E-commerce','Maps and GPS'],
      matrix:{t:'Permission matrix',exp:true,cols:['Role','Operations','Warehouse','Finance','E-commerce','Maps and GPS','Administration','Scope'],rows:[
        {c:['System administrator','Full','Full','Read','Full','Full','Full','Platform'],st:'info',pill:'Unrestricted'},
        {c:['Security administrator','Read','Read','Read','Read','Read','Full','Platform'],st:'ok',pill:'Authorized'},
        {c:['Operations manager','Full','Read','Read','Read','Full','No access','By market'],st:'ok',pill:'Authorized'},
        {c:['Finance','Read','No access','Full','Read','No access','No access','Platform'],st:'ok',pill:'Authorized'},
        {c:['Compliance reviewer','Read','Read','Read','Read','Read','Read','Platform'],st:'ok',pill:'Read only'},
        {c:['Support','Read','No access','No access','Read','No access','No access','By market'],st:'ok',pill:'Read only'}]},
      panels:[
        {t:'Rules that cannot be delegated',items:[
          {k:'Refunds and credits',v:'Require approval'},
          {k:'Venezuela market activation',v:'Executive approval'},
          {k:'Dispatch with discrepancies',v:'Blocked'},
          {k:'Fleet visibility to the customer',v:'Never'}]},
        {t:'Permission changes',items:[
          {k:'Approval needed',v:'Second signature'},
          {k:'Record',v:'Append only'},
          {k:'Effective',v:'On approval'},
          {k:'Reversal',v:'New approved change'}]}],
      note:'The matrix reflects the permissions the screens enforce today. Widening a permission does not enable features marked as not implemented.'
    },
    audit: {
      title:'Audit log', sub:'Append-only history of access, configuration changes and sensitive actions.',
      filters:['All events','Access','Permissions','Data','Integrations','Last 7 days','Last 30 days'],
      list:{t:'Recorded events',exp:true,cols:['Date and time','Event','Module','Author','Role','Origin','Result'],rows:[
        {c:['——','Platform sign-in','Authentication','C. Méndez','Operations manager','Browser'],st:'ok',pill:'Allowed'},
        {c:['——','Attempted access to Finance','Finance','A. Rojas','Support','Browser'],st:'bad',pill:'Denied'},
        {c:['——','Dispatch permission change','Roles and permissions','Security administrator','Security administrator','Console'],st:'warn',pill:'Awaiting signature'},
        {c:['——','Financial report export','Finance','Finance','Finance','Console'],st:'ok',pill:'Allowed'},
        {c:['——','Attempted Venezuela activation','International','System administrator','System administrator','Console'],st:'bad',pill:'Blocked'}]},
      panels:[
        {t:'Log integrity',items:[
          {k:'Mode',v:'Append only'},
          {k:'Editing',v:'Not allowed'},
          {k:'Deletion',v:'Not allowed'},
          {k:'Retention',v:'Defined by compliance'}]},
        {t:'Recorded scope',items:[
          {k:'Access and sessions',v:'Included'},
          {k:'Permission changes',v:'Included'},
          {k:'Inventory adjustments',v:'Included'},
          {k:'Chain of custody',v:'Included'}]}],
      note:'The log is append only: no entry can be edited or deleted from the console.'
    },
    integr: {
      title:'Integrations', sub:'External services connected to the platform and their real implementation status.',
      filters:['All','Active','Not implemented','Maps and GPS','E-commerce','Carriers','Payments'],
      list:{t:'External services',exp:true,cols:['Service','Category','Use in the product','Data scope','Owner','Status'],rows:[
        {c:['Amazon Location','Maps and GPS','Master source of positions','Active route and shift','Operations manager'],st:'ok',pill:'Active'},
        {c:['Fleet Engine','Maps and GPS','Not in use · pending scale','—','Operations manager'],st:'bad',pill:'Not implemented'},
        {c:['Amazon · eBay · Etsy · Walmart','E-commerce','No order connection','—','Operations manager'],st:'bad',pill:'Not implemented'},
        {c:['Carrier labels','Carriers','No label generation','—','Operations manager'],st:'bad',pill:'Not implemented'},
        {c:['WhatsApp Business','Notifications','Support contact','Contact details','Support'],st:'warn',pill:'Partial'},
        {c:['Payment gateway','Payments','No online payments','—','Finance'],st:'bad',pill:'Not implemented'}]},
      panels:[
        {t:'Current decision on positions',items:[
          {k:'Master source',v:'Amazon Location'},
          {k:'Fleet Engine',v:'Not implemented'},
          {k:'Tracking condition',v:'Active route and shift'},
          {k:'Stale position',v:'Never shown as current'}]},
        {t:'Requirements to activate an integration',items:[
          {k:'Data contract',v:'Defined and reviewed'},
          {k:'Screen or flow',v:'Required'},
          {k:'Approval',v:'System administrator'},
          {k:'Record',v:'Append-only audit'}]}],
      note:'No service marked as not implemented produces data in the screens; views that mention it state so explicitly.'
    },
    flags: {
      title:'Features and rollout', sub:'Per-market feature switches. None of them enables services that are not implemented.',
      toggles:{t:'Feature switches',items:[
        {k:'Public shipment tracking',on:true},
        {k:'Business customer portal',on:true},
        {k:'Unplanned warehouse receiving',on:true},
        {k:'E-commerce returns',on:true},
        {k:'Venezuela market',on:false},
        {k:'Carrier labels',on:false},
        {k:'Marketplace connection',on:false}]},
      list:{t:'Rollout by market',exp:true,cols:['Feature','United States','Puerto Rico','Dominican Republic','Venezuela','Approval','Status'],rows:[
        {c:['Public tracking','Active','Active','Active','Not available','Not required'],st:'ok',pill:'Rolled out'},
        {c:['Business portal','Active','Active','Active','Not available','Not required'],st:'ok',pill:'Rolled out'},
        {c:['Venezuela market','—','—','—','In preparation','Executive approval'],st:'bad',pill:'Disabled'},
        {c:['Carrier labels','—','—','—','—','Pending implementation'],st:'bad',pill:'Not implemented'}]},
      note:'Venezuela market activation remains disabled without executive approval; the switch alone does not enable it.'
    },
    keys: {
      title:'API keys and webhooks', sub:'Technical credentials, read scope and notification destinations.',
      filters:['All','Active','Rotation pending','Revoked'],
      list:{t:'Issued keys',exp:true,cols:['Identifier','Scope','Created','Last used','Rotation','Owner','Status'],rows:[
        {c:['tr3s_live_····a91','Shipment read','——','——','——','Security administrator'],st:'ok',pill:'Active'},
        {c:['tr3s_live_····d40','Inventory read','——','——','Pending','Security administrator'],st:'warn',pill:'Rotation pending'},
        {c:['tr3s_test_····17c','Test environment','——','——','——','System administrator'],st:'info',pill:'Test'},
        {c:['tr3s_live_····55e','Billing read','——','——','——','Finance'],st:'bad',pill:'Revoked'}]},
      form:{t:'New API key',fields:[{l:'Key name',ph:'Intended use',span:1},{l:'Scope',ph:'Shipment read',span:1},{l:'Webhook destination',ph:'https://',span:2},{l:'Reason for issuance',ph:'Justification recorded in the audit log',span:2}],submit:'Issue key',ok:'Key issued. It is shown once and recorded in the audit log.'},
      hist:{t:'Webhook history',cols:['Destination','Event','Attempts','Last response','Status'],rows:[
        {c:['https://··· /shipments','Shipment status change','——','——'],st:'ok',pill:'Delivered'},
        {c:['https://··· /inventory','Inventory adjustment','——','——'],st:'warn',pill:'Retrying'},
        {c:['https://··· /invoices','Invoice issued','——','——'],st:'bad',pill:'Failed'}]},
      note:'Keys are shown only once when issued. The platform never displays existing credentials on screen.'
    },
    maint: {
      title:'Maintenance and backups', sub:'Maintenance windows, backups and restore verification.',
      stats:[{k:'Last backup',v:'——',d:'Reference'},{k:'Frequency',v:'——',d:'Reference'},{k:'Retention',v:'——',d:'Defined by compliance'},{k:'Restore verified',v:'——',d:'Test required'}],
      steps:{t:'Maintenance window',items:['Notify users','Read-only mode','Apply changes','Verification','Reopen'],action:'Advance stage',ok:'Stage recorded in the maintenance history.'},
      panels:[
        {t:'Backups',items:[
          {k:'Scope',v:'Configuration and logs'},
          {k:'Encryption',v:'At rest and in transit'},
          {k:'Location',v:'Defined by infrastructure'},
          {k:'Restore test',v:'Pending execution'}]},
        {t:'During maintenance',items:[
          {k:'Public tracking',v:'Read only'},
          {k:'Warehouse scans',v:'Queued on the device'},
          {k:'Dispatch',v:'Blocked'},
          {k:'Audit',v:'Keeps recording'}]}],
      hist:{t:'Maintenance history',exp:true,cols:['Window','Scope','Duration','Author','Result'],rows:[
        {c:['——','Platform configuration','——','System administrator'],st:'ok',pill:'Completed'},
        {c:['——','Permission update','——','Security administrator'],st:'ok',pill:'Completed'},
        {c:['——','Restore test','——','System administrator'],st:'warn',pill:'Pending'}]},
      note:'Backup and restore data are reference values until the infrastructure is connected; the restore test is still pending.'
    }
  };
})();
