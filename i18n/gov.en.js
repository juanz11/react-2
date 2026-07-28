// Security, governance & platform content (77–84) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.gov = {
    shell: { portal:'Security & governance', account:'TR3SLOG · Internal administration', signout:'Sign out', searchPh:'Search user, role, record or translation key',
      demo:'Placeholder figures', section:{security:'Security & governance',platform:'Notifications & content'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',finance:'Finance manager',support:'Support agent',compliance:'Compliance reviewer',ops:'Operations manager'} },
    nav: { roles:'Roles & access', sec:'Security center', audit:'Audit logs', privacy:'Data privacy requests', ntpl:'Notification templates', nrules:'Notification rules', cms:'Content management', trans:'Translation management' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'Security and governance are limited to administrators. Request access from a super administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    roles: {
      title:'Roles & access administration', sub:'System and custom roles with permission groups and user assignments.',
      filters:['All roles','System roles','Custom roles','Financial permissions','Export permissions'],
      list:{t:'Roles',exp:true,cols:['Role','Type','Users','Financial data','Exports','Sensitive data','Status'],rows:[
        {c:['Super administrator','System','2','Full','Full','Full'],st:'ok',pill:'Active'},
        {c:['Organization administrator','System','3','Read','Yes','Limited'],st:'ok',pill:'Active'},
        {c:['Operations manager','System','4','No','Yes','Limited'],st:'ok',pill:'Active'},
        {c:['Dispatcher','System','6','No','No','No'],st:'ok',pill:'Active'},
        {c:['Warehouse staff','System','9','No','No','No'],st:'ok',pill:'Active'},
        {c:['Finance manager','System','2','Full','Yes','Limited'],st:'ok',pill:'Active'},
        {c:['Customer support agent','System','7','No','No','Limited'],st:'ok',pill:'Active'},
        {c:['Compliance reviewer','System','2','Read','Yes','Full'],st:'ok',pill:'Active'},
        {c:['Driver','System','18','No','No','No'],st:'ok',pill:'Active'},
        {c:['Regional auditor','Custom','1','Read','Yes','Limited'],st:'warn',pill:'Pending approval'}]},
      toggles:{t:'Permission groups · Operations manager',items:[
        {k:'View shipments and routes',on:true},{k:'Reassign routes and drivers',on:true},{k:'Approve restricted items',on:true},
        {k:'View financial data',on:false},{k:'Export operational reports',on:true},{k:'Access sensitive customer data',on:false},
        {k:'Manage users and roles',on:false}]},
      panels:[{t:'User assignments',items:[{k:'A. Peralta',v:'Finance manager'},{k:'C. Herrera',v:'Compliance reviewer'},{k:'M. Solano',v:'Customer support agent'},{k:'J. Rivas',v:'Operations manager'},{k:'R. Núñez',v:'Driver'}]},
        {t:'Business-level roles',items:[{k:'Distribuidora Caribe',v:'Account admin · 2 users'},{k:'Retail Miami LLC',v:'Account admin · 1 user'},{k:'Textiles Santiago',v:'Viewer · 3 users'}]}],
      hist:{t:'Role-change history',cols:['Date','User','Change','Previous value','New value'],rows:[
        {c:['2026-07-24 09:40','A. Peralta','Role assigned','Dispatcher','Operations manager']},
        {c:['2026-07-20 14:05','Super administrator','Custom role created','—','Regional auditor']},
        {c:['2026-07-11 11:22','A. Peralta','Permission revoked','Export financial data','—']}]},
      note:'Role changes take effect on the next sign-in and are always recorded in the audit log.'
    },
    sec: {
      title:'Security center', sub:'Sessions, sign-in activity and account protection policies.',
      stats:[{k:'Active sessions',v:'——',d:'Placeholder'},{k:'Failed sign-ins (24 h)',v:'——',d:'Placeholder'},{k:'Accounts locked',v:'——',d:'Placeholder'},{k:'Two-factor enabled',v:'—— %',d:'Placeholder'},{k:'Suspicious alerts',v:'——',d:'Needs review'},{k:'API security events',v:'——',d:'Placeholder'}],
      filters:['All','Active sessions','Failed attempts','Lockouts','API events'],
      sessions:{t:'Active sessions',cols:['User','Role','Device','Location','Started','Last activity','Action','Status'],rows:[
        {c:['A. Peralta','Finance manager','macOS · Chrome','Miami, FL','2026-07-27 08:02','2026-07-27 09:41'],act:'Terminate session',st:'ok',pill:'Active'},
        {c:['C. Herrera','Compliance reviewer','Windows · Edge','San Juan, PR','2026-07-27 07:15','2026-07-27 09:38'],act:'Terminate session',st:'ok',pill:'Active'},
        {c:['R. Núñez','Driver','Android · app','Route RT-4412','2026-07-27 06:30','2026-07-27 09:40'],act:'Terminate session',st:'ok',pill:'Active'}]},
      logins:{t:'Sign-in history & alerts',exp:true,cols:['Date','User','Result','Device','IP','Note'],rows:[
        {c:['2026-07-27 08:02','A. Peralta','Success','macOS · Chrome','Recorded','—'],st:'ok',pill:'Normal'},
        {c:['2026-07-27 07:44','unknown@—','Failed','Linux · script','Recorded','3 attempts'],st:'bad',pill:'Blocked'},
        {c:['2026-07-26 22:10','M. Solano','Success','iOS · Safari','Recorded','New device'],st:'warn',pill:'Verify'},
        {c:['2026-07-26 19:02','api · key ····8812','Success','Server','Recorded','Rate limit reached'],st:'info',pill:'API'}]},
      toggles:{t:'Protection policies',items:[
        {k:'Require two-factor authentication for administrators',on:true},{k:'Require two-factor authentication for all staff',on:false},
        {k:'Lock account after 5 failed attempts',on:true},{k:'Password rotation every 90 days',on:true},
        {k:'Minimum 12 characters with mixed case and digits',on:true},{k:'Alert on sign-in from a new device',on:true},
        {k:'Terminate inactive sessions after 30 minutes',on:true}]},
      note:'IP addresses are recorded only where legally appropriate and are visible to administrators with sensitive-data access.'
    },
    audit: {
      title:'Audit logs', sub:'Immutable record of every action on sensitive data, with previous and new values.',
      stats:[{k:'Events (24 h)',v:'——',d:'Placeholder'},{k:'Exports',v:'——',d:'Placeholder'},{k:'Permission changes',v:'——',d:'Placeholder'},{k:'Deletions',v:'——',d:'Placeholder'}],
      filters:['All modules','Finance','Claims','Support','Compliance','Security','Configuration','Exports'],
      log:{t:'Events',exp:true,cols:['Date','User','Action','Module','Record','Previous value','New value','IP','Session'],rows:[
        {c:['2026-07-27 09:41','A. Peralta','Export','Finance','Revenue report','—','PDF','Recorded','ses_ph_41'],st:'info',pill:'Export'},
        {c:['2026-07-27 09:12','C. Herrera','Update','Compliance','CMP-2210','Pending','Under review','Recorded','ses_ph_38'],st:'ok',pill:'Update'},
        {c:['2026-07-27 08:55','A. Peralta','Approve','Finance','ADJ-3069','Awaiting approval','Approved','Recorded','ses_ph_41'],st:'ok',pill:'Approval'},
        {c:['2026-07-26 17:30','Super administrator','Permission change','Security','Role · Dispatcher','View invoices','—','Recorded','ses_ph_22'],st:'warn',pill:'Permission'},
        {c:['2026-07-26 16:04','M. Solano','Create','Support','TCK-58120','—','New','Recorded','ses_ph_19'],st:'ok',pill:'Create'}]},
      note:'Audit records cannot be edited or deleted by ordinary administrators. Exports of the audit log are themselves audited.'
    },
    privacy: {
      title:'Data privacy requests', sub:'Access, correction, deletion and consent-withdrawal requests with verified requestors.',
      stats:[{k:'Open requests',v:'——',d:'Placeholder'},{k:'Awaiting verification',v:'——',d:'Placeholder'},{k:'Due within 7 days',v:'——',d:'Placeholder'},{k:'Completed (month)',v:'——',d:'Placeholder'}],
      filters:['All','Access','Correction','Deletion','Consent withdrawal','Overdue'],
      list:{t:'Requests',exp:true,cols:['Request','Type','Requestor','Jurisdiction','Verification','Reviewer','Due date','Status'],rows:[
        {c:['DPR-1120','Deletion','J. Medina','United States','Verified','A. Peralta','2026-08-05'],st:'warn',pill:'In progress'},
        {c:['DPR-1118','Access','Distribuidora Caribe','Dominican Republic','Verified','A. Peralta','2026-08-02'],st:'warn',pill:'In progress'},
        {c:['DPR-1115','Correction','L. Ortega','Puerto Rico','Awaiting documents','—','2026-07-30'],st:'neutral',pill:'Pending'},
        {c:['DPR-1109','Consent withdrawal','R. Salas','United States','Verified','C. Herrera','2026-07-28'],st:'ok',pill:'Completed'}]},
      panels:[{t:'Requestor verification',items:[{k:'Request',v:'DPR-1120'},{k:'Identity document',v:'Verified 2026-07-23'},{k:'Account match',v:'Confirmed'},{k:'Jurisdiction',v:'United States'},{k:'Legal basis',v:'Deletion request'}]},
        {t:'Processing history',items:[{k:'2026-07-22',v:'Request received'},{k:'2026-07-23',v:'Identity verified'},{k:'2026-07-24',v:'Records inventory prepared'},{k:'Pending',v:'Retention review'},{k:'Completion evidence',v:'—'}]}],
      form:{t:'Resolution',fields:[{l:'Outcome',ph:'Completed, partially completed or rejected',span:1},{l:'Retention exception',ph:'Legal or accounting obligation, if any',span:1},{l:'Completion evidence',ph:'Describe the records affected and attach confirmation',span:2}],submit:'Record resolution',ok:'Resolution recorded with completion evidence.'},
      steps:{t:'Request flow',items:['Received','Requestor verified','Under review','Executed','Evidence recorded'],action:'Advance stage',ok:'Stage advanced and recorded in the audit log.'},
      note:'Deletion requests respect legal retention obligations; anything retained is documented with its basis.'
    },
    ntpl: {
      title:'Notification templates', sub:'Templates per channel and language, with variables, preview and version history.',
      filters:['All channels','Email','SMS','Push','WhatsApp'],
      list:{t:'Templates',exp:true,cols:['Template','Channel','Trigger event','Languages','Version','Updated','Status'],rows:[
        {c:['Shipment picked up','Email','Status · picked up','EN · ES · ZH','v4','2026-07-12'],st:'ok',pill:'Active'},
        {c:['Out for delivery','SMS','Status · out for delivery','EN · ES · ZH','v3','2026-07-12'],st:'ok',pill:'Active'},
        {c:['Delivered','Push','Status · delivered','EN · ES · ZH','v5','2026-07-18'],st:'ok',pill:'Active'},
        {c:['Payment failed','Email','Payment · failed','EN · ES','v2','2026-06-30'],st:'warn',pill:'Missing ZH'},
        {c:['Claim decision','Email','Claim · resolved','EN · ES · ZH','v1','2026-07-20'],st:'neutral',pill:'Draft'},
        {c:['WhatsApp status update','WhatsApp','—','—','—','—'],st:'neutral',pill:'Unavailable'}]},
      form:{t:'Template editor · Out for delivery',fields:[{l:'Template name',ph:'Out for delivery',span:1},{l:'Channel',ph:'Email, SMS or push',span:1},{l:'Trigger event',ph:'Status · out for delivery',span:1},{l:'Language',ph:'EN · ES · ZH',span:1},{l:'Message body',ph:'Your shipment {{tracking}} is out for delivery today.',span:2}],submit:'Save draft',ok:'Template saved as a draft. It activates once the three languages are complete.'},
      panels:[{t:'Available variables',items:[{k:'{{tracking}}',v:'Tracking number'},{k:'{{customer}}',v:'Customer name'},{k:'{{eta}}',v:'Estimated delivery'},{k:'{{driver}}',v:'Driver first name'},{k:'{{invoice}}',v:'Invoice reference'}]},
        {t:'Preview & test',items:[{k:'Channel preview',v:'SMS · 148 characters'},{k:'Test recipient',v:'Internal address only'},{k:'Last test',v:'2026-07-12'},{k:'Version',v:'v3'}]}],
      hist:{t:'Version history',cols:['Version','Date','Editor','Languages','Status'],rows:[
        {c:['v3','2026-07-12','L. Duarte','EN · ES · ZH'],st:'ok',pill:'Active'},
        {c:['v2','2026-04-02','L. Duarte','EN · ES · ZH'],st:'neutral',pill:'Archived'}]},
      note:'WhatsApp templates remain unavailable until the integration is functional.'
    },
    nrules: {
      title:'Notification rules', sub:'Which events notify whom, through which channel, with retries and quiet hours.',
      filters:['All','Shipments','Payments','Claims','Support','Drivers','Administrative'],
      list:{t:'Rules',exp:true,cols:['Trigger event','Audience','Channels','Retries','Quiet hours','Status'],rows:[
        {c:['Shipment · picked up','Customer','Email · Push','1','Respected'],st:'ok',pill:'Active'},
        {c:['Shipment · delivered','Customer','Email · Push · SMS','2','Respected'],st:'ok',pill:'Active'},
        {c:['Shipment · failed delivery','Customer · Operations','Email · Push','2','Bypassed'],st:'ok',pill:'Active'},
        {c:['Payment · failed','Customer · Finance','Email','3','Respected'],st:'ok',pill:'Active'},
        {c:['Claim · decision','Customer · Support','Email','1','Respected'],st:'ok',pill:'Active'},
        {c:['Driver · route assigned','Driver','Push','2','Bypassed'],st:'ok',pill:'Active'},
        {c:['Document · expiring','Compliance','Email','1','Respected'],st:'warn',pill:'Draft'}]},
      toggles:{t:'Delivery configuration',items:[
        {k:'Respect customer channel preferences',on:true},{k:'Quiet hours 21:00 – 07:00 local time',on:true},
        {k:'Bypass quiet hours for critical operational alerts',on:true},{k:'Retry failed messages up to 3 times',on:true},
        {k:'Fall back to email when push fails',on:true}]},
      panels:[{t:'Customer preferences',items:[{k:'Email',v:'Transactional always on'},{k:'SMS',v:'Opt-in per account'},{k:'Push',v:'Device permission'},{k:'WhatsApp',v:'Unavailable'}]}],
      note:'Rules never send through a channel the customer has not consented to.'
    },
    cms: {
      title:'Content management', sub:'Public site sections, announcements and banners with draft, schedule and publish states.',
      stats:[{k:'Published items',v:'——',d:'Placeholder'},{k:'Drafts',v:'——',d:'Placeholder'},{k:'Scheduled',v:'——',d:'Placeholder'},{k:'Missing translation',v:'——',d:'Needs review'}],
      filters:['All','Homepage','Services','Coverage','Announcements','FAQ','Banners'],
      list:{t:'Content items',exp:true,cols:['Item','Section','Languages','Owner','Updated','Publish date','Status'],rows:[
        {c:['Homepage hero','Homepage','EN · ES · ZH','L. Duarte','2026-07-20','—'],st:'ok',pill:'Published'},
        {c:['Consolidated service page','Services','EN · ES · ZH','J. Rivas','2026-07-18','—'],st:'ok',pill:'Published'},
        {c:['Coverage · Dominican Republic','Coverage','EN · ES · ZH','J. Rivas','2026-07-15','—'],st:'ok',pill:'Published'},
        {c:['Venezuela · future expansion','Coverage','EN · ES · ZH','J. Rivas','2026-07-15','—'],st:'warn',pill:'Future expansion'},
        {c:['August announcement','Announcements','EN · ES','L. Duarte','2026-07-24','2026-08-01'],st:'info',pill:'Scheduled'},
        {c:['Promotional banner','Banners','EN','L. Duarte','2026-07-25','—'],st:'neutral',pill:'Draft'}]},
      form:{t:'New content item',fields:[{l:'Title',ph:'Item title',span:1},{l:'Section',ph:'Homepage, services, coverage…',span:1},{l:'Owner',ph:'Responsible team member',span:1},{l:'Scheduled publish date',ph:'YYYY-MM-DD',span:1},{l:'Body',ph:'Content shown on the public site',span:2}],submit:'Save draft',ok:'Content saved as a draft with its scheduled publish date.'},
      note:'Nothing is published on the public site until its English, Spanish and Simplified Chinese versions are complete.'
    },
    trans: {
      title:'Translation management', sub:'Translation keys per module with review status and completeness.',
      stats:[{k:'Total keys',v:'——',d:'Placeholder'},{k:'Missing · Spanish',v:'——',d:'Placeholder'},{k:'Missing · Simplified Chinese',v:'——',d:'Placeholder'},{k:'Awaiting review',v:'——',d:'Placeholder'}],
      filters:['All modules','Public site','Customer app','Driver app','Business portal','Administration','Notifications'],
      list:{t:'Keys',exp:true,cols:['Key','Module','English','Spanish','Simplified Chinese','Reviewer','Status'],rows:[
        {c:['nav.tracking','Public site','Complete','Complete','Complete','L. Duarte'],st:'ok',pill:'Published'},
        {c:['quote.form.value','Public site','Complete','Complete','Complete','L. Duarte'],st:'ok',pill:'Published'},
        {c:['claims.policy.exclusions','Administration','Complete','Complete','Missing','—'],st:'bad',pill:'Missing'},
        {c:['notify.payment.failed','Notifications','Complete','Complete','Missing','—'],st:'bad',pill:'Missing'},
        {c:['driver.offline.banner','Driver app','Complete','Complete','In review','C. Herrera'],st:'warn',pill:'In review'}]},
      panels:[{t:'Completeness',items:[{k:'English',v:'100 %'},{k:'Spanish',v:'—— %'},{k:'Simplified Chinese',v:'—— %'},{k:'Keys awaiting review',v:'——'}]},
        {t:'Translator notes',items:[{k:'claims.policy.exclusions',v:'Legal wording · needs review'},{k:'notify.payment.failed',v:'Keep variable names untranslated'},{k:'driver.offline.banner',v:'Shorten for small screens'}]}],
      form:{t:'Publish controls',fields:[{l:'Module',ph:'Notifications',span:1},{l:'Language',ph:'Simplified Chinese',span:1},{l:'Reviewer',ph:'Responsible reviewer',span:2}],submit:'Publish reviewed keys',ok:'Reviewed keys published. Incomplete keys stay unpublished.'},
      note:'Untranslated system keys are never shown to customers: the interface falls back to a published language.'
    }
  };
})();
