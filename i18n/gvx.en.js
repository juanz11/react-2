// Expansion, executive & governance (117–130) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.gvx = {
    shell: { portal:'Expansion & governance', account:'TR3SLOG · Executive administration', signout:'Sign out', searchPh:'Search market, KPI, risk, policy or release',
      demo:'Placeholder figures', section:{expansion:'Expansion & markets',governance:'Executive & governance'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',exec:'Executive',finance:'Finance manager',ops:'Operations manager',support:'Support agent',compliance:'Compliance reviewer',partner:'Partner'} },
    nav: { expdash:'Expansion dashboard', ve:'Venezuela readiness', checklist:'Launch checklist', activation:'Market activation', exec:'Executive dashboard', execrep:'Executive reports', kpi:'Strategic KPIs', risk:'Risk register', bcp:'Business continuity', vendors:'Vendor dependencies', policies:'Policy management', ack:'Policy acknowledgments', training:'Training & certification', release:'Release management' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'Executive governance is limited to authorized roles. Request access from a super administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    expdash: {
      title:'Market expansion dashboard', sub:'Readiness by proposed market across legal, financial, operational and technology reviews.',
      stats:[{k:'Markets in study',v:'——',d:'Placeholder'},{k:'In planning',v:'——',d:'Placeholder'},{k:'Pilot',v:'——',d:'Placeholder'},{k:'Open launch risks',v:'——',d:'Needs review'}],
      filters:['All','Research','Planning','Pilot','Approved'],
      list:{t:'Proposed markets',exp:true,cols:['Market','Status','Legal','Financial','Operational','Partners','Technology','Integrations','Launch risks','Target window'],rows:[
        {c:['Venezuela','Future expansion','In review','In review','Not started','Not started','Not started','3 pending','—'],st:'warn',pill:'Future expansion'},
        {c:['Colombia','Research','Not started','In review','Not started','Not started','Not started','—','—'],st:'neutral',pill:'Research'},
        {c:['Panama','Research','Not started','Not started','Not started','Not started','Not started','—','—'],st:'neutral',pill:'Research'},
        {c:['Dominican Republic · east','Planning','Approved','Approved','In review','In review','Ready','—','2026 Q4'],st:'info',pill:'Planning'}]},
      panels:[{t:'Required integrations',items:[{k:'Local payment provider',v:'Not contracted'},{k:'Customs documentation',v:'Requirements under review'},{k:'Local carrier',v:'Not contracted'},{k:'Tax configuration',v:'Pending'}]},
        {t:'Launch risks',items:[{k:'Regulatory',v:'Under legal review'},{k:'Banking access',v:'Under financial review'},{k:'Carrier availability',v:'Not assessed'},{k:'Currency handling',v:'Under financial review'}]}],
      note:'A market only leaves research once legal and financial reviews are recorded; no market is activated from this dashboard.'
    },
    ve: {
      title:'Venezuela expansion readiness', sub:'Market status: Future Expansion. Activation requires executive approval and cannot be granted here.',
      stats:[{k:'Market status',v:'Future expansion',d:'Not active'},{k:'Reviews complete',v:'—— of 8',d:'Placeholder'},{k:'Open dependencies',v:'——',d:'Placeholder'},{k:'Activation',v:'Blocked',d:'Executive approval'}],
      list:{t:'Readiness reviews',exp:true,cols:['Area','Reviewer','Requirement','Evidence','Updated','Status'],rows:[
        {c:['Regulatory','Legal','Operating requirements confirmed','—','2026-07-10'],st:'warn',pill:'In review'},
        {c:['Customs','Compliance','Import documentation defined','—','2026-07-10'],st:'warn',pill:'In review'},
        {c:['Banking & payments','Finance','Payment and settlement path','—','2026-07-05'],st:'bad',pill:'Not started'},
        {c:['Carrier availability','Operations','At least two local carriers','—','—'],st:'bad',pill:'Not started'},
        {c:['Service areas','Operations','Initial coverage zones defined','—','—'],st:'bad',pill:'Not started'},
        {c:['Pricing research','Finance','Rate structure and currency handling','—','—'],st:'bad',pill:'Not started'},
        {c:['Risk assessment','Compliance','Documented risk assessment','—','—'],st:'bad',pill:'Not started'},
        {c:['Required documents','Compliance','Document checklist per shipment','—','—'],st:'bad',pill:'Not started'}]},
      panels:[{t:'Launch dependencies',items:[{k:'Legal entity',v:'Not established'},{k:'Local partners',v:'Not contracted'},{k:'Payment provider',v:'Not contracted'},{k:'Translations',v:'ES complete · EN · ZH pending'},{k:'Customer support coverage',v:'Not planned'}]},
        {t:'Approval status',items:[{k:'Executive approval',v:'Not granted'},{k:'Requested by',v:'—'},{k:'Decision date',v:'—'},{k:'Platform display',v:'Future expansion only'},{k:'Activation control',v:'Disabled'}]}],
      note:'Venezuela is shown to customers only as future expansion: it accepts no shipments, quotes or pickups until executive approval activates the market.'
    },
    checklist: {
      title:'Market launch checklist', sub:'Every item must be complete and evidenced before launch approval.',
      filters:['All','Legal','Finance','Operations','Technology','Pending'],
      list:{t:'Checklist · Dominican Republic · east',exp:true,cols:['Item','Area','Owner','Evidence','Due date','Status'],rows:[
        {c:['Legal entity','Legal','Legal','On file','2026-08-30'],st:'ok',pill:'Complete'},
        {c:['Licences','Legal','Legal','Pending','2026-09-15'],st:'warn',pill:'In progress'},
        {c:['Insurance','Legal','Finance','On file','2026-08-30'],st:'ok',pill:'Complete'},
        {c:['Banking','Finance','Finance','On file','2026-09-01'],st:'ok',pill:'Complete'},
        {c:['Payments','Finance','Finance','Pending','2026-09-20'],st:'warn',pill:'In progress'},
        {c:['Tax configuration','Finance','Finance','Pending','2026-09-20'],st:'warn',pill:'In progress'},
        {c:['Local partners','Operations','Operations','1 of 2 contracted','2026-09-30'],st:'warn',pill:'In progress'},
        {c:['Carrier contracts','Operations','Operations','Pending','2026-09-30'],st:'bad',pill:'Not started'},
        {c:['Pricing','Finance','Finance','Draft','2026-10-05'],st:'warn',pill:'In progress'},
        {c:['Customer support','Support','Support','Staffing plan','2026-10-10'],st:'warn',pill:'In progress'},
        {c:['Translations','Content','Content','EN · ES · ZH complete','2026-09-15'],st:'ok',pill:'Complete'},
        {c:['Training','Operations','Operations','Pending','2026-10-15'],st:'bad',pill:'Not started'},
        {c:['Security review','Technology','Security','Pending','2026-10-20'],st:'bad',pill:'Not started'},
        {c:['Launch approval','Executive','Executive','—','2026-10-31'],st:'neutral',pill:'Blocked'}]},
      steps:{t:'Launch approval flow',items:['Checklist complete','Operational readiness confirmed','Security review passed','Executive approval','Launched'],action:'Advance readiness',ok:'Readiness advanced and recorded in the audit log.'},
      note:'Launch approval stays blocked while any checklist item is incomplete or without evidence.'
    },
    activation: {
      title:'Market activation controls', sub:'Status, services and approval per market, with a rollback option after launch.',
      filters:['All','Active','Pilot','Approved','Suspended','Research'],
      list:{t:'Markets',exp:true,cols:['Market','Status','Services','Currencies','Coverage zones','Payment methods','Legal notices','Launch date','Activation approval','Rollback'],rows:[
        {c:['United States','Active','4','USD','—— zones','Card · ACH','Terms v4','2024-05-02','Executive','Available'],st:'ok',pill:'Active'},
        {c:['Puerto Rico','Active','3','USD','—— zones','Card · ACH','Terms v4','2025-02-01','Executive','Available'],st:'ok',pill:'Active'},
        {c:['Dominican Republic','Active','2','USD · DOP','—— zones','Card · transfer','Terms v3','2026-03-15','Executive','Available'],st:'ok',pill:'Active'},
        {c:['Dominican Republic · east','Pilot','2','USD · DOP','—— zones','Card','Terms v3','—','Pending','—'],st:'info',pill:'Pilot'},
        {c:['Venezuela','Future expansion','—','—','—','—','—','—','Not granted','—'],st:'warn',pill:'Future expansion'}]},
      toggles:{t:'Activation controls',items:[
        {k:'Allow quoting in this market',on:false},{k:'Allow pickups',on:false},{k:'Allow customer registration',on:false},
        {k:'Show market on the public site',on:true},{k:'Require executive approval to activate',on:true}]},
      panels:[{t:'Operational contacts',items:[{k:'United States',v:'Operations · Miami'},{k:'Puerto Rico',v:'Operations · San Juan'},{k:'Dominican Republic',v:'Operations · Santo Domingo'},{k:'Venezuela',v:'Not assigned'}]},
        {t:'Rollback',items:[{k:'Rollback window',v:'30 days after launch'},{k:'Effect',v:'Market returns to pilot · no new shipments'},{k:'Approval',v:'Executive'},{k:'Customer notice',v:'Required'}]}],
      note:'Venezuela cannot be switched to active from this screen: the control stays disabled until an executive approval record exists.'
    },
    exec: {
      title:'Executive dashboard', sub:'Consolidated business, service and expansion view for the leadership team.',
      stats:[{k:'Revenue (month)',v:'$ ——',d:'Placeholder'},{k:'Shipment volume',v:'——',d:'Placeholder'},{k:'Gross margin',v:'—— %',d:'Placeholder'},{k:'On-time performance',v:'—— %',d:'Placeholder'},{k:'Customer growth',v:'—— %',d:'Placeholder'},{k:'Enterprise accounts',v:'——',d:'Placeholder'}],
      filters:['Month','Quarter','Year','By market'],
      markets:{t:'Market performance',exp:true,cols:['Market','Revenue','Volume','On time','Claims','Margin','Trend'],rows:[
        {c:['United States','$ ——','——','—— %','——','—— %'],st:'ok',pill:'Growing'},
        {c:['Puerto Rico','$ ——','——','—— %','——','—— %'],st:'warn',pill:'Watch'},
        {c:['Dominican Republic','$ ——','——','—— %','——','—— %'],st:'ok',pill:'Growing'},
        {c:['Venezuela','—','—','—','—','—'],st:'warn',pill:'Future expansion'}]},
      panels:[{t:'Operational risk',items:[{k:'High risks open',v:'——'},{k:'SLA breaches (month)',v:'——'},{k:'Partner performance below target',v:'——'},{k:'Compliance incidents',v:'——'},{k:'Open claims value',v:'$ ——'}]},
        {t:'Expansion progress',items:[{k:'Dominican Republic · east',v:'Pilot'},{k:'Venezuela',v:'Future expansion'},{k:'Colombia',v:'Research'},{k:'Panama',v:'Research'},{k:'Next executive review',v:'2026-08-15'}]}],
      note:'Figures are placeholders pending the accounting integration; margin is calculated only over settled periods.'
    },
    execrep: {
      title:'Executive reports', sub:'Board-level reports, exportable by roles with export permission.',
      filters:['Month','Quarter','Year','Custom range'],
      cards:{t:'Available reports',items:[
        {t:'Financial performance',s:'Revenue, margin and collections'},{t:'Operational performance',s:'Volume, on-time and capacity'},
        {t:'Customer performance',s:'Growth, retention and satisfaction'},{t:'Market comparison',s:'Active markets side by side'},
        {t:'Enterprise accounts',s:'Contracts, volume and health'},{t:'Partner network',s:'Capacity, performance and settlements'},
        {t:'Claims & risk',s:'Claims, risk register and incidents'},{t:'Service quality',s:'Quality indicators and complaints'},
        {t:'Forecasts',s:'Demand estimates with confidence ranges'},{t:'Expansion readiness',s:'Checklists and launch risks'}]},
      note:'Every export is audited with the requesting user, report and period; forecast reports are labelled as estimates.'
    },
    kpi: {
      title:'Strategic KPI management', sub:'Definitions, sources and thresholds — changes require authorization.',
      filters:['All','Financial','Operational','Customer','Partner'],
      list:{t:'KPIs',exp:true,cols:['KPI','Definition','Calculation','Data source','Target','Current','Owner','Frequency','Alert threshold','Status'],rows:[
        {c:['Revenue per shipment','Billed revenue divided by delivered shipments','Revenue ÷ shipments','Finance','$ ——','$ ——','Finance manager','Monthly','Below $ ——'],st:'ok',pill:'On target'},
        {c:['On-time delivery','Deliveries within the SLA transit time','On time ÷ delivered','Operations','—— %','—— %','Operations manager','Weekly','Below —— %'],st:'warn',pill:'Below target'},
        {c:['Claim rate','Claims per delivered shipment','Claims ÷ delivered','Support','—— %','—— %','Support lead','Monthly','Above —— %'],st:'ok',pill:'On target'},
        {c:['Customer retention','Accounts active in both periods','Retained ÷ base','Commercial','—— %','—— %','Commercial','Quarterly','Below —— %'],st:'ok',pill:'On target'},
        {c:['Partner on-time','Partner deliveries within window','On time ÷ delivered','Operations','—— %','—— %','Operations manager','Monthly','Below —— %'],st:'warn',pill:'Below target'}]},
      panels:[{t:'Change control',items:[{k:'Definition change',v:'Executive approval required'},{k:'Target change',v:'Executive approval required'},{k:'Data source change',v:'Super administrator'},{k:'Threshold change',v:'KPI owner · logged'},{k:'History',v:'Kept per version'}]},
        {t:'Historical performance',items:[{k:'2026 Q2',v:'—— % on target'},{k:'2026 Q1',v:'—— % on target'},{k:'2025 Q4',v:'—— % on target'},{k:'Trend',v:'Reviewed quarterly'}]}],
      note:'KPI definitions cannot be edited without authorization; every change keeps the previous definition on record.'
    },
    risk: {
      title:'Risk register', sub:'Risks by category and market with mitigation, owner and residual level.',
      stats:[{k:'Open risks',v:'——',d:'Placeholder'},{k:'High level',v:'——',d:'Needs action'},{k:'Overdue mitigation',v:'——',d:'Needs action'},{k:'Reviewed this quarter',v:'——',d:'Placeholder'}],
      filters:['All','Operational','Financial','Compliance','Technology','Expansion','High level'],
      list:{t:'Risks',exp:true,cols:['Risk','Category','Market','Probability','Impact','Level','Mitigation','Owner','Due date','Residual','Status'],rows:[
        {c:['Afternoon capacity shortage','Operational','Puerto Rico','Medium','High','High','Partner reservations','J. Rivas','2026-08-15','Medium'],st:'bad',pill:'Open'},
        {c:['Single payment provider','Technology','All','Low','High','Medium','Add a second provider','A. Peralta','2026-09-30','Low'],st:'warn',pill:'In progress'},
        {c:['Customs documentation delays','Compliance','US → DO','Medium','Medium','Medium','Pre-validation checklist','C. Herrera','2026-08-31','Low'],st:'warn',pill:'In progress'},
        {c:['Venezuela regulatory uncertainty','Expansion','Venezuela','High','High','High','Keep as future expansion','Executive','—','High'],st:'bad',pill:'Accepted · monitored'},
        {c:['Currency handling · DOP','Financial','Dominican Republic','Medium','Medium','Medium','Rate policy and review','A. Peralta','2026-09-15','Low'],st:'warn',pill:'In progress'}]},
      form:{t:'New risk',fields:[{l:'Risk title',ph:'Short, specific description',span:2},{l:'Category',ph:'Operational, financial, compliance…',span:1},{l:'Market',ph:'Affected market',span:1},{l:'Probability',ph:'Low, medium, high',span:1},{l:'Impact',ph:'Low, medium, high',span:1},{l:'Mitigation',ph:'What reduces probability or impact',span:2}],submit:'Register risk',ok:'Risk registered and assigned to its owner.'},
      note:'Risk level is derived from probability and impact; an accepted risk still requires a named owner and review date.'
    },
    bcp: {
      title:'Business continuity planning', sub:'Critical processes with recovery procedures, backup providers and test results.',
      filters:['All','Operations','Technology','Finance','Tested','Not tested'],
      list:{t:'Critical processes',exp:true,cols:['Process','Dependency','Disruption scenario','Recovery procedure','Team','Backup provider','Recovery objective','Last test','Test result','Review'],rows:[
        {c:['Shipment tracking','Platform · database','Platform outage','Failover and status backfill','Technology','—','4 h','2026-05-20','Passed'],st:'ok',pill:'Current'},
        {c:['Payment collection','Payment provider','Provider outage','Manual invoicing and transfer','Finance','Not contracted','24 h','2026-04-15','Passed with findings'],st:'warn',pill:'Review due'},
        {c:['Last-mile delivery','Own fleet · partners','Fleet unavailable','Reassign to partner network','Operations','Partner network','8 h','2026-06-10','Passed'],st:'ok',pill:'Current'},
        {c:['Customer notifications','Email · SMS providers','Provider outage','Switch channel and notify by app','Technology','Secondary channel','2 h','2026-03-30','Not passed'],st:'bad',pill:'Action required'},
        {c:['Warehouse operations','Hub facility','Facility closure','Temporary hub and rerouting','Operations','Partner warehouse','48 h','—','Not tested'],st:'bad',pill:'Not tested'}]},
      panels:[{t:'Communication plan',items:[{k:'Internal',v:'Operations channel and email'},{k:'Customers',v:'Status notice and support message'},{k:'Partners',v:'Direct contact per contract'},{k:'Executives',v:'Immediate notification'},{k:'Owner',v:'Operations manager'}]}],
      note:'A plan is only marked current after a documented test; failed tests require a corrective action.'
    },
    vendors: {
      title:'Vendor & technology dependency register', sub:'Providers, data handled, reviews and exit plans.',
      filters:['All','Critical','Payments','Communications','Infrastructure','Renewal soon'],
      list:{t:'Providers',exp:true,cols:['Provider','Service','Contract','Data handled','Dependency','Security review','Compliance review','Renewal','Backup provider','Exit plan','Risk'],rows:[
        {c:['Payment processor','Payments','Active','Payment data · masked cards','Critical','2026-03-10','2026-03-10','2027-01-31','Not contracted','Documented'],st:'warn',pill:'Medium'},
        {c:['Email provider','Notifications','Active','Contact data','High','2026-02-18','2026-02-18','2026-12-31','Secondary channel','Documented'],st:'ok',pill:'Low'},
        {c:['SMS provider','Notifications','Active','Phone numbers','Medium','2026-02-18','2026-02-18','2026-12-31','Email fallback','Documented'],st:'ok',pill:'Low'},
        {c:['Mapping service','Operations','Active','Addresses','High','2026-01-22','2026-01-22','2026-11-30','Manual routing','Draft'],st:'warn',pill:'Medium'},
        {c:['Document storage','Storage','Active','Customer documents','Critical','2026-04-05','2026-04-05','2027-04-30','Not contracted','Documented'],st:'warn',pill:'Medium'},
        {c:['WhatsApp Business','Notifications','Not contracted','—','—','—','—','—','—','—'],st:'neutral',pill:'Not connected'}]},
      panels:[{t:'Review schedule',items:[{k:'Critical providers',v:'Annual security review'},{k:'All providers',v:'Compliance review at renewal'},{k:'New provider',v:'Review before contracting'},{k:'Owner',v:'Super administrator'}]}],
      note:'A provider is never presented as connected before its integration is functional and reviewed.'
    },
    policies: {
      title:'Policy management', sub:'Internal policies with owners, versions and acknowledgment requirements.',
      filters:['All','Operations','Finance','Compliance','Security','Requires acknowledgment'],
      list:{t:'Policies',exp:true,cols:['Policy','Department','Owner','Version','Effective date','Review date','Languages','Acknowledgment','Approval','Status'],rows:[
        {c:['Code of conduct','All','Executive','v3','2026-01-01','2027-01-01','EN · ES · ZH','Required','Approved'],st:'ok',pill:'Published'},
        {c:['Information security','Technology','Security','v4','2026-03-01','2027-03-01','EN · ES','Required','Approved'],st:'warn',pill:'Missing ZH'},
        {c:['Safe driving','Operations','Operations','v2','2026-02-01','2027-02-01','EN · ES · ZH','Required','Approved'],st:'ok',pill:'Published'},
        {c:['Restricted items handling','Compliance','Compliance','v5','2026-04-10','2027-04-10','EN · ES · ZH','Required','Approved'],st:'ok',pill:'Published'},
        {c:['Expense and approval limits','Finance','Finance','v2','2026-08-01','2027-08-01','EN · ES','Required','Pending'],st:'info',pill:'Pending approval'}]},
      form:{t:'Policy details',fields:[{l:'Policy title',ph:'Policy name',span:1},{l:'Department',ph:'Operations, finance, compliance…',span:1},{l:'Owner',ph:'Responsible owner',span:1},{l:'Version',ph:'v2',span:1},{l:'Effective date',ph:'YYYY-MM-DD',span:1},{l:'Review date',ph:'YYYY-MM-DD',span:1},{l:'Change summary',ph:'What changed in this version',span:2}],submit:'Save version',ok:'Policy version saved as a draft pending approval.'},
      note:'A policy requiring acknowledgment is published only in all three languages, so no employee acknowledges a text they cannot read.'
    },
    ack: {
      title:'Employee policy acknowledgments', sub:'Who has acknowledged which policy version, with reminders and evidence.',
      stats:[{k:'Assigned',v:'——',d:'Placeholder'},{k:'Completed',v:'—— %',d:'Placeholder'},{k:'Overdue',v:'——',d:'Needs action'},{k:'Reminders sent',v:'——',d:'Placeholder'}],
      filters:['All','Completed','Pending','Overdue','Drivers','Office staff'],
      list:{t:'Acknowledgments',exp:true,cols:['Employee','Role','Policy','Version','Assigned','Due date','Acknowledged','Reminders','Evidence','Status'],rows:[
        {c:['R. Núñez','Driver','Safe driving','v2','2026-02-05','2026-02-20','2026-02-12','1','Signed record'],st:'ok',pill:'Completed'},
        {c:['A. Bello','Driver','Safe driving','v2','2026-02-05','2026-02-20','2026-02-18','2','Signed record'],st:'ok',pill:'Completed'},
        {c:['C. Méndez','Warehouse','Restricted items','v5','2026-04-15','2026-04-30','—','3','—'],st:'bad',pill:'Overdue'},
        {c:['M. Solano','Support','Code of conduct','v3','2026-01-10','2026-01-31','2026-01-15','0','Signed record'],st:'ok',pill:'Completed'},
        {c:['L. Ortega','Driver','Information security','v4','2026-03-05','2026-03-20','—','2','—'],st:'warn',pill:'Pending'}]},
      panels:[{t:'Reminder rules',items:[{k:'7 days before due',v:'First reminder'},{k:'Due date',v:'Second reminder'},{k:'Overdue',v:'Manager notified'},{k:'15 days overdue',v:'Escalated to compliance'},{k:'Evidence',v:'Timestamped record'}]}],
      note:'Acknowledgment records are immutable evidence: they cannot be edited or removed once signed.'
    },
    training: {
      title:'Training & certification management', sub:'Required training per role with expirations and compliance alerts.',
      stats:[{k:'Certifications valid',v:'——',d:'Placeholder'},{k:'Expiring in 30 days',v:'——',d:'Needs action'},{k:'Expired',v:'——',d:'Needs action'},{k:'Pending training',v:'——',d:'Placeholder'}],
      filters:['All','Drivers','Warehouse','Support','Expiring','Expired'],
      list:{t:'Training & certifications',exp:true,cols:['Employee','Role','Required training','Course','Completed','Score','Certification','Expires','Documents','Status'],rows:[
        {c:['R. Núñez','Driver','Defensive driving','DRV-101','2026-01-20','—— / 100','Valid','2027-01-20','On file'],st:'ok',pill:'Valid'},
        {c:['A. Bello','Driver','Dangerous goods','DG-210','2025-08-14','—— / 100','Valid','2026-08-14','On file'],st:'warn',pill:'Expiring'},
        {c:['L. Ortega','Driver','Defensive driving','DRV-101','—','—','Not obtained','—','—'],st:'bad',pill:'Pending'},
        {c:['C. Méndez','Warehouse','Restricted items handling','RIH-115','2026-04-02','—— / 100','Valid','2027-04-02','On file'],st:'ok',pill:'Valid'},
        {c:['M. Solano','Support','Data privacy','DP-100','2025-06-30','—— / 100','Expired','2026-06-30','On file'],st:'bad',pill:'Expired'}]},
      panels:[{t:'Compliance alerts',items:[{k:'Expired certification',v:'Employee removed from eligible assignments'},{k:'Expiring in 30 days',v:'Employee and manager notified'},{k:'Pending required training',v:'Blocked from that work type'},{k:'Reviewer',v:'Compliance reviewer'}]}],
      note:'Assignment rules read certification status: a driver without a valid required certification is not eligible for that work.'
    },
    release: {
      title:'Platform release management', sub:'Releases with affected modules, testing, approval and rollback plan.',
      filters:['All','Deployed','In testing','Approved','Rolled back'],
      list:{t:'Releases',exp:true,cols:['Version','Summary','Affected modules','Testing','Approval','Release date','Deployment','Known issues','Rollback plan','Status'],rows:[
        {c:['2026.07.3','Settlements and partner portal','Partners · Finance','Passed','Approved','2026-07-24','Complete','1 minor','Documented'],st:'ok',pill:'Deployed'},
        {c:['2026.07.2','Risk review queue improvements','Compliance','Passed','Approved','2026-07-17','Complete','—','Documented'],st:'ok',pill:'Deployed'},
        {c:['2026.08.1','Executive reports and KPIs','Executive · Finance','In progress','Pending','2026-08-07','Not started','—','Documented'],st:'warn',pill:'In testing'},
        {c:['2026.06.4','Notification rules','Notifications','Passed','Approved','2026-06-26','Rolled back','2 major','Executed'],st:'bad',pill:'Rolled back'}]},
      panels:[{t:'Release 2026.08.1',items:[{k:'New features',v:'Executive reports · KPI thresholds'},{k:'Fixes',v:'Export permissions · table pagination'},{k:'Testing status',v:'—— % complete'},{k:'Approval',v:'Pending executive sign-off'},{k:'Rollback plan',v:'Restore previous version · 30 min'}]},
        {t:'Release notes',items:[{k:'Audience',v:'Internal and enterprise customers'},{k:'Languages',v:'EN · ES · ZH'},{k:'Publication',v:'On deployment'},{k:'Known issues',v:'Listed per release'}]}],
      steps:{t:'Release flow',items:['Planned','In testing','Approved','Deployed','Verified'],action:'Advance release',ok:'Release advanced and recorded in the audit log.'},
      note:'No release is deployed without passed testing and recorded approval; every release keeps an executable rollback plan.'
    }
  };
})();
