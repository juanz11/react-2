// Partners, carriers & settlements (96–102) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.par = {
    shell: { portal:'Partners & carriers', account:'TR3SLOG · Network administration', signout:'Sign out', searchPh:'Search carrier, partner, tender or settlement',
      demo:'Placeholder figures', section:{network:'Partner network',ops:'Assignment & settlement'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',exec:'Executive',finance:'Finance manager',ops:'Operations manager',support:'Support agent',compliance:'Compliance reviewer',partner:'Partner'} },
    nav: { pdash:'Partner portal', dir:'Carrier directory', onboard:'Partner onboarding', capacity:'Capacity management', tender:'Assignment & tendering', perf:'Partner performance', settle:'Payments & settlements' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'Network and settlement data is limited to authorized roles. Request access from an organization administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    pdash: {
      title:'Partner portal · Última Milla PR', sub:'What the partner sees: assigned work, documents and payments for their own operation only.',
      stats:[{k:'Assigned shipments',v:'——',d:'Today'},{k:'Active routes',v:'——',d:'Today'},{k:'Pending pickups',v:'——',d:'Today'},{k:'Completed deliveries',v:'——',d:'Yesterday'},{k:'Open incidents',v:'——',d:'Needs action'},{k:'Payments due',v:'$ ——',d:'Placeholder'}],
      work:{t:'Assigned work',cols:['Reference','Type','Market','Stops','Window','Status'],rows:[
        {c:['RT-4412','Delivery route','San Juan, PR','18','08:00 – 14:00'],st:'info',pill:'In progress'},
        {c:['RT-4415','Delivery route','Bayamón, PR','12','09:00 – 15:00'],st:'ok',pill:'Assigned'},
        {c:['PU-2208','Pickup','San Juan, PR','3','10:00 – 12:00'],st:'warn',pill:'Pending confirmation'},
        {c:['RT-4408','Delivery route','San Juan, PR','21','—'],st:'ok',pill:'Completed'}]},
      docs:{t:'Required documents',cols:['Document','Expires','Owner','Status'],rows:[
        {c:['Commercial insurance','2026-11-30','Partner'],st:'ok',pill:'Valid'},
        {c:['Operating licence','2026-09-15','Partner'],st:'warn',pill:'Expiring'},
        {c:['Vehicle registration · 3 units','2027-01-20','Partner'],st:'ok',pill:'Valid'},
        {c:['Driver certifications','—','Partner'],st:'bad',pill:'1 missing'}]},
      panels:[{t:'Performance summary',items:[{k:'On-time delivery',v:'—— %'},{k:'On-time pickup',v:'—— %'},{k:'Failed deliveries',v:'——'},{k:'Documentation compliance',v:'—— %'},{k:'Open incidents',v:'——'}]}],
      note:'Partners only access their own assignments, documents and settlements; customer contact data is limited to what a delivery requires.'
    },
    dir: {
      title:'Partner & carrier directory', sub:'Network by service area, transport mode, capacity and compliance status.',
      filters:['All','Active','Suspended','Air','Ocean','Ground','Last mile'],
      list:{t:'Carriers & partners',exp:true,cols:['Carrier','Type','Service areas','Modes','Capacity','Certifications','Insurance','Compliance','Contract','Status'],rows:[
        {c:['Caribe Freight Lines','Carrier','US · PR · DO','Ocean · Ground','—— TEU / week','Valid','Valid','Approved','PT-3007'],st:'ok',pill:'Active'},
        {c:['Última Milla PR','Partner','PR','Last mile','—— stops / day','Valid','Valid','Approved','PT-3012'],st:'ok',pill:'Active'},
        {c:['Antillas Air Cargo','Carrier','US · PR · DO','Air','—— kg / day','Valid','Valid','Review due','PT-3004'],st:'warn',pill:'Review due'},
        {c:['Rutas del Este','Partner','DO','Ground · Last mile','—— stops / day','Missing','Valid','Additional info required','—'],st:'warn',pill:'Onboarding'},
        {c:['TransSur Express','Carrier','DO','Ground','—— pallets / day','Expired','Expired','Rejected','—'],st:'bad',pill:'Suspended'}]},
      panels:[{t:'Contact information',items:[{k:'Caribe Freight Lines',v:'Operations · recorded'},{k:'Última Milla PR',v:'Operations · recorded'},{k:'Antillas Air Cargo',v:'Operations · recorded'},{k:'Escalation contact',v:'Per contract'}]}],
      note:'A suspended carrier cannot receive tenders or assignments until compliance approves reinstatement.'
    },
    onboard: {
      title:'Partner onboarding · Rutas del Este', sub:'Registration, compliance review and activation, with document evidence at every step.',
      steps:{t:'Onboarding flow',items:['Registration','Documents received','Compliance review','Contract review','Activated'],action:'Advance stage',ok:'Stage advanced and recorded in the audit log.'},
      form:{t:'Company registration',fields:[{l:'Legal name',ph:'Company legal name',span:1},{l:'Tax ID',ph:'Registration number',span:1},{l:'Ownership details',ph:'Legal representative and shareholders',span:2},{l:'Operating markets',ph:'Dominican Republic',span:1},{l:'Transport modes',ph:'Ground, last mile…',span:1},{l:'Banking information',ph:'Account for settlements · verified separately',span:2}],submit:'Save registration',ok:'Registration saved. Compliance review is required before activation.'},
      docs:{t:'Documents & fleet',exp:true,cols:['Item','Type','Reference','Expires','Reviewer','Status'],rows:[
        {c:['Certificate of incorporation','Document','—','—','Compliance'],st:'ok',pill:'Received'},
        {c:['Commercial insurance','Document','—','2027-02-28','Compliance'],st:'ok',pill:'Received'},
        {c:['Operating licence','Document','—','—','Compliance'],st:'bad',pill:'Missing'},
        {c:['Van · 2 units','Vehicle','Registered','2027-05-10','Operations'],st:'ok',pill:'Verified'},
        {c:['Truck · 1 unit','Vehicle','Registered','2026-12-01','Operations'],st:'warn',pill:'Pending inspection'},
        {c:['Drivers · 4','Driver','Registered','—','Compliance'],st:'warn',pill:'2 certifications pending'}]},
      panels:[{t:'Activation status',items:[{k:'Compliance approval',v:'Pending'},{k:'Contract',v:'Draft PT-3018'},{k:'Banking verification',v:'Pending'},{k:'Activation',v:'Blocked until approvals complete'},{k:'Assigned reviewer',v:'C. Herrera'}]}],
      note:'A partner cannot be activated while any required document is missing or any approval is pending.'
    },
    capacity: {
      title:'Partner capacity management', sub:'Declared capacity, reservations and blackout dates per partner.',
      stats:[{k:'Available vehicles',v:'——',d:'Network · today'},{k:'Available drivers',v:'——',d:'Network · today'},{k:'Daily stop capacity',v:'——',d:'Placeholder'},{k:'Reserved capacity',v:'—— %',d:'Placeholder'}],
      filters:['All','Today','This week','Next week','Blackout dates'],
      list:{t:'Declared capacity',exp:true,cols:['Partner','Service areas','Vehicles','Drivers','Stops / day','Weight / day','Volume / day','Reserved','Status'],rows:[
        {c:['Última Milla PR','San Juan · Bayamón','3','4','——','—— lbs','—— ft³','—— %'],st:'ok',pill:'Available'},
        {c:['Caribe Freight Lines','US → PR · DO','—','—','—','—— lbs','—— TEU','—— %'],st:'warn',pill:'Near capacity'},
        {c:['Antillas Air Cargo','US → PR · DO','—','—','—','—— kg','—','—— %'],st:'ok',pill:'Available'},
        {c:['Rutas del Este','Santiago','2','4','——','—— lbs','—— ft³','—'],st:'neutral',pill:'Not activated'}]},
      reservations:{t:'Reservations & blackout dates',cols:['Partner','Type','Period','Reason or reference','Status'],rows:[
        {c:['Última Milla PR','Reservation','2026-07-28 → 07-31','Peak volume · Distribuidora Caribe'],st:'ok',pill:'Confirmed'},
        {c:['Caribe Freight Lines','Reservation','2026-08-03 → 08-07','Consolidation CN-0421'],st:'info',pill:'Requested'},
        {c:['Última Milla PR','Blackout','2026-08-15','Local holiday'],st:'warn',pill:'No service'},
        {c:['Antillas Air Cargo','Blackout','2026-08-20 → 08-21','Fleet maintenance'],st:'warn',pill:'No service'}]},
      note:'Capacity figures are declared by each partner and verified by operations; reservations reduce available capacity immediately.'
    },
    tender: {
      title:'Carrier assignment & tendering', sub:'Eligible carriers with capacity, rate and transit time, and an explicit tender decision.',
      stats:[{k:'Open tenders',v:'——',d:'Placeholder'},{k:'Awaiting response',v:'——',d:'Placeholder'},{k:'Accepted (today)',v:'——',d:'Placeholder'},{k:'Expiring in 2 h',v:'——',d:'Needs action'}],
      filters:['All','Routes','Consolidations','International','Awaiting response','Rejected'],
      eligible:{t:'Tender · route RT-4419 · San Juan',exp:true,cols:['Carrier','Capacity','Rate','Estimated transit','Performance','Assignment deadline','Role','Status'],rows:[
        {c:['Última Milla PR','Available','$ ——','Same day','—— % on time','2026-07-27 18:00','Primary'],st:'ok',pill:'Tender sent'},
        {c:['Rutas del Este','Not activated','—','—','—','—','—'],st:'neutral',pill:'Not eligible'},
        {c:['Caribe Freight Lines','Near capacity','$ ——','Next day','—— % on time','2026-07-27 18:00','Backup'],st:'info',pill:'Standby'},
        {c:['TransSur Express','—','—','—','—','—','—'],st:'bad',pill:'Suspended'}]},
      panels:[{t:'Why this recommendation',items:[{k:'Capacity',v:'Only carrier with confirmed same-day capacity'},{k:'Rate',v:'Within the agreed rate for the zone'},{k:'Transit time',v:'Meets the customer SLA'},{k:'Performance',v:'On-time rate above target'},{k:'Compliance',v:'Documents valid'}]},
        {t:'Decision',items:[{k:'Recommended carrier',v:'Última Milla PR'},{k:'Backup carrier',v:'Caribe Freight Lines'},{k:'Deadline',v:'2026-07-27 18:00'},{k:'Manual override',v:'Allowed with reason'},{k:'Decision by',v:'Dispatcher'}]}],
      steps:{t:'Tender flow',items:['Prepared','Sent','Accepted','Assigned','Confirmed'],action:'Advance tender',ok:'Tender advanced and recorded in the audit log.'},
      hist:{t:'Assignment history',cols:['Date','Reference','Carrier','Decision','Decided by'],rows:[
        {c:['2026-07-26 17:40','RT-4415','Última Milla PR','Accepted','Carrier']},
        {c:['2026-07-26 09:12','CN-0421','Caribe Freight Lines','Accepted','Carrier']},
        {c:['2026-07-25 16:05','RT-4408','Rutas del Este','Rejected · no capacity','Carrier']}]},
      note:'Assignments always show why a carrier was recommended; a dispatcher can override the recommendation with a recorded reason.'
    },
    perf: {
      title:'Partner performance', sub:'Each component is shown separately — no single composite score without its parts.',
      filters:['Last 30 days','Quarter','Year','By market'],
      list:{t:'Performance by partner',exp:true,cols:['Partner','On-time pickup','On-time delivery','Failed deliveries','Claims','Damaged','Response time','Documentation','Complaints','Cost vs. agreed','Trend'],rows:[
        {c:['Última Milla PR','—— %','—— %','——','1','——','—— h','—— %','——','+—— %'],st:'ok',pill:'Improving'},
        {c:['Caribe Freight Lines','—— %','—— %','——','2','——','—— h','—— %','——','+—— %'],st:'warn',pill:'Watch'},
        {c:['Antillas Air Cargo','—— %','—— %','——','0','——','—— h','—— %','——','—— %'],st:'ok',pill:'Stable'},
        {c:['TransSur Express','—— %','—— %','——','3','——','—— h','—— %','——','+—— %'],st:'bad',pill:'Declining'}]},
      panels:[{t:'How performance is measured',items:[{k:'On-time pickup',v:'Pickups within the agreed window'},{k:'On-time delivery',v:'Deliveries within the SLA transit time'},{k:'Failed deliveries',v:'Attempts without delivery, cause recorded'},{k:'Documentation',v:'Proof of delivery complete and legible'},{k:'Cost performance',v:'Invoiced versus agreed rate'}]},
        {t:'Review actions',items:[{k:'Below target 2 periods',v:'Performance review meeting'},{k:'Below target 3 periods',v:'Corrective action plan'},{k:'Serious incident',v:'Immediate compliance review'},{k:'Suspension',v:'Executive approval required'}]}],
      note:'Performance data feeds tendering but never suspends a partner automatically: suspension requires human review.'
    },
    settle: {
      title:'Partner payments & settlements', sub:'Completed services, adjustments and disputes per settlement period.',
      stats:[{k:'Current period',v:'2026-07-16 → 07-31',d:'Open'},{k:'Amount due',v:'$ ——',d:'Placeholder'},{k:'Adjustments',v:'$ ——',d:'Placeholder'},{k:'Open disputes',v:'——',d:'Needs review'}],
      filters:['Current period','Previous period','Awaiting approval','Disputed','Paid'],
      list:{t:'Settlements',exp:true,cols:['Settlement','Partner','Period','Services','Gross amount','Adjustments','Deductions','Net payable','Approval','Status'],rows:[
        {c:['ST-5120','Última Milla PR','2026-07-16 → 07-31','—— stops','$ ——','$ ——','$ ——','$ ——','Pending'],st:'warn',pill:'In preparation'},
        {c:['ST-5114','Caribe Freight Lines','2026-07-01 → 07-15','—— shipments','$ ——','$ ——','$ ——','$ ——','Approved'],st:'ok',pill:'Paid'},
        {c:['ST-5111','Antillas Air Cargo','2026-07-01 → 07-15','—— shipments','$ ——','$ ——','$ ——','$ ——','Approved'],st:'ok',pill:'Paid'},
        {c:['ST-5108','Última Milla PR','2026-07-01 → 07-15','—— stops','$ ——','$ ——','$ ——','$ ——','On hold'],st:'bad',pill:'Disputed'}]},
      panels:[{t:'Adjustments & deductions',items:[{k:'Failed delivery · no evidence',v:'Deduction per contract'},{k:'Damage claim ST-5108',v:'Withheld pending claim decision'},{k:'Fuel adjustment',v:'Per agreed index'},{k:'Volume bonus',v:'Applied on approval'}]},
        {t:'Dispute ST-5108',items:[{k:'Raised by',v:'Última Milla PR'},{k:'Amount in dispute',v:'$ ——'},{k:'Reason',v:'Deduction contested'},{k:'Reviewer',v:'A. Peralta'},{k:'Status',v:'Under review'}]}],
      steps:{t:'Settlement flow',items:['Services collected','Adjustments applied','Partner review','Finance approval','Paid'],action:'Advance settlement',ok:'Settlement advanced and recorded in the audit log.'},
      note:'Settlements are only paid after finance approval; supporting documents are attached to every adjustment.'
    }
  };
})();
