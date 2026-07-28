// Resources, capacity, storage rates & reports (163–170) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.wh5 = {
    shell: { portal:'Warehouse · resources & billing', account:'TR3SLOG · Warehouse management', signout:'Sign out', searchPh:'Search equipment, employee, rule, rate or report',
      demo:'Placeholder figures', section:{resources:'Resources & productivity',commercial:'Rules, rates & reports'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{wmgr:'Warehouse manager',wsup:'Warehouse supervisor',recv:'Receiving clerk',invctl:'Inventory controller',picker:'Picker',packer:'Packer',disp:'Dispatcher',compliance:'Compliance reviewer',finance:'Finance',sysadmin:'System administrator'} },
    nav: { equip:'Equipment', staff:'Staff & shifts', productivity:'Productivity', capacity:'Capacity & occupancy', rules:'Storage rules', rates:'Storage rates', billing:'Storage billing', reports:'Warehouse reports' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the warehouse, shift or period to see results.',
      errorT:'The information could not be loaded', errorHint:'The warehouse service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Records are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'This module is limited to authorized roles. Request access from a warehouse manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Rate and rule changes keep an immutable history.',
      restricted:'Restricted to authorized roles' },
    equip: {
      title:'Warehouse equipment', sub:'Forklifts, scanners, printers, scales and safety gear with maintenance status.',
      stats:[{k:'Equipment in service',v:'——',d:'Placeholder'},{k:'In maintenance',v:'——',d:'Placeholder'},{k:'Inspection overdue',v:'——',d:'Needs action'},{k:'Out of service',v:'——',d:'Placeholder'}],
      filters:['All','Forklifts','Scanners','Printers','Scales','Safety','Maintenance due'],
      list:{t:'Equipment',exp:true,cols:['Equipment','Type','Assigned to','Location','Last inspection','Next maintenance','Certification','Status'],rows:[
        {c:['FL-02','Forklift','C. Méndez','Zone C','2026-07-01','2026-08-01','Operator certified'],st:'ok',pill:'In service'},
        {c:['FL-03','Forklift','—','Workshop','2026-06-10','2026-07-25','—'],st:'bad',pill:'In maintenance'},
        {c:['SC-04','Scanner','R. Soto','Receiving','2026-07-15','2026-10-15','—'],st:'ok',pill:'In service'},
        {c:['SC-02','Scanner','L. Rosario','Inspection','2026-07-15','2026-10-15','—'],st:'ok',pill:'In service'},
        {c:['PR-01','Label printer','Receiving','Dock 1','2026-07-20','2026-09-20','—'],st:'ok',pill:'In service'},
        {c:['BL-01','Floor scale','Receiving','Dock 1','2026-05-30','2026-07-30','Calibration due'],st:'warn',pill:'Calibration due'},
        {c:['SF-05','Safety harness','Warehouse','Zone C','2026-04-12','2026-07-12','Inspection overdue'],st:'bad',pill:'Out of service'}]},
      form:{t:'Equipment record',fields:[{l:'Equipment code',ph:'FL-02',span:1},{l:'Type',ph:'Forklift, scanner, printer…',span:1},{l:'Assigned to',ph:'Employee or area',span:1},{l:'Location',ph:'Zone or dock',span:1},{l:'Last inspection',ph:'YYYY-MM-DD',span:1},{l:'Next maintenance',ph:'YYYY-MM-DD',span:1},{l:'Notes',ph:'Condition, incidents, certification',span:2}],submit:'Save equipment',ok:'Equipment record saved with its maintenance schedule.'},
      panels:[{t:'Rules',items:[{k:'Overdue inspection',v:'Equipment marked out of service'},{k:'Scale calibration',v:'Weights not accepted until calibrated'},{k:'Forklift',v:'Certified operator only'},{k:'Assignment',v:'Recorded per shift'},{k:'History',v:'Kept per equipment'}]}],
      note:'Equipment with an overdue inspection cannot be assigned; the record stays available for history.'
    },
    staff: {
      title:'Warehouse staff & shifts', sub:'Assignments by zone and function with certifications and coverage alerts.',
      stats:[{k:'Scheduled today',v:'——',d:'Placeholder'},{k:'Present',v:'——',d:'Placeholder'},{k:'Absences',v:'——',d:'Needs coverage'},{k:'Hours worked',v:'——',d:'Week'}],
      filters:['Today','This week','Shift A','Shift B','Receiving','Storage','Picking','Packing','Dispatch'],
      list:{t:'Schedule',exp:true,cols:['Employee','Function','Shift','Zone','Certifications','Hours','Productivity','Absences','Status'],rows:[
        {c:['C. Méndez','Supervisor','06:00 – 14:00','All','Forklift · restricted items','8','—— / h','0'],st:'ok',pill:'Present'},
        {c:['R. Soto','Receiving clerk','06:00 – 14:00','REC','Restricted items','8','—— / h','0'],st:'ok',pill:'Present'},
        {c:['L. Rosario','Inventory controller','07:00 – 15:00','B · D','Cold chain','8','—— / h','0'],st:'ok',pill:'Present'},
        {c:['M. Rivas','Packer','08:00 – 16:00','PCK','—','8','—— / h','0'],st:'ok',pill:'Present'},
        {c:['J. Peña','Packer','14:00 – 22:00','PCK','—','8','—— / h','1'],st:'warn',pill:'Shift change requested'},
        {c:['A. Duarte','Picker','14:00 – 22:00','A · B','—','—','—','—'],st:'bad',pill:'Absent · coverage gap'}]},
      panels:[{t:'Coverage alerts',items:[{k:'Shift B · picking',v:'1 person short'},{k:'Cold chain',v:'Only 1 certified person on shift'},{k:'Forklift',v:'2 certified operators available'},{k:'Approval',v:'Warehouse manager'}]},
        {t:'Shift changes',items:[{k:'J. Peña → M. Rivas',v:'Awaiting approval'},{k:'Overtime',v:'Requires approval above the limit'},{k:'Absence',v:'Recorded with reason'},{k:'Coverage',v:'Reassign or request partner support'}]}],
      note:'Assignments respect certifications: a person without cold-chain certification cannot be scheduled to zone D.'
    },
    productivity: {
      title:'Warehouse productivity', sub:'Volume and quality indicators by employee, shift and zone.',
      stats:[{k:'Receipts per hour',v:'——',d:'Placeholder'},{k:'Units stored',v:'——',d:'Placeholder'},{k:'Picks per hour',v:'——',d:'Placeholder'},{k:'Orders packed',v:'——',d:'Placeholder'},{k:'Errors',v:'——',d:'Placeholder'},{k:'Average processing time',v:'—— min',d:'Placeholder'}],
      filters:['Today','This week','This month','By employee','By shift','By zone'],
      byShift:{t:'Productivity by shift and zone',exp:true,cols:['Shift','Zone','Receipts / h','Units stored','Picks / h','Orders packed','Errors','Damage','Differences','Processing time'],rows:[
        {c:['A','REC','——','——','—','—','——','——','——','—— min']},
        {c:['A','B · C','—','——','——','—','——','——','——','—— min']},
        {c:['B','PCK','—','—','——','——','——','——','——','—— min']},
        {c:['B','DSP','—','—','—','——','——','——','——','—— min']}]},
      byPerson:{t:'Productivity by employee',exp:true,cols:['Employee','Function','Shift','Volume','Errors','Damage','Differences','Trend'],rows:[
        {c:['R. Soto','Receiving clerk','A','——','——','——','——','Stable'],st:'ok',pill:'On target'},
        {c:['L. Rosario','Inventory controller','A','——','——','——','——','Improving'],st:'ok',pill:'On target'},
        {c:['M. Rivas','Packer','B','——','——','——','——','Stable'],st:'ok',pill:'On target'},
        {c:['J. Peña','Packer','B','——','——','——','——','Declining'],st:'warn',pill:'Review with supervisor'}]},
      panels:[{t:'How indicators are used',items:[{k:'Purpose',v:'Plan capacity and training'},{k:'Individual metrics',v:'Never the only disciplinary criterion'},{k:'Context',v:'Reviewed with volume and zone conditions'},{k:'Review',v:'Conversation with the supervisor'},{k:'Errors',v:'Analysed as process issues first'}]}],
      note:'Individual productivity is read alongside workload and conditions; it is never used alone as a disciplinary criterion.'
    },
    capacity: {
      title:'Capacity & occupancy', sub:'Occupancy by zone and goods type with saturation projection.',
      stats:[{k:'Total capacity',v:'—— pallets',d:'Placeholder'},{k:'Occupied',v:'—— %',d:'Placeholder'},{k:'Available',v:'—— pallets',d:'Placeholder'},{k:'Reserved',v:'—— pallets',d:'Placeholder'}],
      filters:['Miami hub','San Juan hub','Santo Domingo','By zone','By goods type'],
      map:{t:'Occupancy by zone · Miami hub',legend:['Below 70 %','70 – 90 %','Above 90 %'],zones:[
        {code:'A',n:'Racking A · light',pct:72,meta:'—— of —— positions'},
        {code:'B',n:'Racking B · standard',pct:88,meta:'—— of —— positions'},
        {code:'C',n:'Racking C · heavy',pct:93,meta:'—— of —— positions'},
        {code:'D',n:'Cold chain D',pct:38,meta:'—— of —— positions'},
        {code:'CON',n:'Consolidation',pct:67,meta:'—— of —— spots'},
        {code:'RET',n:'Returns',pct:41,meta:'—— of —— spots'},
        {code:'HLD',n:'Hold',pct:29,meta:'—— of —— spots'},
        {code:'DMG',n:'Damaged',pct:22,meta:'—— of —— spots'}]},
      list:{t:'Occupancy detail',exp:true,cols:['Zone','Goods type','Total','Occupied','Reserved','Available','Occupancy','Saturation projection','Recommended action','Status'],rows:[
        {c:['A','Light','——','——','——','——','72 %','—— days','Monitor'],st:'ok',pill:'Normal'},
        {c:['B','Standard','——','——','——','——','88 %','—— days','Prioritize dispatch'],st:'warn',pill:'Attention'},
        {c:['C','Heavy','——','——','——','——','93 %','—— days','Relocate or transfer'],st:'bad',pill:'Critical'},
        {c:['D','Cold chain','——','——','——','——','38 %','—— days','No action'],st:'ok',pill:'Normal'}]},
      note:'Saturation projection is an estimate based on recent inbound and outbound volumes, not a guaranteed forecast.'
    },
    rules: {
      title:'Storage rules', sub:'Compatibility, limits and location priority, configurable per client.',
      filters:['All','Compatibility','Limits','Temperature','Restricted','Per client'],
      list:{t:'Rules',exp:true,cols:['Rule','Scope','Condition','Zones allowed','Maximum weight','Maximum height','Temperature','Maximum storage time','Priority','Status'],rows:[
        {c:['Light goods','All clients','Under 40 lbs','A','40 lbs','—— in','Ambient','—— days','1'],st:'ok',pill:'Active'},
        {c:['Standard goods','All clients','40 – 120 lbs','B','120 lbs','—— in','Ambient','—— days','2'],st:'ok',pill:'Active'},
        {c:['Heavy goods','All clients','Above 120 lbs','C','900 lbs','—— in','Ambient','—— days','3'],st:'ok',pill:'Active'},
        {c:['Cold chain','Importadora RD','Perishable','D','—— lbs','—— in','2–8 °C','—— days','1'],st:'ok',pill:'Active'},
        {c:['Dangerous goods','All clients','Lithium · aerosols','HLD segregated','—— lbs','—— in','Ambient','—— days','1'],st:'warn',pill:'Approval required'},
        {c:['Food and chemicals','All clients','Incompatible together','Separate zones','—','—','—','—','1'],st:'ok',pill:'Active'},
        {c:['Client rule · Retail Miami','All clients','Dedicated area','A-02','—— lbs','—— in','Ambient','—— days','1'],st:'ok',pill:'Active'}]},
      toggles:{t:'Enforcement',items:[
        {k:'Block putaway that breaks a rule',on:true},{k:'Allow override with supervisor authorization',on:true},
        {k:'Alert when maximum storage time is exceeded',on:true},{k:'Separate incompatible goods automatically in recommendations',on:true},
        {k:'Allow mixing clients in one position',on:false}]},
      note:'Rules drive the putaway recommendation and block movements that break a limit unless a supervisor authorizes them.'
    },
    rates: {
      title:'Storage rates', sub:'Rates per day, volume, weight, pallet or location with approval and history.',
      filters:['All','Standard','Per client','Awaiting approval','Historical'],
      list:{t:'Rates',exp:true,cols:['Rate','Basis','Amount','Free period','Surcharges','Client','Effective from','Approved by','Status'],rows:[
        {c:['Standard storage','Per pallet per day','$ ——','—— days','After —— days','All clients','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Volume storage','Per ft³ per day','$ ——','—— days','—','All clients','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Weight storage','Per 100 lbs per day','$ ——','—— days','—','All clients','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Cold chain','Per pallet per day','$ ——','—— days','Energy surcharge','Importadora RD','2026-03-01','Finance'],st:'ok',pill:'Active'},
        {c:['Dedicated location','Per location per month','$ ——','—','—','Retail Miami LLC','2026-08-01','—'],st:'warn',pill:'Awaiting approval'}]},
      form:{t:'Rate details',fields:[{l:'Rate name',ph:'Standard storage',span:1},{l:'Basis',ph:'Pallet, volume, weight, location',span:1},{l:'Amount',ph:'$ ——',span:1},{l:'Free period',ph:'—— days',span:1},{l:'Surcharges',ph:'After the free period, energy…',span:1},{l:'Client',ph:'All clients or a specific account',span:1},{l:'Effective from',ph:'YYYY-MM-DD',span:1},{l:'Reason for change',ph:'Required for approval',span:1}],submit:'Submit for approval',ok:'Rate submitted for finance approval.'},
      hist:{t:'Change history',cols:['Date','Rate','Previous value','New value','Reason','Approved by'],rows:[
        {c:['2026-03-01','Cold chain','—','$ ——','New service','Finance']},
        {c:['2026-01-01','Standard storage','$ ——','$ ——','Annual review','Finance']},
        {c:['2025-07-01','Volume storage','$ ——','$ ——','Annual review','Finance']}]},
      note:'A rate only applies from its effective date after finance approval; the previous rate stays on record.'
    },
    billing: {
      title:'Storage billing', sub:'Billable storage per client and period with additional services and adjustments.',
      stats:[{k:'Period',v:'2026-07',d:'Open'},{k:'Billable clients',v:'——',d:'Placeholder'},{k:'Storage total',v:'$ ——',d:'Placeholder'},{k:'Additional services',v:'$ ——',d:'Placeholder'}],
      filters:['Current period','Previous period','Draft','Invoiced','Disputed'],
      list:{t:'Storage billing',exp:true,cols:['Client','Period','Units stored','Days','Space used','Storage','Additional services','Adjustments','Taxes','Total','Invoice','Status'],rows:[
        {c:['Distribuidora Caribe','2026-07','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','—'],st:'warn',pill:'Draft'},
        {c:['Importadora RD','2026-07','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','—'],st:'warn',pill:'Draft'},
        {c:['Retail Miami LLC','2026-06','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','INV-20418'],st:'ok',pill:'Invoiced'},
        {c:['Textiles Santiago','2026-06','——','——','—— ft³','$ ——','$ ——','$ ——','$ ——','$ ——','INV-20402'],st:'info',pill:'Disputed'}]},
      panels:[{t:'Additional services',items:[{k:'Repacking',v:'Per package'},{k:'Consolidation',v:'Per consolidated shipment'},{k:'Special handling',v:'Per hour'},{k:'Cycle count on request',v:'Per count'},{k:'Photographic evidence',v:'Included'}]},
        {t:'Adjustments',items:[{k:'Free period applied',v:'Per client rate'},{k:'Credit for damage',v:'Claim decision'},{k:'Correction',v:'Finance approval'},{k:'Dispute',v:'Blocks invoicing until resolved'}]}],
      note:'Billing figures are placeholders until the accounting integration is authorized; each line links to its movement records.'
    },
    reports: {
      title:'Warehouse reports', sub:'Operational and financial reports, exportable by roles with export permission.',
      filters:['Today','This week','This month','Quarter','Custom range'],
      cards:{t:'Available reports',items:[
        {t:'Current inventory',s:'Balance by warehouse, zone and client'},{t:'Historical inventory',s:'Balance at a chosen date'},
        {t:'Receipts',s:'Receipts, differences and inspections'},{t:'Dispatches',s:'Dispatches by route and carrier'},
        {t:'Movements',s:'Every confirmed movement with user'},{t:'Occupancy',s:'Occupancy by zone and goods type'},
        {t:'Capacity',s:'Available, reserved and projection'},{t:'Productivity',s:'By employee, shift and zone'},
        {t:'Differences',s:'Counts, adjustments and approvals'},{t:'Damage',s:'Damage reports and dispositions'},
        {t:'Losses',s:'Investigations and outcomes'},{t:'Returns',s:'Returns by reason and action'},
        {t:'Dwell time',s:'Days in storage per client and SKU'},{t:'Storage costs',s:'Billable storage and services'}]},
      note:'Every export is audited with the requesting user, report and period; inventory reports state the exact time of the balance.'
    }
  };
})();
