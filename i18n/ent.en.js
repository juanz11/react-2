// Enterprise accounts, contracts & SLA (91–95) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ent = {
    shell: { portal:'Enterprise & contracts', account:'TR3SLOG · Commercial administration', signout:'Sign out', searchPh:'Search account, contract, SLA or approval',
      demo:'Placeholder figures', section:{accounts:'Enterprise accounts',agreements:'Agreements & approvals'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',exec:'Executive',finance:'Finance manager',ops:'Operations manager',support:'Support agent',compliance:'Compliance reviewer',partner:'Partner'} },
    nav: { eacc:'Enterprise accounts', edet:'Account details', contracts:'Contracts', sla:'Service-level agreements', approvals:'Approval workflows' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'Enterprise and contract data is limited to authorized roles. Request access from an organization administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    eacc: {
      title:'Enterprise accounts', sub:'Contract portfolio, volume and service performance per enterprise customer.',
      stats:[{k:'Enterprise customers',v:'——',d:'Placeholder'},{k:'Active contracts',v:'——',d:'Placeholder'},{k:'Shipment volume (month)',v:'——',d:'Placeholder'},{k:'Monthly revenue',v:'$ ——',d:'Placeholder'},{k:'Open claims',v:'——',d:'Placeholder'},{k:'Outstanding invoices',v:'$ ——',d:'Placeholder'}],
      filters:['All','Renewal within 90 days','At-risk health','Overdue invoices','With open claims'],
      list:{t:'Accounts',exp:true,cols:['Account','Contract','Volume (month)','Revenue','On-time delivery','Open claims','Outstanding','Account manager','Renewal','Health'],rows:[
        {c:['Distribuidora Caribe','CT-2041 · Consolidated','——','$ ——','—— %','2','$ ——','J. Rivas','2026-12-31'],st:'warn',pill:'Watch'},
        {c:['Retail Miami LLC','CT-2033 · Parcel + storage','——','$ ——','—— %','0','$ ——','J. Rivas','2027-03-15'],st:'ok',pill:'Healthy'},
        {c:['Importadora RD','CT-2028 · Consolidated','——','$ ——','—— %','1','$ ——','L. Duarte','2026-09-30'],st:'ok',pill:'Healthy'},
        {c:['Textiles Santiago','CT-2019 · Full load','——','$ ——','—— %','1','$ ——','L. Duarte','2026-08-31'],st:'bad',pill:'At risk'},
        {c:['Almacén Bayamón','CT-2011 · Parcel','——','$ ——','—— %','0','$ ——','J. Rivas','2027-01-31'],st:'ok',pill:'Healthy'}]},
      note:'Account health combines on-time performance, claims and payment behaviour; each component is shown separately in the account details.'
    },
    edet: {
      title:'Distribuidora Caribe · CT-2041', sub:'Company profile, contracted services, credit terms and service history.',
      panels:[{t:'Company profile',items:[{k:'Legal name',v:'Distribuidora Caribe SRL'},{k:'Tax ID',v:'Recorded'},{k:'Country',v:'Dominican Republic'},{k:'Industry',v:'Wholesale distribution'},{k:'Account manager',v:'J. Rivas'},{k:'Customer since',v:'2024-05-02'}]},
        {t:'Billing & credit',items:[{k:'Billing contact',v:'billing@placeholder.com'},{k:'Payment terms',v:'Net 30'},{k:'Credit limit',v:'$ ——'},{k:'Credit used',v:'$ ——'},{k:'Billing cycle',v:'Monthly'},{k:'Currency',v:'USD'}]},
        {t:'Risk & compliance',items:[{k:'Verification',v:'Under review'},{k:'Risk status',v:'2 open reviews'},{k:'Restricted items',v:'Approval required'},{k:'Documents on file',v:'4 of 5'},{k:'Last review',v:'2026-07-23'}]}],
      services:{t:'Contracted services & custom rates',exp:true,cols:['Service','Markets','Custom rate','Transit commitment','Volume commitment','Status'],rows:[
        {c:['Consolidated international','US → DO','Zone C · agreed','7–10 days','—— per month'],st:'ok',pill:'Active'},
        {c:['Domestic parcel','DO','Zone C · agreed','2–3 days','—— per month'],st:'ok',pill:'Active'},
        {c:['Warehouse & storage','US · Miami','Agreed','—','—— pallets'],st:'warn',pill:'Pending signature'}]},
      users:{t:'Authorized users & locations',cols:['Name or location','Type','Role or use','Contact','Status'],rows:[
        {c:['M. Batista','User','Account admin','Recorded'],st:'ok',pill:'Active'},
        {c:['P. Almonte','User','Shipment creation','Recorded'],st:'ok',pill:'Active'},
        {c:['R. Cabrera','User','Billing only','Recorded'],st:'warn',pill:'Invitation pending'},
        {c:['Santo Domingo · warehouse','Location','Delivery','Recorded'],st:'ok',pill:'Active'},
        {c:['Santiago · store','Location','Delivery','Recorded'],st:'ok',pill:'Active'}]},
      docs:{t:'Documents & service history',cols:['Document or event','Type','Date','Owner','Status'],rows:[
        {c:['Signed contract CT-2041','Document','2024-05-02','Commercial'],st:'ok',pill:'On file'},
        {c:['Tax registration','Document','—','Compliance'],st:'bad',pill:'Missing'},
        {c:['Rate amendment · 2026','Document','2026-01-15','Commercial'],st:'ok',pill:'On file'},
        {c:['Claim CLM-1042 opened','Event','2026-07-22','Support'],st:'warn',pill:'Under review'}]},
      note:'Enterprise data is separated per account: users only see the shipments and invoices of their own organization.'
    },
    contracts: {
      title:'Contract management', sub:'Customer and partner contracts with renewal terms, approvals and version history.',
      stats:[{k:'Active contracts',v:'——',d:'Placeholder'},{k:'Expiring in 90 days',v:'——',d:'Placeholder'},{k:'Pending approval',v:'——',d:'Placeholder'},{k:'Amendments (year)',v:'——',d:'Placeholder'}],
      filters:['All','Customer','Partner','Carrier','Expiring soon','Pending approval'],
      list:{t:'Contracts',exp:true,cols:['Contract','Type','Counterparty','Start','Expires','Renewal','Pricing agreement','Liability limit','Version','Status'],rows:[
        {c:['CT-2041','Customer','Distribuidora Caribe','2024-05-02','2026-12-31','Automatic · 12 months','Zone C · agreed','$ ——','v3'],st:'ok',pill:'Active'},
        {c:['CT-2033','Customer','Retail Miami LLC','2025-03-15','2027-03-15','Manual','Zone A · agreed','$ ——','v2'],st:'ok',pill:'Active'},
        {c:['CT-2019','Customer','Textiles Santiago','2024-08-31','2026-08-31','Manual','Zone C · agreed','$ ——','v4'],st:'warn',pill:'Renewal due'},
        {c:['PT-3007','Carrier','Caribe Freight Lines','2025-06-01','2026-11-30','Automatic · 12 months','Tender-based','$ ——','v2'],st:'ok',pill:'Active'},
        {c:['PT-3012','Partner','Última Milla PR','2026-02-01','2027-02-01','Manual','Per stop · agreed','$ ——','v1'],st:'info',pill:'Pending approval'}]},
      form:{t:'Contract details',fields:[{l:'Contract type',ph:'Customer, partner or carrier',span:1},{l:'Counterparty',ph:'Company name',span:1},{l:'Start date',ph:'YYYY-MM-DD',span:1},{l:'Expiration date',ph:'YYYY-MM-DD',span:1},{l:'Renewal terms',ph:'Automatic 12 months, manual…',span:1},{l:'Liability limit',ph:'$ ——',span:1},{l:'Service commitments',ph:'Transit times, volumes, availability…',span:2}],submit:'Save version',ok:'Contract version saved as a draft pending approval.'},
      steps:{t:'Approval flow',items:['Draft','Commercial review','Legal review','Executive approval','Signed'],action:'Advance approval',ok:'Approval stage advanced and recorded in the audit log.'},
      hist:{t:'Version history',cols:['Version','Date','Change','Editor','Approved by'],rows:[
        {c:['v3','2026-01-15','Rate amendment · Zone C','Commercial','Executive']},
        {c:['v2','2025-05-02','Renewal · 12 months','Commercial','Executive']},
        {c:['v1','2024-05-02','Original contract','Commercial','Executive']}]},
      note:'Every contract change is audited with previous and new value; renewal reminders are sent 90, 60 and 30 days before expiration.'
    },
    sla: {
      title:'Service-level agreement management', sub:'Commitments, measurement rules and credits per customer, with approval workflow.',
      filters:['All','Standard SLA','Customer-specific','Pending approval'],
      list:{t:'Commitments',exp:true,cols:['Commitment','Service','Target','Measurement','Exceptions','Credit or penalty','Effective from','Status'],rows:[
        {c:['Delivery time · domestic','Domestic parcel','2–3 business days','—— % of shipments','Weather · customs','5 % credit','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Delivery time · consolidated','Consolidated','7–10 business days','—— % of shipments','Customs hold','5 % credit','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Pickup window','All services','Same day if booked before 16:00','—— % of pickups','Access restrictions','3 % credit','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Service availability','Platform','—— % monthly','Monitoring','Planned maintenance','Service credit','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Delivery time · Distribuidora Caribe','Consolidated','7 business days','—— % of shipments','Customs hold','7 % credit','2026-08-01'],st:'info',pill:'Pending approval'}]},
      toggles:{t:'Measurement rules',items:[
        {k:'Exclude customs holds from transit time',on:true},{k:'Exclude failed deliveries caused by the recipient',on:true},
        {k:'Exclude declared force majeure events',on:true},{k:'Measure in business days',on:true},
        {k:'Apply credits automatically once approved',on:false}]},
      panels:[{t:'Exceptions & penalties',items:[{k:'Customs hold',v:'Excluded from measurement'},{k:'Recipient unavailable',v:'Excluded · evidence required'},{k:'Force majeure',v:'Excluded · declared event'},{k:'Below target',v:'Credit on next invoice'},{k:'Repeated breach',v:'Executive review'}]},
        {t:'Current performance',items:[{k:'Domestic on-time',v:'—— %'},{k:'Consolidated on-time',v:'—— %'},{k:'Pickup on-time',v:'—— %'},{k:'Credits issued (month)',v:'$ ——'}]}],
      steps:{t:'Approval workflow',items:['Draft','Operations review','Finance review','Executive approval','Active'],action:'Advance approval',ok:'SLA stage advanced and recorded in the audit log.'},
      note:'Credits are never applied automatically: finance approves each credit before it appears on an invoice.'
    },
    approvals: {
      title:'Enterprise approval workflows', sub:'Which actions require approval, at which level, and with which escalation.',
      stats:[{k:'Pending approvals',v:'——',d:'Placeholder'},{k:'Awaiting executive',v:'——',d:'Placeholder'},{k:'Overdue',v:'——',d:'Past deadline'},{k:'Approved (month)',v:'——',d:'Placeholder'}],
      filters:['All','Shipments','High-value','International','Payments','Refunds','Claims','User access'],
      list:{t:'Pending approvals',exp:true,cols:['Request','Type','Requested by','Account','Value','Level required','Requested','Deadline','Status'],rows:[
        {c:['AP-8120','High-value shipment','P. Almonte','Distribuidora Caribe','$ ——','Operations manager','2026-07-26','2026-07-28'],st:'warn',pill:'Awaiting review'},
        {c:['AP-8118','International shipment','M. Batista','Distribuidora Caribe','$ ——','Compliance reviewer','2026-07-26','2026-07-29'],st:'warn',pill:'Awaiting review'},
        {c:['AP-8115','Refund','A. Peralta','Textiles Santiago','$ ——','Finance manager','2026-07-25','2026-07-28'],st:'info',pill:'In review'},
        {c:['AP-8109','Claim compensation','M. Solano','Retail Miami LLC','$ ——','Executive','2026-07-24','2026-07-27'],st:'bad',pill:'Overdue'},
        {c:['AP-8104','User access','R. Cabrera','Distribuidora Caribe','—','Account admin','2026-07-23','2026-07-26'],st:'ok',pill:'Approved'}]},
      panels:[{t:'Approval levels',items:[{k:'Shipment · standard',v:'No approval'},{k:'Shipment · high value',v:'Operations manager'},{k:'Shipment · international',v:'Compliance reviewer'},{k:'Payment or refund',v:'Finance manager'},{k:'Claim compensation',v:'Executive'},{k:'User access',v:'Account admin'}]},
        {t:'Escalation rules',items:[{k:'No response in 24 h',v:'Notify the next level'},{k:'No response in 48 h',v:'Escalate to executive'},{k:'Rejection',v:'Return to requester with reason'},{k:'Overdue approvals',v:'Daily digest'}]}],
      steps:{t:'Approval flow · AP-8120',items:['Requested','Reviewed','Approved','Executed','Recorded'],action:'Advance approval',ok:'Approval advanced and recorded in the audit log.'},
      hist:{t:'Approval history',cols:['Date','Request','Decision','Decided by','Note'],rows:[
        {c:['2026-07-26 11:04','AP-8104','Approved','M. Batista','Billing-only access']},
        {c:['2026-07-25 16:20','AP-8098','Rejected','A. Peralta','Insufficient documentation']},
        {c:['2026-07-24 09:35','AP-8091','Approved','Executive','Compensation within policy']}]},
      note:'Approvals and rejections are immutable: a decision can be superseded by a new request, never edited.'
    }
  };
})();
