// Service quality & customer experience (111–116) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.qua = {
    shell: { portal:'Service quality', account:'TR3SLOG · Quality administration', signout:'Sign out', searchPh:'Search feedback, complaint, analysis or action',
      demo:'Placeholder figures', section:{quality:'Quality & feedback',improve:'Complaints & improvement'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',exec:'Executive',finance:'Finance manager',ops:'Operations manager',support:'Support agent',compliance:'Compliance reviewer',partner:'Partner'} },
    nav: { qdash:'Quality dashboard', feedback:'Customer feedback', surveys:'Satisfaction surveys', complaints:'Complaint management', rca:'Root cause analysis', capa:'Corrective actions' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'Quality data is limited to authorized roles. Request access from an organization administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    qdash: {
      title:'Service quality dashboard', sub:'Delivery, support and satisfaction indicators by market and trend.',
      stats:[{k:'Delivery success rate',v:'—— %',d:'Placeholder'},{k:'On-time performance',v:'—— %',d:'Placeholder'},{k:'Failed deliveries',v:'——',d:'Placeholder'},{k:'Damage rate',v:'—— %',d:'Placeholder'},{k:'Claim rate',v:'—— %',d:'Placeholder'},{k:'Support first response',v:'—— h',d:'Placeholder'}],
      filters:['Last 30 days','Quarter','Year','By market','By service'],
      markets:{t:'Service by market',exp:true,cols:['Market','Delivered','On time','Failed','Damaged','Claims','Satisfaction','Trend'],rows:[
        {c:['United States','——','—— %','——','—— %','——','—— / 5'],st:'ok',pill:'Improving'},
        {c:['Puerto Rico','——','—— %','——','—— %','——','—— / 5'],st:'warn',pill:'Watch'},
        {c:['Dominican Republic','——','—— %','——','—— %','——','—— / 5'],st:'ok',pill:'Stable'},
        {c:['Venezuela','—','—','—','—','—','—'],st:'warn',pill:'Future expansion'}]},
      trends:{t:'Quality trends',cols:['Indicator','Current period','Previous period','Target','Status'],rows:[
        {c:['Delivery success rate','—— %','—— %','—— %'],st:'ok',pill:'On target'},
        {c:['On-time performance','—— %','—— %','—— %'],st:'warn',pill:'Below target'},
        {c:['Damage rate','—— %','—— %','—— %'],st:'ok',pill:'On target'},
        {c:['Repeat customers','—— %','—— %','—— %'],st:'ok',pill:'On target'},
        {c:['Support resolution time','—— h','—— h','—— h'],st:'warn',pill:'Below target'}]},
      note:'Satisfaction figures come from post-delivery surveys; periods with too few responses are shown as insufficient data.'
    },
    feedback: {
      title:'Customer feedback', sub:'Ratings and written feedback per shipment, in the customer’s own language.',
      stats:[{k:'Responses (month)',v:'——',d:'Placeholder'},{k:'Average shipment rating',v:'—— / 5',d:'Placeholder'},{k:'Average driver rating',v:'—— / 5',d:'Placeholder'},{k:'Requiring follow-up',v:'——',d:'Needs action'}],
      filters:['All','1–2 stars','3 stars','4–5 stars','Follow-up required','Spanish','English','Simplified Chinese'],
      list:{t:'Feedback',exp:true,cols:['Date','Customer','Shipment','Shipment rating','Driver rating','Category','Language','Follow-up','Status'],rows:[
        {c:['2026-07-26','Distribuidora Caribe','TR3-884120','2 / 5','4 / 5','Delivery delay','ES','Required'],st:'bad',pill:'Open'},
        {c:['2026-07-26','Almacén Bayamón','TR3-884077','5 / 5','5 / 5','—','ES','No'],st:'ok',pill:'Closed'},
        {c:['2026-07-25','Retail Miami LLC','TR3-883712','3 / 5','3 / 5','Packaging','EN','Required'],st:'warn',pill:'In progress'},
        {c:['2026-07-24','Importadora RD','TR3-883940','4 / 5','5 / 5','Customs wait','ES','No'],st:'ok',pill:'Closed'},
        {c:['2026-07-23','个人客户','TR3-883540','2 / 5','2 / 5','Failed delivery','ZH','Required'],st:'bad',pill:'Open'}]},
      panels:[{t:'Written feedback · TR3-884120',items:[{k:'Rating',v:'2 / 5'},{k:'Language',v:'Spanish'},{k:'Category',v:'Delivery delay'},{k:'Linked ticket',v:'TCK-58120'},{k:'Internal response',v:'Sent 2026-07-26'}]},
        {t:'Follow-up rules',items:[{k:'Rating 1–2',v:'Support contacts the customer within 24 h'},{k:'Driver rating 1–2',v:'Operations reviews the route'},{k:'Damage mentioned',v:'Claim eligibility checked'},{k:'Positive feedback',v:'Shared with the team'}]}],
      note:'Feedback is always shown in the language the customer wrote it in and is never edited before internal review.'
    },
    surveys: {
      title:'Customer satisfaction surveys', sub:'Surveys per trigger event and segment, in the three supported languages.',
      stats:[{k:'Active surveys',v:'——',d:'Placeholder'},{k:'Sent (month)',v:'——',d:'Placeholder'},{k:'Response rate',v:'—— %',d:'Placeholder'},{k:'Average result',v:'—— / 5',d:'Placeholder'}],
      filters:['All','Active','Draft','After delivery','After support','Enterprise'],
      list:{t:'Surveys',exp:true,cols:['Survey','Trigger event','Segment','Languages','Channel','Sent','Responses','Result','Status'],rows:[
        {c:['Post-delivery experience','Shipment delivered','All customers','EN · ES · ZH','Email · push','——','—— %','—— / 5'],st:'ok',pill:'Active'},
        {c:['Support experience','Ticket resolved','All customers','EN · ES · ZH','Email','——','—— %','—— / 5'],st:'ok',pill:'Active'},
        {c:['Failed delivery follow-up','Failed delivery','All customers','EN · ES','Email','——','—— %','—— / 5'],st:'warn',pill:'Missing ZH'},
        {c:['Enterprise quarterly review','Quarterly','Enterprise accounts','EN · ES','Email','——','—— %','—— / 5'],st:'neutral',pill:'Draft'}]},
      form:{t:'Survey builder',fields:[{l:'Survey name',ph:'Post-delivery experience',span:1},{l:'Trigger event',ph:'Shipment delivered, ticket resolved…',span:1},{l:'Customer segment',ph:'All customers, enterprise…',span:1},{l:'Delivery channel',ph:'Email, push',span:1},{l:'Question',ph:'How satisfied were you with this delivery?',span:2},{l:'Follow-up rule',ph:'Contact the customer when the result is 1–2',span:2}],submit:'Save survey',ok:'Survey saved as a draft. It activates once the three languages are complete.'},
      panels:[{t:'Open comments',items:[{k:'Most mentioned',v:'Delivery window'},{k:'Second',v:'Driver communication'},{k:'Third',v:'Packaging'},{k:'Positive mentions',v:'Tracking accuracy'}]},
        {t:'Survey history',items:[{k:'2026-07',v:'—— responses'},{k:'2026-06',v:'—— responses'},{k:'2026-05',v:'—— responses'},{k:'Retention',v:'24 months'}]}],
      note:'A survey is only activated when its English, Spanish and Simplified Chinese versions are complete.'
    },
    complaints: {
      title:'Complaint management', sub:'Complaints by severity with response deadlines, root cause and closure approval.',
      stats:[{k:'Open complaints',v:'——',d:'Placeholder'},{k:'High severity',v:'——',d:'Needs action'},{k:'Past deadline',v:'——',d:'Needs action'},{k:'Closed (month)',v:'——',d:'Placeholder'}],
      filters:['All','High severity','Medium','Low','Past deadline','Awaiting closure approval'],
      list:{t:'Complaints',exp:true,cols:['Complaint','Customer','Shipment','Type','Severity','Team','Deadline','Root cause','Status'],rows:[
        {c:['CP-2210','Distribuidora Caribe','TR3-884120','Repeated delay','High','Operations','2026-07-28','Route capacity'],st:'bad',pill:'Open'},
        {c:['CP-2206','Retail Miami LLC','TR3-883712','Packaging damage','Medium','Warehouse','2026-07-29','Under analysis'],st:'warn',pill:'In progress'},
        {c:['CP-2201','个人客户','TR3-883540','Failed delivery','High','Dispatch','2026-07-27','Address data'],st:'bad',pill:'Past deadline'},
        {c:['CP-2195','Importadora RD','TR3-883940','Customs communication','Low','Support','2026-08-01','Process gap'],st:'info',pill:'Awaiting closure'},
        {c:['CP-2188','Almacén Bayamón','TR3-883411','Billing error','Medium','Finance','2026-07-25','Rate applied'],st:'ok',pill:'Closed'}]},
      panels:[{t:'Communication history · CP-2210',items:[{k:'2026-07-24',v:'Complaint received · email'},{k:'2026-07-24',v:'Acknowledged within 2 h'},{k:'2026-07-25',v:'Route review completed'},{k:'2026-07-26',v:'New commitment communicated'},{k:'Pending',v:'Corrective action'}]},
        {t:'Resolution & closure',items:[{k:'Resolution',v:'Route reinforced · credit applied'},{k:'Corrective action',v:'CAPA-441'},{k:'Closure approval',v:'Operations manager'},{k:'Customer confirmation',v:'Pending'},{k:'Related claim',v:'CLM-1042'}]}],
      steps:{t:'Complaint flow',items:['Received','Acknowledged','Investigated','Resolved','Closed with approval'],action:'Advance complaint',ok:'Complaint advanced and recorded in the audit log.'},
      note:'A complaint is closed only with a recorded resolution and closure approval by the responsible manager.'
    },
    rca: {
      title:'Root cause analysis · CP-2210', sub:'Structured analysis with contributing factors, root cause and effectiveness verification.',
      panels:[{t:'Problem statement',items:[{k:'Incident',v:'CP-2210 · repeated delay'},{k:'Market',v:'Puerto Rico'},{k:'Occurrences',v:'2 in 30 days'},{k:'Customer impact',v:'Missed committed window'},{k:'Owner',v:'J. Rivas'}]},
        {t:'Root cause',items:[{k:'Root cause',v:'Afternoon route capacity below demand'},{k:'Responsible process',v:'Capacity planning'},{k:'Detection',v:'Control tower alert'},{k:'Verified by',v:'Operations manager'},{k:'Due date',v:'2026-08-15'}]}],
      timeline:{t:'Timeline',items:[{t:'First delay',d:'2026-07-08 · route above planned stops'},{t:'Second delay',d:'2026-07-24 · same zone, afternoon'},{t:'Complaint received',d:'2026-07-24'},{t:'Analysis started',d:'2026-07-25'},{t:'Root cause identified',d:'2026-07-26'}]},
      factors:{t:'Contributing factors',cols:['Factor','Type','Evidence','Weight','Action'],rows:[
        {c:['Afternoon capacity gap','Process','Capacity planning report','High','CAPA-441'],st:'bad',pill:'Confirmed'},
        {c:['Partner capacity not reserved','Process','Reservation history','Medium','CAPA-441'],st:'warn',pill:'Confirmed'},
        {c:['Address access restrictions','External','Driver notes','Low','Guidance update'],st:'info',pill:'Contributing'},
        {c:['Driver training','People','Training records','Low','No action'],st:'neutral',pill:'Ruled out'}]},
      form:{t:'Analysis notes',fields:[{l:'Problem statement',ph:'What happened, where and how often',span:2},{l:'Root cause',ph:'The condition that, if removed, prevents recurrence',span:2},{l:'Verification of effectiveness',ph:'How the fix will be verified and when',span:2}],submit:'Save analysis',ok:'Analysis saved and linked to the corrective action.'},
      note:'Analyses focus on processes, not individuals; people-related factors require HR review before being recorded.'
    },
    capa: {
      title:'Corrective & preventive actions', sub:'Actions with owner, evidence, approval and effectiveness review.',
      stats:[{k:'Open actions',v:'——',d:'Placeholder'},{k:'Due within 15 days',v:'——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Placeholder'},{k:'Effectiveness pending',v:'——',d:'Placeholder'}],
      filters:['All','Corrective','Preventive','Overdue','Awaiting approval','Closed'],
      list:{t:'Actions',exp:true,cols:['Action','Source','Type','Owner','Priority','Due date','Evidence','Approval','Effectiveness','Status'],rows:[
        {c:['CAPA-441','CP-2210 · complaint','Corrective','J. Rivas','High','2026-08-15','Capacity plan','Pending','Pending'],st:'warn',pill:'In progress'},
        {c:['CAPA-438','CP-2201 · complaint','Corrective','J. Rivas','High','2026-08-05','Address validation','Approved','Pending'],st:'warn',pill:'In progress'},
        {c:['CAPA-433','Claim CLM-1035','Preventive','C. Méndez','Medium','2026-08-20','Packing standard','Approved','Pending'],st:'info',pill:'In progress'},
        {c:['CAPA-427','Compliance review','Preventive','C. Herrera','Medium','2026-07-31','Document checklist','Approved','Verified'],st:'ok',pill:'Closed'},
        {c:['CAPA-419','Audit finding','Corrective','A. Peralta','Low','2026-07-20','Approval limits','Approved','Not effective'],st:'bad',pill:'Reopened'}]},
      form:{t:'New action',fields:[{l:'Issue source',ph:'Complaint, claim, audit, analysis…',span:1},{l:'Type',ph:'Corrective or preventive',span:1},{l:'Owner',ph:'Responsible team member',span:1},{l:'Due date',ph:'YYYY-MM-DD',span:1},{l:'Action description',ph:'What will change and how',span:2},{l:'Effectiveness criteria',ph:'How effectiveness will be measured',span:2}],submit:'Create action',ok:'Action created and assigned to its owner.'},
      panels:[{t:'Effectiveness review',items:[{k:'CAPA-441',v:'Review after 30 days'},{k:'CAPA-438',v:'Review after 30 days'},{k:'CAPA-427',v:'Verified effective'},{k:'CAPA-419',v:'Not effective · reopened'},{k:'Reviewer',v:'Quality owner'}]}],
      steps:{t:'Action flow',items:['Created','In progress','Evidence attached','Approved','Effectiveness verified'],action:'Advance action',ok:'Action advanced and recorded in the audit log.'},
      note:'An action is closed only after its effectiveness is verified; if it is not effective, the action is reopened.'
    }
  };
})();
