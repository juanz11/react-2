// Encryption, keys, data inventory, access logs & devices (236–247) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.pv3 = {
    shell: { portal:'Privacy · security controls', account:'TR3SLOG · Privacy & security', signout:'Sign out', searchPh:'Search key, dataset, access record, session or device',
      demo:'Placeholder figures', section:{crypto:'Encryption & data',audit:'Access, sessions & devices'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{privadm:'Privacy administrator',secadm:'Security administrator',compliance:'Compliance reviewer',orgowner:'Organization owner',ops:'Operations manager',disp:'Dispatcher',support:'Customer support',clientadm:'Client administrator',driver:'Driver',auditor:'Auditor',sysadmin:'System administrator'} },
    nav: { transit:'Encryption in transit', atrest:'Encryption at rest', keys:'Key management', inventory:'GPS data inventory', classification:'Data classification', accesslog:'Location access log', exportlog:'GPS export log', anomalies:'Anomalous access alerts', sessions:'Session monitoring', mfa:'Multi-factor authentication', devices:'Authorized devices', retention:'GPS retention policy' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the period, user or system to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Changes are queued and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Security controls are limited to administrators. Request access from a security administrator.',
      required:'Please complete the required fields.', exported:'Export prepared with an expiring encrypted link.',
      auditT:'Access history', auditNote:'Access and export history is immutable.',
      restricted:'Restricted to authorized roles' },
    transit: {
      title:'Encryption in transit', sub:'No GPS data travels over an unencrypted connection.',
      list:{t:'Transport controls',exp:true,cols:['Control','Requirement','State','Coverage','Last verified'],rows:[
        {c:['HTTPS and current TLS','TLS 1.2 minimum · 1.3 preferred','Enforced','All endpoints','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['App to API','Certificate pinning','Enforced','Driver and customer apps','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Encrypted WebSockets','WSS only','Enforced','Live tracking','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Valid certificates','Auto-renewal','Enforced','All domains','2026-07-20'],st:'ok',pill:'Compliant'},
        {c:['Insecure protocols','Rejected','Enforced','HTTP · TLS 1.0 · TLS 1.1','2026-07-20'],st:'ok',pill:'Rejected'},
        {c:['Request authentication','Token per request','Enforced','All APIs','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Replay protection','Nonce and timestamp','Enforced','Position ingestion','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Device validation','Registered device token','Enforced','Position ingestion','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Secret rotation','Every —— days','Scheduled','API credentials','2026-07-01'],st:'warn',pill:'Rotation due'}]},
      panels:[{t:'If a connection is not secure',items:[{k:'Position ingestion',v:'Rejected · queued on the device'},{k:'Location query',v:'Blocked'},{k:'Export',v:'Blocked'},{k:'Event',v:'Written to the security log'},{k:'Alert',v:'Security administrator'}]}],
      note:'Positions never travel over an unencrypted connection: the device queues them until a secure channel is available.'
    },
    atrest: {
      title:'Encryption at rest', sub:'What is encrypted, with which key and in which environment.',
      list:{t:'Protected data',exp:true,cols:['Data','Store','Key','Environment','Access restriction','Backups','State'],rows:[
        {c:['Coordinates','Primary database','KEY-GPS-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['GPS history','Primary database','KEY-GPS-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Addresses','Primary database','KEY-ADDR-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Delivery evidence','Object storage','KEY-DOC-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Photos','Object storage','KEY-DOC-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Signatures','Object storage','KEY-DOC-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Documents','Object storage','KEY-DOC-01','Production','Authorized roles','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Personal identifiers','Primary database','KEY-PII-01','Production','Named users','Encrypted'],st:'ok',pill:'Encrypted'},
        {c:['Tokens','Secret store','KEY-SEC-01','Production','Services only','Not backed up'],st:'ok',pill:'Encrypted'},
        {c:['Backups','Backup storage','KEY-BKP-01','Production','Restricted','Encrypted'],st:'ok',pill:'Encrypted'}]},
      panels:[{t:'Controls',items:[{k:'Key management',v:'Managed keys per data family'},{k:'Rotation',v:'Scheduled per key'},{k:'Environment separation',v:'Production · staging · development'},{k:'Key access',v:'Restricted and logged'},{k:'Recovery',v:'Documented procedure'},{k:'Revocation',v:'Immediate on compromise'}]}],
      note:'Staging and development never use production keys or real GPS data.'
    },
    keys: {
      title:'Encryption key management', sub:'Key inventory and rotation. Secret material is never displayed.',
      stats:[{k:'Active keys',v:'——',d:'Placeholder'},{k:'Rotation due',v:'——',d:'Needs action'},{k:'Revoked keys',v:'——',d:'Placeholder'},{k:'Users with key access',v:'——',d:'Placeholder'}],
      filters:['All','Production','Staging','Rotation due','Revoked'],
      list:{t:'Keys',exp:true,cols:['Key','Environment','Protected data','Owner','Created','Last rotation','Next rotation','Authorized users','Incidents','Status'],rows:[
        {c:['KEY-GPS-01','Production','Coordinates and history','Security administrator','2026-01-10','2026-07-01','2026-10-01','2','0'],st:'ok',pill:'Active'},
        {c:['KEY-ADDR-01','Production','Addresses','Security administrator','2026-01-10','2026-06-15','2026-09-15','2','0'],st:'ok',pill:'Active'},
        {c:['KEY-DOC-01','Production','Evidence and documents','Security administrator','2026-01-10','2026-04-02','2026-07-30','2','0'],st:'warn',pill:'Rotation due'},
        {c:['KEY-PII-01','Production','Personal identifiers','Privacy administrator','2026-01-10','2026-07-01','2026-10-01','1','0'],st:'ok',pill:'Active'},
        {c:['KEY-STG-01','Staging','Synthetic data','System administrator','2026-02-01','2026-05-01','2026-08-01','3','0'],st:'ok',pill:'Active'},
        {c:['KEY-GPS-00','Production','Legacy coordinates','Security administrator','2025-03-01','—','—','0','1'],st:'bad',pill:'Revoked'}]},
      panels:[{t:'Rules',items:[{k:'Secret material',v:'Never displayed in the interface'},{k:'Rotation',v:'Scheduled and recorded'},{k:'Access',v:'Named users with MFA'},{k:'Usage',v:'Logged per key'},{k:'Revocation',v:'Immediate, with re-encryption plan'}]}],
      note:'The interface shows key identifiers, owners and rotation dates — never the secret itself.'
    },
    inventory: {
      title:'GPS data inventory', sub:'What is collected, why, where it lives and how it is deleted.',
      filters:['All','Position','History','Address','Evidence','Device'],
      list:{t:'Data inventory',exp:true,cols:['Data type','Source','Purpose','Receiving system','Storing system','Users with access','Retention','Basis','Sensitivity','Deletion method','Region'],rows:[
        {c:['Position during route','Driver app','Route operation','Tracking API','Primary database','Dispatch · operations','Per policy','Operational','Sensitive','Hard delete','US'],st:'ok',pill:'Documented'},
        {c:['Route history','Tracking API','Traceability and claims','Tracking API','Primary database','Operations · compliance','Per policy','Operational · legal','Sensitive','Hard delete','US'],st:'ok',pill:'Documented'},
        {c:['Delivery address','Order','Delivery','Orders API','Primary database','Dispatch · driver','Per policy','Contractual','Restricted','Hard delete','US'],st:'ok',pill:'Documented'},
        {c:['Delivery evidence','Driver app','Proof of delivery','Storage API','Object storage','Operations · support','Per policy','Contractual','Confidential','Hard delete','US'],st:'ok',pill:'Documented'},
        {c:['Device data','Driver app','Security and validation','Devices API','Primary database','Security','Per policy','Security','Confidential','Hard delete','US'],st:'ok',pill:'Documented'},
        {c:['Aggregated metrics','Analytics','Planning and reporting','Analytics','Analytics store','Executives','Extended','Legitimate interest','Internal','Anonymized','US'],st:'info',pill:'Aggregated'}]},
      note:'The inventory is the source of truth for retention and deletion: a data type without an entry cannot be collected.'
    },
    classification: {
      title:'Data classification', sub:'Every data type carries a classification that drives its controls.',
      list:{t:'Classification',exp:true,cols:['Data','Classification','Who can view it','Export','Masking','Encryption','Retention'],rows:[
        {c:['Real-time location','Restricted','Dispatch · operations','With approval','Outside role scope','Yes','Limited'],st:'bad',pill:'Restricted'},
        {c:['Movement history','Sensitive','Operations · compliance','With approval','By default','Yes','Per policy'],st:'bad',pill:'Sensitive'},
        {c:['Residential address','Restricted','Assigned driver','Blocked','Yes','Yes','Per policy'],st:'bad',pill:'Restricted'},
        {c:['Exact coordinates','Restricted','Authorized roles','Blocked','Yes','Yes','Limited'],st:'bad',pill:'Restricted'},
        {c:['Personal routes','Sensitive','Driver · compliance','Blocked','Yes','Yes','Per policy'],st:'bad',pill:'Sensitive'},
        {c:['Signatures','Sensitive','Operations · support','With approval','Partial','Yes','Per policy'],st:'bad',pill:'Sensitive'},
        {c:['Identity documents','Restricted','Compliance','Blocked','Yes','Yes','Per policy'],st:'bad',pill:'Restricted'},
        {c:['Device data','Confidential','Security','With approval','Partial','Yes','Per policy'],st:'warn',pill:'Confidential'},
        {c:['Service zones','Internal','Internal staff','Allowed','No','Yes','Extended'],st:'info',pill:'Internal'},
        {c:['Published coverage','Public','Anyone','Allowed','No','—','Extended'],st:'ok',pill:'Public'}]},
      note:'Classification is not decorative: it decides masking, export permission, encryption and retention for each data type.'
    },
    accesslog: {
      title:'Location access log', sub:'Every location query is recorded and the log cannot be edited.',
      stats:[{k:'Queries (24 h)',v:'——',d:'Placeholder'},{k:'With exact coordinates',v:'——',d:'Placeholder'},{k:'Denied',v:'——',d:'Placeholder'},{k:'Under temporary grant',v:'——',d:'Placeholder'}],
      filters:['All','Approximate','Exact','History','Denied','With export','Temporary grant'],
      list:{t:'Access records',exp:true,cols:['Date','User','Role','Organization','Client','Driver','Route','Shipment','Location type','Precision','Action','Device','IP','Reason','Result','Export'],rows:[
        {c:['09:41','J. Rivas','Dispatcher','TR3SLOG','Distribuidora Caribe','R. Núñez','RT-4419','TR3-884120','Current','Exact','View','Desktop','Recorded','Active route','Allowed','No'],st:'ok',pill:'Allowed'},
        {c:['09:20','M. Solano','Support','TR3SLOG','Distribuidora Caribe','R. Núñez','RT-4419','TR3-884120','Approximate','Approximate','View','Desktop','Recorded','Ticket TCK-58120','Allowed','No'],st:'ok',pill:'Allowed'},
        {c:['09:12','C. Herrera','Compliance','TR3SLOG','—','M. Peña','RT-4415','—','History','Exact','View','Desktop','Recorded','Investigation LST-0212','Allowed','No'],st:'ok',pill:'Allowed'},
        {c:['08:55','M. Batista','Client admin','Distribuidora Caribe','Distribuidora Caribe','—','RT-4420','—','Current','—','View','Mobile','Recorded','—','Denied · out of scope','No'],st:'bad',pill:'Denied'},
        {c:['08:10','A. Duarte','Support','TR3SLOG','Retail Miami LLC','—','—','—','History','—','Export','Desktop','Recorded','—','Denied · no approval','No'],st:'bad',pill:'Denied'}]},
      note:'The access log is append-only: it cannot be edited or deleted, and exporting it is itself recorded.'
    },
    exportlog: {
      title:'GPS export log', sub:'Exports are approved, encrypted, time-limited and fully traced.',
      stats:[{k:'Exports this month',v:'——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Needs action'},{k:'Expired',v:'——',d:'Placeholder'},{k:'Downloads',v:'——',d:'Placeholder'}],
      filters:['All','Awaiting approval','Approved','Expired','Revoked','Denied'],
      list:{t:'Exports',exp:true,cols:['Export','User','Date range','Drivers','Routes','Precision','Format','Reason','Approval','Created','Records','File','Expires','Downloads','Status'],rows:[
        {c:['EXP-2210','C. Herrera','2026-07-20 → 07-26','1','1','Exact','CSV','Investigation LST-0212','Privacy admin','2026-07-27','——','Encrypted','2026-07-28','1'],st:'ok',pill:'Active'},
        {c:['EXP-2208','A. Peralta','2026-06-01 → 06-30','—','—','Aggregated','Excel','Monthly report','Privacy admin','2026-07-02','——','Encrypted','2026-07-09','2'],st:'neutral',pill:'Expired'},
        {c:['EXP-2204','J. Rivas','2026-07-01 → 07-27','12','8','Exact','CSV','Operational analysis','—','—','—','—','—','0'],st:'warn',pill:'Awaiting approval'},
        {c:['EXP-2199','M. Solano','2026-01-01 → 07-27','All','All','Exact','CSV','Customer request','—','—','—','—','—','0'],st:'bad',pill:'Denied · scope too broad'}]},
      panels:[{t:'Export requirements',items:[{k:'Approval',v:'Privacy administrator'},{k:'Encryption',v:'File and link encrypted'},{k:'Link',v:'Temporary and single-purpose'},{k:'Expiry',v:'Short by default'},{k:'Audit mark',v:'Embedded in the file'},{k:'Downloads',v:'Counted and logged'}]}],
      note:'An export without an approved reason is never generated, and an expired link stops working even if it was already shared.'
    },
    anomalies: {
      title:'Anomalous access alerts', sub:'Patterns that trigger review — never automatic accusations.',
      stats:[{k:'Open alerts',v:'——',d:'Needs action'},{k:'High risk',v:'——',d:'Placeholder'},{k:'Under investigation',v:'——',d:'Placeholder'},{k:'Closed this month',v:'——',d:'Placeholder'}],
      filters:['All','Bulk query','Outside hours','Multiple drivers','Repeated exports','Cross-organization','Restricted coordinates','Unknown device','Suspended account','After revocation'],
      list:{t:'Alerts',exp:true,cols:['Alert','Pattern','User','Role','Detected','Records involved','Risk','Recommended action','Case','Response','Status'],rows:[
        {c:['AN-4412','Bulk query','M. Solano','Support','09:20','—— locations','Medium','Verify reason with the agent','INV-0412','Contacted'],st:'warn',pill:'Investigating'},
        {c:['AN-4410','Access outside hours','J. Rivas','Dispatcher','02:14','—— locations','Medium','Confirm on-call shift','INV-0410','Pending'],st:'warn',pill:'Open'},
        {c:['AN-4407','Multiple drivers without a reason','A. Duarte','Support','2026-07-26','—— drivers','High','Suspend location access','INV-0407','Access suspended'],st:'bad',pill:'Contained'},
        {c:['AN-4403','Cross-organization attempt','M. Batista','Client admin','08:55','1 attempt','Low','No action · attempt blocked','—','Blocked'],st:'ok',pill:'Closed'},
        {c:['AN-4398','Access after revocation','L. Ortega','Driver','2026-07-25','1 attempt','Medium','Verify device and credentials','INV-0398','Device revoked'],st:'ok',pill:'Closed'}]},
      note:'An alert opens an investigation with a named reviewer; it never concludes on its own that a person acted improperly.'
    },
    sessions: {
      title:'Session monitoring', sub:'Active sessions with device, risk and immediate revocation.',
      stats:[{k:'Active sessions',v:'——',d:'Now'},{k:'Without MFA',v:'——',d:'Needs action'},{k:'High risk',v:'——',d:'Needs action'},{k:'Revoked today',v:'——',d:'Placeholder'}],
      filters:['All','Active','Expired','High risk','Without MFA','Unknown device'],
      list:{t:'Sessions',exp:true,cols:['User','Role','Device','Approximate location','Started','Last activity','MFA','Risk','Action'],rows:[
        {c:['J. Rivas','Dispatcher','macOS · Chrome','Miami, FL','07:02','09:41','Yes','Low'],act:'Revoke session',st:'ok',pill:'Active'},
        {c:['C. Herrera','Compliance','Windows · Edge','San Juan, PR','07:15','09:38','Yes','Low'],act:'Revoke session',st:'ok',pill:'Active'},
        {c:['M. Solano','Support','iOS · Safari','Miami, FL','08:40','09:20','No','Medium'],act:'Revoke session',st:'warn',pill:'MFA missing'},
        {c:['R. Núñez','Driver','Android · app','Route RT-4419','07:40','09:41','Yes','Low'],act:'Revoke session',st:'ok',pill:'Active'},
        {c:['unknown','—','Linux · script','—','02:14','02:16','No','High'],act:'Revoke session',st:'bad',pill:'Blocked'}]},
      note:'Revoking a session ends location access immediately; the user must sign in again with MFA.'
    },
    mfa: {
      title:'Multi-factor authentication', sub:'Required for every role that can reach exact coordinates, exports or keys.',
      stats:[{k:'Users requiring MFA',v:'——',d:'Placeholder'},{k:'Enrolled',v:'—— %',d:'Placeholder'},{k:'Pending',v:'——',d:'Needs action'},{k:'Resets this month',v:'——',d:'Placeholder'}],
      filters:['All','Required','Enrolled','Pending','Reset requested'],
      list:{t:'MFA coverage',exp:true,cols:['Role','MFA required','Reason','Method','Recovery codes','Enrolled','Last verification','Status'],rows:[
        {c:['Super administrator','Yes','Full access','Authenticator app','Issued','100 %','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Privacy administrator','Yes','Deletion and requests','Authenticator app','Issued','100 %','2026-07-27'],st:'ok',pill:'Compliant'},
        {c:['Security administrator','Yes','Keys and sessions','Authenticator app','Issued','100 %','2026-07-26'],st:'ok',pill:'Compliant'},
        {c:['Users with GPS export','Yes','Bulk data','Authenticator app','Issued','—— %','2026-07-26'],st:'warn',pill:'Partial'},
        {c:['Users with exact coordinates','Yes','Sensitive location','Authenticator app','Issued','—— %','2026-07-27'],st:'warn',pill:'Partial'},
        {c:['Users with key access','Yes','Key material','Authenticator app','Issued','100 %','2026-07-20'],st:'ok',pill:'Compliant'},
        {c:['Sensitive finance users','Yes','Financial data','Authenticator app','Issued','—— %','2026-07-25'],st:'warn',pill:'Partial'},
        {c:['Driver','No','Own data only','—','—','—','—'],st:'neutral',pill:'Not required'}]},
      panels:[{t:'Reset control',items:[{k:'Request',v:'By the user with identity verification'},{k:'Approval',v:'Security administrator'},{k:'Effect',v:'Sensitive access suspended until re-enrolled'},{k:'Recovery codes',v:'Single use'},{k:'Record',v:'Every reset is logged'}]}],
      note:'A user who has not enrolled in MFA cannot see exact coordinates or request an export, regardless of role.'
    },
    devices: {
      title:'Authorized devices', sub:'Positions are only accepted from registered devices.',
      stats:[{k:'Registered devices',v:'——',d:'Placeholder'},{k:'Awaiting verification',v:'——',d:'Placeholder'},{k:'Revoked',v:'——',d:'Placeholder'},{k:'Rejected positions',v:'——',d:'Last 24 h'}],
      filters:['All','Trusted','Awaiting verification','Revoked','Inactive'],
      list:{t:'Devices',exp:true,cols:['Device','User or driver','OS','App version','Registered','Last access','Trust level','Token','Status'],rows:[
        {c:['DEV-0412','R. Núñez','Android 15','4.2.1','2026-03-10','09:41','Trusted','Valid'],act:'Revoke',st:'ok',pill:'Active'},
        {c:['DEV-0408','A. Bello','Android 14','4.2.1','2026-03-12','09:38','Trusted','Valid'],act:'Revoke',st:'ok',pill:'Active'},
        {c:['DEV-0410','M. Peña','iOS 18','4.2.0','2026-04-02','2026-07-26','Trusted','Valid'],act:'Revoke',st:'ok',pill:'Active'},
        {c:['DEV-0420','—','Android 15','4.2.1','—','—','Unknown','—'],st:'bad',pill:'Rejected'},
        {c:['DEV-0399','L. Ortega','Android 13','4.1.8','2025-11-04','2026-07-25','Revoked','Invalid'],st:'bad',pill:'Revoked'}]},
      panels:[{t:'Verification flow',items:[{k:'Registration',v:'Driver signs in and registers the device'},{k:'Verification',v:'Approved by operations'},{k:'Token',v:'Bound to the device and user'},{k:'Loss',v:'Immediate revocation'},{k:'Unregistered device',v:'Positions rejected and logged'}]}],
      note:'Positions from an unregistered device are rejected; the driver must complete verification before tracking can start.'
    },
    retention: {
      title:'GPS retention policy', sub:'Retention is configured per organization and data type — never assumed.',
      filters:['All','By organization','By country','By service','With exceptions','Under review'],
      list:{t:'Policies',exp:true,cols:['Policy','Organization','Country','Route type','Service','Data type','Sensitivity','Retention period','Period starts','Expiry event','Deletion method','Exceptions','Approver','Effective from','Version','Status'],rows:[
        {c:['RP-0412','TR3SLOG','US','Delivery','Domestic parcel','Real-time position','Restricted','Limited','Session end','Session closed','Hard delete','Open claim','Privacy admin','2026-01-01','v2'],st:'ok',pill:'Active'},
        {c:['RP-0410','TR3SLOG','US','Delivery','All','Route history','Sensitive','Defined by policy','Route close','Period elapsed','Hard delete','Investigation','Privacy admin','2026-01-01','v2'],st:'ok',pill:'Active'},
        {c:['RP-0407','TR3SLOG','PR','Delivery','All','Closed delivery data','Confidential','Progressive reduction','Delivery','Period elapsed','Reduce precision','Claim','Privacy admin','2026-02-01','v1'],st:'ok',pill:'Active'},
        {c:['RP-0404','TR3SLOG','All','All','All','Claim data','Sensitive','While the case is open','Claim opened','Claim closed','Hard delete','Legal hold','Compliance','2026-01-01','v1'],st:'ok',pill:'Active'},
        {c:['RP-0399','TR3SLOG','All','All','All','Exports','Restricted','Short','Creation','Link expiry','Hard delete','—','Privacy admin','2026-01-01','v1'],st:'ok',pill:'Active'},
        {c:['RP-0395','Distribuidora Caribe','DO','Consolidated','Consolidated','Route history','Sensitive','Per contract','Route close','Period elapsed','Hard delete','Contract','Privacy admin','2026-08-01','v1'],st:'warn',pill:'Awaiting approval'}]},
      panels:[{t:'Recommended rules',items:[{k:'Real-time position',v:'Limited retention'},{k:'Operational history',v:'Period defined by policy'},{k:'Closed deliveries',v:'Progressive reduction'},{k:'Claim data',v:'Retained while the case is open'},{k:'Under investigation',v:'Deletion suspended'},{k:'Exports',v:'Fast expiry'},{k:'Aggregated data',v:'Kept without identifiers'}]},
        {t:'Governance',items:[{k:'Approval',v:'Legal and compliance per market'},{k:'Default',v:'The platform never assumes a period'},{k:'Version',v:'History kept per policy'},{k:'Effect',v:'Feeds the deletion queue'}]}],
      note:'Specific retention periods must be approved by legal and compliance for each market; the platform only enforces what is configured.'
    }
  };
})();
