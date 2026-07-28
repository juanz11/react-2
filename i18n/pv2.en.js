// Data separation, permissions & location masking (229–235) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.pv2 = {
    shell: { portal:'Privacy · access & masking', account:'TR3SLOG · Privacy & security', signout:'Sign out', searchPh:'Search organization, client, role, address or grant',
      demo:'Placeholder figures', section:{separation:'Data separation',masking:'Visibility & masking'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{privadm:'Privacy administrator',secadm:'Security administrator',compliance:'Compliance reviewer',orgowner:'Organization owner',ops:'Operations manager',disp:'Dispatcher',support:'Customer support',clientadm:'Client administrator',driver:'Driver',auditor:'Auditor',sysadmin:'System administrator'} },
    nav: { orgsep:'Organization separation', clientsep:'Client separation', matrix:'Location permission matrix', temp:'Temporary access', addresses:'Residential address protection', precision:'Location precision', masking:'Coordinate masking' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the organization, role or period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Changes are queued and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Location access follows least privilege. Request access from a privacy administrator.',
      required:'Please complete the required fields.', exported:'Export prepared with an expiring encrypted link.',
      auditT:'Access history', auditNote:'Location access history is immutable.',
      restricted:'Restricted to authorized roles' },
    orgsep: {
      title:'Organization data separation', sub:'Every location record carries its owner and scope; cross-organization queries are rejected.',
      stats:[{k:'Organizations',v:'——',d:'Placeholder'},{k:'Cross-org attempts (24 h)',v:'——',d:'All blocked'},{k:'Scoped internal users',v:'——',d:'Placeholder'},{k:'Support grants active',v:'——',d:'Temporary'}],
      filters:['All','TR3SLOG','Distribuidora Caribe','Retail Miami LLC','Importadora RD','Blocked attempts'],
      fields:{t:'Fields carried by every location record',exp:true,cols:['Field','Purpose','Required','Example','Sensitivity'],rows:[
        {c:['organization_id','Owning organization','Yes','ORG-0001','Restricted'],st:'ok',pill:'Enforced'},
        {c:['client_id','Client when applicable','Conditional','CLI-2041','Restricted'],st:'ok',pill:'Enforced'},
        {c:['route_id','Route in scope','Yes','RT-4419','Confidential'],st:'ok',pill:'Enforced'},
        {c:['driver_id','Driver in scope','Yes','DRV-0412','Sensitive'],st:'ok',pill:'Enforced'},
        {c:['shipment_id','Related shipment','Conditional','TR3-884120','Confidential'],st:'ok',pill:'Enforced'},
        {c:['data_owner','Responsible party','Yes','TR3SLOG operations','Internal'],st:'ok',pill:'Enforced'},
        {c:['classification','Data classification','Yes','Sensitive','Internal'],st:'ok',pill:'Enforced'}]},
      rules:{t:'Separation rules',cols:['Rule','Applies to','Effect'],rows:[
        {c:['An organization cannot query another organization’s routes','All users','Query rejected and logged'],st:'ok',pill:'Enforced'},
        {c:['A client administrator cannot see other accounts','Client administrator','Filtered by client_id'],st:'ok',pill:'Enforced'},
        {c:['Drivers see only their assigned routes','Driver','Filtered by driver_id'],st:'ok',pill:'Enforced'},
        {c:['Clients see only authorized shipments','Client user','Filtered by shipment_id'],st:'ok',pill:'Enforced'},
        {c:['Internal operators have a defined scope','Operations · dispatch','Scope by market and warehouse'],st:'ok',pill:'Enforced'},
        {c:['Support access is temporary and audited','Customer support','Time-boxed grant required'],st:'warn',pill:'Grant required'}]},
      note:'Separation is applied at query level, not in the interface: a blocked query returns no data and is written to the access log.'
    },
    clientsep: {
      title:'Client data separation', sub:'What a client can see about their shipment — and everything they cannot.',
      list:{t:'Client visibility · Distribuidora Caribe',exp:true,cols:['Item','Visible','Detail level','Access window','Condition'],rows:[
        {c:['Own shipment status','Yes','Full','Until delivery + —— days','Authorized user'],st:'ok',pill:'Visible'},
        {c:['Approximate location during delivery','Yes','Approximate','Out-for-delivery window only','Active shipment'],st:'ok',pill:'Visible'},
        {c:['Estimated arrival','Yes','ETA and progress','Active window','Active shipment'],st:'ok',pill:'Visible'},
        {c:['Proof of delivery','Yes','Signature and photo','After delivery','Own shipment'],st:'ok',pill:'Visible'},
        {c:['Other shipments on the vehicle','No','—','—','Never'],st:'bad',pill:'Hidden'},
        {c:['Other clients’ identity','No','—','—','Never'],st:'bad',pill:'Hidden'},
        {c:['Full fleet route','No','—','—','Never'],st:'bad',pill:'Hidden'},
        {c:['Unrelated addresses','No','—','—','Never'],st:'bad',pill:'Hidden'},
        {c:['Internal coordinates','No','—','—','Never'],st:'bad',pill:'Hidden'},
        {c:['Driver personal history','No','—','—','Never'],st:'bad',pill:'Hidden'},
        {c:['Driver shifts','No','—','—','Never'],st:'bad',pill:'Hidden'}]},
      panels:[{t:'Access window',items:[{k:'Before dispatch',v:'Status only, no location'},{k:'Out for delivery',v:'Approximate location and ETA'},{k:'After delivery',v:'Status and proof, no location'},{k:'After the retention window',v:'Status summary only'},{k:'Every view',v:'Recorded in the access log'}]}],
      note:'The client never receives coordinates: they see progress, an approximate area and an ETA while the shipment is out for delivery.'
    },
    matrix: {
      title:'Location permission matrix', sub:'Granular permissions per role — each one is granted separately.',
      filters:['All','View','Export','Authorize','Administer'],
      list:{t:'Permissions by role',exp:true,cols:['Permission','Privacy admin','Security admin','Org owner','Operations','Dispatcher','Support','Compliance','Client admin','Client user','Driver'],rows:[
        {c:['View current location','No','No','Scoped','Yes','Yes','Approximate','Scoped','No','No','Own'],st:'ok',pill:'Configured'},
        {c:['View approximate location','Yes','Yes','Scoped','Yes','Yes','Yes','Yes','Own shipment','Own shipment','Own'],st:'ok',pill:'Configured'},
        {c:['View active route','No','No','Scoped','Yes','Yes','No','Scoped','No','No','Own'],st:'ok',pill:'Configured'},
        {c:['View history','With reason','With reason','Scoped','Yes','Limited','No','Yes','No','No','Own'],st:'ok',pill:'Configured'},
        {c:['Export locations','With approval','With approval','No','With approval','No','No','With approval','No','No','No'],st:'warn',pill:'Approval required'},
        {c:['View full address','No','No','Scoped','Yes','Yes','Masked','Scoped','Own','Own','Assigned stop'],st:'ok',pill:'Configured'},
        {c:['View coordinates','No','No','No','Yes','Yes','No','With reason','No','No','No'],st:'warn',pill:'Restricted'},
        {c:['Authorize tracking','No','Yes','Yes','Yes','Yes','No','No','No','No','No'],st:'ok',pill:'Configured'},
        {c:['Pause or end tracking','Yes','Yes','Yes','Yes','Yes','No','No','No','No','Own'],st:'ok',pill:'Configured'},
        {c:['View audit log','Yes','Yes','Scoped','No','No','No','Yes','No','No','No'],st:'ok',pill:'Configured'},
        {c:['Manage retention','Yes','No','No','No','No','No','Proposes','No','No','No'],st:'ok',pill:'Configured'},
        {c:['Delete data','Yes','No','No','No','No','No','No','No','No','No'],st:'bad',pill:'Highly restricted'},
        {c:['Handle privacy requests','Yes','No','No','No','No','Intake','Yes','No','No','No'],st:'ok',pill:'Configured'}]},
      note:'MFA is required for every permission that exposes exact coordinates, exports or key material.'
    },
    temp: {
      title:'Temporary location access', sub:'Exceptional, case-bound access that expires automatically.',
      stats:[{k:'Active grants',v:'——',d:'Placeholder'},{k:'Expiring in 2 h',v:'——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Needs action'},{k:'Revoked this month',v:'——',d:'Placeholder'}],
      filters:['All','Active','Awaiting approval','Expired','Revoked','Denied'],
      list:{t:'Grants',exp:true,cols:['Grant','Requester','Role','Reason','Related case','Data requested','Scope','Start','Expires','Approver','Export allowed','Status'],rows:[
        {c:['TA-2210','M. Solano','Support','Delivery complaint','CP-2210','Approximate location · 1 shipment','TR3-884120','09:10','13:10','Privacy admin','No'],st:'ok',pill:'Active'},
        {c:['TA-2208','C. Herrera','Compliance','Loss investigation','LST-0212','Route history · 1 day','RT-4419','08:00','2026-07-28','Privacy admin','With approval'],st:'ok',pill:'Active'},
        {c:['TA-2204','J. Rivas','Operations','Route incident','INC-4412','Coordinates · 2 hours','RT-4415','2026-07-26','2026-07-26','Privacy admin','No'],st:'neutral',pill:'Expired'},
        {c:['TA-2199','A. Duarte','Support','Customer request','—','Full history · 30 days','All routes','—','—','Privacy admin','—'],st:'bad',pill:'Denied · scope too broad'}]},
      form:{t:'Request temporary access',fields:[{l:'Reason',ph:'Why the access is needed',span:2},{l:'Related case',ph:'Ticket, claim or investigation',span:1},{l:'Data requested',ph:'Approximate location, history, coordinates',span:1},{l:'Scope',ph:'Shipment, route or driver',span:1},{l:'Expires',ph:'YYYY-MM-DD HH:MM',span:1}],submit:'Submit request',ok:'Request submitted. Access starts only after approval and expires automatically.'},
      panels:[{t:'Guarantees',items:[{k:'Expiry',v:'Automatic, no renewal without a new request'},{k:'Scope',v:'Limited to the stated case'},{k:'Audit',v:'Every view under the grant is logged'},{k:'Export',v:'Blocked unless explicitly approved'},{k:'Warning',v:'Banner shown to the user while active'}]}],
      note:'A grant without a case reference or with an open-ended scope is denied; broad access is never granted “just in case”.'
    },
    addresses: {
      title:'Residential address protection', sub:'Addresses are classified, and residential ones are masked for anyone who does not need them.',
      filters:['All','Commercial','Warehouse','Hub','Office','Residential','Temporary point','Sensitive'],
      list:{t:'Address classification',exp:true,cols:['Type','Coordinates visible to','Displayed as','In listings','Exports','After delivery','Access logged'],rows:[
        {c:['Commercial','Operations · dispatch · driver','Full address','Visible','Allowed with approval','Retained','Yes'],st:'ok',pill:'Standard'},
        {c:['Warehouse','Operations · dispatch · driver','Full address','Visible','Allowed with approval','Retained','Yes'],st:'ok',pill:'Standard'},
        {c:['Hub','Operations · dispatch · driver','Full address','Visible','Allowed with approval','Retained','Yes'],st:'ok',pill:'Standard'},
        {c:['Office','Operations · dispatch · driver','Full address','Visible','Allowed with approval','Retained','Yes'],st:'ok',pill:'Standard'},
        {c:['Residential','Assigned driver · dispatcher on duty','Masked · approximate sector','Hidden','Blocked','Hidden per policy','Yes'],st:'bad',pill:'Protected'},
        {c:['Temporary point','Assigned driver','Masked','Hidden','Blocked','Deleted per policy','Yes'],st:'bad',pill:'Protected'},
        {c:['Sensitive location','Named users only','Masked','Hidden','Blocked','Hidden','Yes'],st:'bad',pill:'Highly protected'}]},
      panels:[{t:'Limited view example',items:[{k:'Shown',v:'Santo Domingo Este, approximate sector'},{k:'Not shown',v:'Full address and exact coordinates'},{k:'Who sees the full address',v:'Assigned driver during the delivery window'},{k:'After delivery',v:'Address hidden per policy'},{k:'Every access',v:'Recorded with user and reason'}]},
        {t:'Rules',items:[{k:'Listings',v:'Residential addresses never appear in general lists'},{k:'Exports',v:'Blocked for residential addresses'},{k:'Support',v:'Sees the masked version'},{k:'Client',v:'Sees only their own address'},{k:'Override',v:'Requires a temporary access grant'}]}],
      note:'A residential address is shown in full only to the assigned driver during the delivery window, and every access is recorded.'
    },
    precision: {
      title:'Location precision levels', sub:'Each role sees the minimum precision its work requires.',
      list:{t:'Precision by role and context',exp:true,cols:['Role or context','Precision level','What is shown','What is hidden','Condition'],rows:[
        {c:['Authorized dispatcher','Exact','Position on the route','—','Active route only'],st:'ok',pill:'Exact'},
        {c:['Operations manager','Exact','Position and history in scope','Other organizations','Scope by market'],st:'ok',pill:'Exact'},
        {c:['Client during delivery','Approximate','Area and ETA','Coordinates · other stops','Out-for-delivery window'],st:'info',pill:'Approximate'},
        {c:['Client outside the window','Hidden','Status only','Any location','Always'],st:'warn',pill:'No location'},
        {c:['General support','Zone','Service zone','Coordinates · address','Standard access'],st:'info',pill:'Zone'},
        {c:['Executive reports','Aggregated','Metrics by zone and period','Identifiers','Always'],st:'ok',pill:'Aggregated'},
        {c:['Unauthorized users','Hidden','Nothing','Everything','Always'],st:'bad',pill:'Hidden'}]},
      toggles:{t:'Precision rules',items:[
        {k:'Reduce precision automatically outside the delivery window',on:true},{k:'Show exact coordinates only to authorized roles',on:true},
        {k:'Aggregate location data in reports',on:true},{k:'Allow precision escalation with a temporary grant',on:true},
        {k:'Record every precision escalation',on:true}]},
      note:'Precision escalation is possible only through an approved temporary grant, and it expires with the grant.'
    },
    masking: {
      title:'Coordinate masking', sub:'What an unauthorized user can never see, and what is shown instead.',
      list:{t:'Masking rules',exp:true,cols:['Data','Unauthorized user','Authorized user','Shown instead','Export'],rows:[
        {c:['Full latitude','Hidden','Visible','Approximate map','Blocked'],st:'bad',pill:'Masked'},
        {c:['Full longitude','Hidden','Visible','Approximate map','Blocked'],st:'bad',pill:'Masked'},
        {c:['Detailed history','Hidden','With reason','Session summary','With approval'],st:'bad',pill:'Masked'},
        {c:['Home coordinates','Hidden','Assigned driver only','Approximate sector','Blocked'],st:'bad',pill:'Masked'},
        {c:['Driver position off route','Hidden','Not collected','Nothing','Blocked'],st:'bad',pill:'Not collected'},
        {c:['GPS point export','Hidden','With approval','Aggregated report','Approval and expiry'],st:'warn',pill:'Controlled'}]},
      panels:[{t:'Shown instead',items:[{k:'Approximate map',v:'Service area, no exact pin'},{k:'Service zone',v:'Zone name and code'},{k:'Progress',v:'Percentage of the route completed'},{k:'ETA',v:'Estimated arrival window'},{k:'Distance remaining',v:'Approximate distance'},{k:'Operational status',v:'In transit · out for delivery · delivered'}]}],
      note:'Positions outside an authorized route are never collected, so there is nothing to mask: the data does not exist.'
    }
  };
})();
