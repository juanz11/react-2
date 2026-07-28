// Retention, deletion, rights, incidents and privacy configuration (248–260) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.pv4 = {
    shell: { portal:'Privacy · retention & rights', account:'TR3SLOG · Privacy and compliance', signout:'Sign out', searchPh:'Search request, case, record or incident',
      demo:'Reference figures', section:{ret:'Retention and deletion',rights:'Individual rights',gov:'Incidents and configuration'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{privadm:'Privacy administrator',secadm:'Security administrator',compliance:'Compliance reviewer',orgowner:'Organization owner',ops:'Operations manager',disp:'Dispatcher',support:'Customer support',clientadm:'Client administrator',driver:'Driver',auditor:'Auditor',sysadmin:'System administrator'} },
    nav: { rules:'Retention rules', hold:'Legal hold', queue:'Deletion queue', secdel:'Secure deletion', anon:'Anonymization', reqaccess:'Access requests', reqfix:'Correction requests', reqdel:'Deletion requests', incidents:'Incident center', response:'Incident response', cfgaudit:'Configuration audit', reports:'Privacy reports', settings:'GPS privacy settings' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save changes', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the period, data type or status to see results.',
      errorT:'Could not load the information', errorHint:'The service did not respond. Try again in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Changes are saved and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Retention, deletion and rights are limited to privacy and compliance. Request access from the privacy administrator.',
      required:'Complete the required fields.', exported:'Export prepared with an encrypted, temporary link.',
      restricted:'Restricted to authorized roles' },

    rules: {
      title:'Recommended retention rules', sub:'Every location record has a defined period, a basis and an action at expiry. No data is kept without a rule.',
      list:{t:'Rules by data type',exp:true,cols:['Data','Recommended period','Basis','Action at expiry','Exception','Approval','Status'],rows:[
        {c:['Live positions','Discarded when the shift closes','Operations','Deletion','Open incident','Privacy'],st:'ok',pill:'In force'},
        {c:['Route history','—— days','Operations and claims','Anonymization','Claim or dispute','Privacy'],st:'ok',pill:'In force'},
        {c:['Tracking sessions','—— days','Audit','Deletion','Legal hold','Privacy'],st:'ok',pill:'In force'},
        {c:['Delivery evidence','—— months','Client contract','Deletion','Open claim','Compliance'],st:'ok',pill:'In force'},
        {c:['Residential addresses','While the shipment is active','Operational need','Permanent masking','Return in progress','Privacy'],st:'ok',pill:'In force'},
        {c:['Location access log','—— months','Immutable audit','Retained','Not applicable','Compliance'],st:'info',pill:'Never deleted'},
        {c:['GPS exports','—— days','Audit','File deletion','Open investigation','Security'],st:'ok',pill:'In force'},
        {c:['Device data','While authorized','Security','Deleted on revocation','Not applicable','Security'],st:'ok',pill:'In force'},
        {c:['Coordinates in reports','Not retained','Minimization','Not generated','Express authorization','Privacy'],st:'ok',pill:'In force'},
        {c:['Data of inactive drivers','—— days after offboarding','Labor and legal','Anonymization','Open proceeding','Privacy'],st:'warn',pill:'Under review'}]},
      panels:[{t:'How a rule is applied',items:[{k:'1 · Expiry',v:'The system flags the record; it is not deleted at once'},{k:'2 · Verification',v:'Legal hold, claim or investigation is checked'},{k:'3 · Approval',v:'Privacy authorizes the action'},{k:'4 · Execution',v:'Deletion or anonymization is recorded'},{k:'5 · Evidence',v:'Certificate with date, user and scope'}]},
        {t:'Never deleted',items:[{k:'Access log',v:'Immutable audit'},{k:'Chain of custody',v:'Immutable audit'},{k:'Deletion certificates',v:'Proof of the process'},{k:'Approval history',v:'Traceability'}]}],
      note:'Periods are shown as placeholders. They must be defined with legal counsel per market before activation: the United States, Venezuela and China have different requirements.'
    },
    hold: {
      title:'Legal hold', sub:'A legal hold suspends any deletion or anonymization of the data it covers, even if its retention period has already expired.',
      stats:[{k:'Active holds',v:'——',d:'Reference'},{k:'Records covered',v:'——',d:'Reference'},{k:'Expiring soon',v:'——',d:'Needs review'},{k:'Released this month',v:'——',d:'Reference'}],
      filters:['All','Active','Expiring soon','Released','Expired without review'],
      list:{t:'Registered holds',exp:true,cols:['Case','Reason','Requested by','Scope','Data covered','Start','Validity','Approval','Status'],rows:[
        {c:['HOLD-0001','Client litigation','Legal counsel','Client · shipments in period','Route history and evidence','2026-05-04','Indefinite','Legal'],st:'bad',pill:'Active'},
        {c:['HOLD-0002','Internal investigation','Security','Driver · tracking sessions','Sessions and accesses','2026-06-18','2026-09-18','Legal'],st:'bad',pill:'Active'},
        {c:['HOLD-0003','Loss claim','Compliance','Specific shipment','Delivery evidence','2026-07-02','2026-08-02','Compliance'],st:'warn',pill:'Expiring soon'},
        {c:['HOLD-0004','Authority request','Legal counsel','International shipments','Documents and route','2026-03-11','2026-07-30','Legal'],st:'warn',pill:'Expiring soon'},
        {c:['HOLD-0005','Labor dispute','Human resources','Driver · shifts','Tracking sessions','2026-01-20','Released 2026-06-30','Legal'],st:'neutral',pill:'Released'}]},
      panels:[{t:'Effect of an active hold',items:[{k:'Scheduled deletion',v:'Suspended'},{k:'Anonymization',v:'Suspended'},{k:'Export',v:'Allowed only for the case'},{k:'Editing the data',v:'Blocked'},{k:'Notice on a deletion request',v:'The hold is disclosed without revealing the case'},{k:'Release',v:'Requires legal approval and is recorded'}]}],
      note:'A deletion request cannot be executed while a legal hold exists. The person is told deletion is suspended by a legal obligation, together with the review date.'
    },
    queue: {
      title:'Deletion queue', sub:'Expired records awaiting verification and approval. Deletion is never automatic and silent.',
      stats:[{k:'In queue',v:'——',d:'Reference'},{k:'Blocked by hold',v:'——',d:'Not deleted'},{k:'Approved today',v:'——',d:'Reference'},{k:'Rejected',v:'——',d:'With reason'}],
      filters:['All','Ready to approve','Blocked','Approved','Rejected'],
      list:{t:'Expired records',exp:true,cols:['Batch','Data','Rule applied','Records','Expired on','Verification','Approval','Action','Status'],rows:[
        {c:['DEL-0148','Tracking sessions','Session retention','——','2026-07-20','No hold · no claim','Pending','Deletion'],st:'warn',pill:'Ready to approve'},
        {c:['DEL-0149','Route history','History retention','——','2026-07-21','No hold · no claim','Pending','Anonymization'],st:'warn',pill:'Ready to approve'},
        {c:['DEL-0150','GPS exports','Link expiry','——','2026-07-24','No investigation','Automatic','File deletion'],st:'ok',pill:'Approved'},
        {c:['DEL-0151','Delivery evidence','Client contract','——','2026-07-10','Open claim','Blocked','None'],st:'bad',pill:'Blocked'},
        {c:['DEL-0152','Route history','History retention','——','2026-06-30','Legal hold HOLD-0001','Blocked','None'],st:'bad',pill:'Blocked'},
        {c:['DEL-0153','Inactive driver data','Staff offboarding','——','2026-07-15','Open labor proceeding','Blocked','None'],st:'bad',pill:'Blocked'},
        {c:['DEL-0154','Revoked device data','Revocation','——','2026-07-25','Nothing pending','Pending','Deletion'],st:'warn',pill:'Ready to approve'}]},
      steps:{t:'Approval of batch DEL-0148',items:['Check legal hold','Check claims and disputes','Review batch scope','Approve deletion','Execute and issue certificate'],action:'Advance verification',ok:'Verification recorded with user, date and time.'},
      note:'No batch runs without complete verification. If a hold or claim appears during the process, the batch stops and returns to review.'
    },
    secdel: {
      title:'Secure deletion', sub:'What deletion means: the data is no longer recoverable in every system where it existed.',
      list:{t:'Scope of deletion',exp:true,cols:['System','Action','Timing','Verification','Owner','Status'],rows:[
        {c:['Primary database','Record deletion','Immediate','Verification query','System administrator'],st:'ok',pill:'Verified'},
        {c:['Read replicas','Deletion propagated','Minutes','Verification query','System administrator'],st:'ok',pill:'Verified'},
        {c:['Object storage','File and versions deleted','Immediate','Bucket listing','System administrator'],st:'ok',pill:'Verified'},
        {c:['Caches and queues','Key purge','Immediate','Key review','System administrator'],st:'ok',pill:'Verified'},
        {c:['Search indexes','Reindexing','Minutes','Verification search','System administrator'],st:'ok',pill:'Verified'},
        {c:['Backups','Deleted when the copy expires','Per backup cycle','Cycle record','System administrator'],st:'warn',pill:'Deferred'},
        {c:['Downloaded exports','Link invalidated','Immediate','Export log','Security administrator'],st:'warn',pill:'Beyond control'},
        {c:['Access log','Not deleted','Not applicable','Immutable audit','Compliance'],st:'info',pill:'Retained'}]},
      timeline:{t:'Deletion certificate DEL-0147',items:[
        {t:'Batch expired and verified',d:'No legal hold or claims · Compliance reviewer'},
        {t:'Approval recorded',d:'Privacy administrator · 2026-07-24'},
        {t:'Deletion executed in primary systems',d:'Database, object storage, caches and indexes'},
        {t:'Post-verification',d:'Confirmed absence of the record'},
        {t:'Certificate issued',d:'Scope, date, user and systems included · PDF'},
        {t:'Pending: backup expiry',d:'Completes when the backup cycle closes'}]},
      note:'The certificate states clearly what remains pending. A deletion is never declared complete while active backups or already-downloaded exports exist.'
    },
    anon: {
      title:'Anonymization', sub:'For data still useful to operations that must no longer identify a person.',
      list:{t:'Transformations applied',exp:true,cols:['Original data','Transformation','Result','Reversible','Permitted use','Status'],rows:[
        {c:['Exact coordinates','Reduced to sector','Approximate sector','No','Zone analysis'],st:'ok',pill:'Approved'},
        {c:['Residential address','Sector and city','Sector · city','No','Route planning'],st:'ok',pill:'Approved'},
        {c:['Driver identifier','Stable pseudonym','DRIVER-A','No','Aggregate productivity'],st:'ok',pill:'Approved'},
        {c:['Recipient name','Field removed','No data','No','Delivery statistics'],st:'ok',pill:'Approved'},
        {c:['Phone','Field removed','No data','No','Delivery statistics'],st:'ok',pill:'Approved'},
        {c:['Exact timestamp','Grouped by hour','Time band','No','Demand analysis'],st:'ok',pill:'Approved'},
        {c:['Full route','Origin and destination by zone','Zone pair','No','Optimization'],st:'ok',pill:'Approved'},
        {c:['Device identifier','Pseudonym','DEVICE-A','No','Technical diagnostics'],st:'ok',pill:'Approved'},
        {c:['Data below —— records','Not published','No result','Not applicable','None'],st:'warn',pill:'Suppressed'}]},
      panels:[{t:'Anonymization rules',items:[{k:'Irreversible',v:'No re-identification table is kept'},{k:'Minimum threshold',v:'Results with very few records are not shown'},{k:'Field combination',v:'Cross re-identification risk is reviewed'},{k:'Approval',v:'Privacy authorizes each transformation'},{k:'Record',v:'Scope and date are documented'}]},
        {t:'What is not anonymization',items:[{k:'Hiding the field in the interface',v:'The data still exists'},{k:'Pseudonym with a lookup table',v:'It is reversible'},{k:'Dropping coordinate decimals',v:'It may still identify a home'},{k:'Encrypting the data',v:'That is protection, not anonymization'}]}],
      note:'Anonymization is verified before approval. Data that can identify a person again when combined with another field is not considered anonymous.'
    },
    reqaccess: {
      title:'Data access requests', sub:'A person asks what location data exists about them and for what purpose.',
      stats:[{k:'Open',v:'——',d:'Reference'},{k:'Within deadline',v:'——',d:'Reference'},{k:'Expiring soon',v:'——',d:'Needs action'},{k:'Completed this month',v:'——',d:'Reference'}],
      filters:['All','New','Verifying identity','In preparation','Delivered','Rejected'],
      list:{t:'Requests',exp:true,cols:['Request','Requester','Relationship','Data requested','Received','Deadline','Identity','Owner','Status'],rows:[
        {c:['ACC-0031','—— ——','Driver','Tracking sessions and history','2026-07-22','2026-08-21','Verified','Privacy'],st:'info',pill:'In preparation'},
        {c:['ACC-0032','—— ——','Client','Shipment location and evidence','2026-07-23','2026-08-22','Verified','Privacy'],st:'info',pill:'In preparation'},
        {c:['ACC-0033','—— ——','Recipient','Address and delivery events','2026-07-24','2026-08-23','Pending','Support'],st:'warn',pill:'Verifying identity'},
        {c:['ACC-0034','—— ——','Driver','Accesses to their location','2026-07-25','2026-08-24','Verified','Privacy'],st:'warn',pill:'New'},
        {c:['ACC-0029','—— ——','Driver','Shift history','2026-06-30','2026-07-30','Verified','Privacy'],st:'ok',pill:'Delivered'},
        {c:['ACC-0030','—— ——','Unrelated third party','A driver\u2019s location','2026-07-05','—','Not applicable','Privacy'],st:'bad',pill:'Rejected'}]},
      steps:{t:'Handling ACC-0031',items:['Log request','Verify identity','Determine scope','Prepare delivery without third-party data','Privacy review','Secure delivery'],action:'Advance request',ok:'Stage recorded with user, date and time.'},
      panels:[{t:'What the delivery includes',items:[{k:'Existing data',v:'The person\u2019s sessions, history and accesses'},{k:'Purpose',v:'Why each data point was collected'},{k:'Who accessed it',v:'Recorded roles and reasons'},{k:'Retention period',v:'Rule applied and expiry date'},{k:'Format',v:'Readable PDF and data file'},{k:'Delivery',v:'Encrypted, temporary link'}]},
        {t:'What is not delivered',items:[{k:'Other people\u2019s data',v:'Separated before delivery'},{k:'Open investigations',v:'Existence is disclosed, not content'},{k:'Legal cases',v:'Answered per legal counsel'},{k:'Internal security information',v:'Excluded'}]}],
      note:'Identity verification is mandatory: handing location data to the wrong person is a breach. A request without verified identity does not advance.'
    },
    reqfix: {
      title:'Correction requests', sub:'Correcting wrong data without erasing the earlier record: the correction is added, it does not replace history.',
      filters:['All','New','Under review','Corrected','Rejected'],
      list:{t:'Correction requests',exp:true,cols:['Request','Data','Recorded value','Proposed value','Evidence','Requester','Review','Status'],rows:[
        {c:['FIX-0014','Delivery address','Recorded sector','Corrected sector','Proof of residence','Recipient','Privacy'],st:'info',pill:'Under review'},
        {c:['FIX-0015','Recipient name','—— ——','—— ——','Identity document','Client','Support'],st:'info',pill:'Under review'},
        {c:['FIX-0016','Attributed shift','Recorded shift','Actual shift','Attendance record','Driver','Operations'],st:'warn',pill:'New'},
        {c:['FIX-0012','Contact phone','—— ——','—— ——','Client confirmation','Client','Support'],st:'ok',pill:'Corrected'},
        {c:['FIX-0013','Delivery coordinate','Recorded point','Corrected point','Photo with location','Client','Operations'],st:'bad',pill:'Rejected'}]},
      panels:[{t:'How a correction is applied',items:[{k:'Original record',v:'Kept and marked as corrected'},{k:'New value',v:'Added with date, user and evidence'},{k:'History',v:'Shows both values'},{k:'Notice',v:'The person is told the outcome'},{k:'Rejection',v:'Must state the reason in writing'}]},
        {t:'Cannot be corrected',items:[{k:'Automatic tracking events',v:'Annotated, not rewritten'},{k:'Chain of custody',v:'Immutable'},{k:'Access log',v:'Immutable'},{k:'Photographic evidence',v:'New evidence is added'}]}],
      note:'Location data generated by the device is not rewritten. When a person disputes it, the objection is recorded next to the event and stays visible in the history.'
    },
    reqdel: {
      title:'Deletion requests', sub:'A person asks to delete their location data. The answer states clearly what is deleted, what is kept and why.',
      stats:[{k:'Open',v:'——',d:'Reference'},{k:'Under legal hold',v:'——',d:'Deletion suspended'},{k:'Partially executed',v:'——',d:'Reference'},{k:'Completed',v:'——',d:'With certificate'}],
      filters:['All','New','Verifying identity','Under assessment','Executed','Suspended','Rejected'],
      list:{t:'Requests',exp:true,cols:['Request','Requester','Scope requested','Received','Deadline','Identity','Assessment','Outcome','Status'],rows:[
        {c:['DER-0021','—— ——','All tracking history','2026-07-20','2026-08-19','Verified','No hold','Full deletion'],st:'ok',pill:'Executed'},
        {c:['DER-0022','—— ——','History and shipment evidence','2026-07-22','2026-08-21','Verified','Open claim','Partial deletion'],st:'warn',pill:'Under assessment'},
        {c:['DER-0023','—— ——','Residential address','2026-07-24','2026-08-23','Verified','Active shipment','Deferred to closure'],st:'warn',pill:'Under assessment'},
        {c:['DER-0024','—— ——','All their history','2026-07-25','2026-08-24','Pending','Not assessed','—'],st:'warn',pill:'Verifying identity'},
        {c:['DER-0018','—— ——','Tracking sessions','2026-06-15','2026-07-15','Verified','Legal hold HOLD-0002','Suspended'],st:'bad',pill:'Suspended'},
        {c:['DER-0019','—— ——','Access log for their location','2026-06-20','2026-07-20','Verified','Immutable audit','Not applicable'],st:'neutral',pill:'Rejected'}]},
      steps:{t:'Handling DER-0022',items:['Log request','Verify identity','Assess holds and obligations','Define deletable scope','Privacy approval','Execute and certify'],action:'Advance request',ok:'Stage recorded with user, date and time.'},
      panels:[{t:'Response to the person',items:[{k:'What was deleted',v:'List of data and systems'},{k:'What was kept',v:'Data, reason and period'},{k:'Basis for keeping it',v:'Legal obligation, claim or audit'},{k:'Review date',v:'When it will be assessed again'},{k:'Certificate',v:'PDF with scope and date'},{k:'How to object',v:'Channel and response time'}]}],
      note:'The answer is never a bare refusal. When something cannot be deleted, the exact data, the obligation behind it and the date of the next review are stated.'
    },
    incidents: {
      title:'Privacy incident center', sub:'Any exposure, improper access or loss of location data is logged here from the moment it is detected.',
      stats:[{k:'Open incidents',v:'——',d:'Reference'},{k:'In containment',v:'——',d:'Needs action'},{k:'Notification pending',v:'——',d:'Legal deadline'},{k:'Closed this quarter',v:'——',d:'Reference'}],
      filters:['All','Detected','In containment','Under investigation','Notified','Closed'],
      list:{t:'Logged incidents',exp:true,cols:['Incident','Type','Source','Data affected','People affected','Detected','Severity','Owner','Status'],rows:[
        {c:['INC-0041','Access without recorded reason','Internal user','Location history','——','2026-07-25','High','Security'],st:'bad',pill:'In containment'},
        {c:['INC-0042','Unauthorized export','Internal user','GPS export','——','2026-07-24','High','Security'],st:'bad',pill:'Under investigation'},
        {c:['INC-0043','Lost device','Driver','Driver app','——','2026-07-23','Medium','Operations'],st:'warn',pill:'In containment'},
        {c:['INC-0044','Address visible to role without permission','Configuration','Residential address','——','2026-07-21','Medium','Privacy'],st:'warn',pill:'Under investigation'},
        {c:['INC-0045','Report sent to the wrong recipient','Human error','Report with location','——','2026-07-19','Medium','Compliance'],st:'warn',pill:'Notified'},
        {c:['INC-0038','Integration fault logging coordinates','System','Coordinates','——','2026-06-28','Low','System administrator'],st:'ok',pill:'Closed'}]},
      note:'Severity is set by the data exposed and the number of people affected, not by how uncomfortable the report is. A single exposed location history can be high severity.'
    },
    response: {
      title:'Location incident response', sub:'Mandatory sequence for incident INC-0041. No stage is skipped.',
      steps:{t:'Response stages',items:['Detection and logging','Immediate containment','Scope assessment','Internal notification','Notification to people and authorities','Remediation','Closure with lessons'],action:'Advance stage',ok:'Stage recorded with user, date and time.'},
      timeline:{t:'History of INC-0041',items:[
        {t:'Anomalous access alert',d:'Location query with no associated case · 2026-07-25'},
        {t:'Session revoked and access suspended',d:'Security administrator · same hour'},
        {t:'Scope under assessment',d:'Records queried, people affected and period'},
        {t:'Internal notification issued',d:'Privacy, compliance and organization owner'},
        {t:'Pending: external notification decision',d:'Based on confirmed scope and legal counsel'}]},
      list:{t:'Available containment actions',exp:false,cols:['Action','Effect','Authorization','Logged'],rows:[
        {c:['Revoke session','Immediate access closure','Security administrator','Yes'],st:'ok',pill:'Executed'},
        {c:['Suspend user','All access blocked','Security administrator','Yes'],st:'ok',pill:'Executed'},
        {c:['Invalidate exports','Links stop working','Security administrator','Yes'],st:'ok',pill:'Executed'},
        {c:['Revoke device','Stops sending and receiving data','Operations','Yes'],st:'neutral',pill:'Available'},
        {c:['Temporarily reduce precision','Less detail visible','Privacy','Yes'],st:'neutral',pill:'Available'},
        {c:['Suspend tracking in the area','Collection stops','Privacy','Yes'],st:'neutral',pill:'Available'}]},
      panels:[{t:'Notification',items:[{k:'Internal',v:'Immediate on confirming the incident'},{k:'To affected people',v:'What data, what risk and what to do'},{k:'To the authority',v:'Per market and legal counsel'},{k:'Language',v:'That of the affected person'},{k:'Record',v:'Date, recipients and content sent'},{k:'Prohibited',v:'Minimizing or delaying notice to protect image'}]}],
      note:'Notification deadlines vary by market and are not assumed: they must be confirmed with legal counsel for the United States, Venezuela and China before operating.'
    },
    cfgaudit: {
      title:'Configuration audit', sub:'Every change to permissions, precision, retention or masking is logged with who, when and which value changed.',
      filters:['All','Permissions','Precision','Retention','Masking','Integrations'],
      list:{t:'Configuration changes',exp:true,cols:['Date','User','Role','Scope','Parameter','Previous value','New value','Reason','Approval'],rows:[
        {c:['2026-07-25 14:02','—— ——','Privacy administrator','Precision','Precision for support','Sector','City','Reduce exposure','Privacy'],st:'ok',pill:'Logged'},
        {c:['2026-07-24 11:20','—— ——','Security administrator','Permissions','History access · support','With case','No access','Audit finding','Security'],st:'ok',pill:'Logged'},
        {c:['2026-07-22 09:45','—— ——','Privacy administrator','Retention','Route history','—— days','—— days','Legal adjustment','Legal'],st:'ok',pill:'Logged'},
        {c:['2026-07-20 16:30','—— ——','System administrator','Integrations','Coordinates sent to reports','Active','Disabled','Minimization','Privacy'],st:'ok',pill:'Logged'},
        {c:['2026-07-18 10:05','—— ——','Privacy administrator','Masking','Residential address in portal','Full','Sector','Home protection','Privacy'],st:'ok',pill:'Logged'},
        {c:['2026-07-15 08:12','—— ——','Security administrator','Permissions','Temporary access · dispatch','12 hours','8 hours','Narrow the window','Security'],st:'ok',pill:'Logged'}]},
      note:'A configuration change without a written reason is not saved. The configuration history is immutable and is kept even if the parameter no longer exists.'
    },
    reports: {
      title:'Privacy reports', sub:'Aggregate reports. None include exact coordinates or personal identifiers.',
      cards:{t:'Available reports',items:[
        {t:'Location access by role',s:'Query volume, stated reasons and accesses with no associated case.'},
        {t:'GPS exports',s:'Requests, approvals, rejections and expired links per period.'},
        {t:'Individual requests',s:'Access, correction and deletion: volume, deadline compliance and outcome.'},
        {t:'Executed deletions',s:'Batches, data covered, certificates issued and items pending backup expiry.'},
        {t:'Legal holds',s:'Active holds, scope, validity and releases in the period.'},
        {t:'Privacy incidents',s:'Type, severity, containment time and notifications made.'},
        {t:'Control coverage',s:'Encryption, multi-factor authentication, authorized devices and active sessions.'},
        {t:'Configuration changes',s:'Changes by scope, user and stated reason.'},
        {t:'Anonymization applied',s:'Transformations executed, data covered and threshold suppressions.'}]},
      note:'Privacy reports are shared as aggregate figures. When a result covers very few people it is suppressed, because the aggregate would stop protecting the people in it.'
    },
    settings: {
      title:'General GPS privacy settings', sub:'Controls that apply across the platform. Changes require a reason and are logged.',
      toggles:{t:'Active controls',items:[
        {k:'Tracking only with an active route and shift',on:true},
        {k:'Visible indicator while tracking',on:true},
        {k:'Stop tracking when the shift closes',on:true},
        {k:'Block tracking on unregistered devices',on:true},
        {k:'Mask residential addresses by default',on:true},
        {k:'Reduce precision by role',on:true},
        {k:'Require a reason to query location',on:true},
        {k:'Require approval to export GPS data',on:true},
        {k:'Expiring export links',on:true},
        {k:'Multi-factor authentication for roles with location access',on:true},
        {k:'Log every location access',on:true},
        {k:'Alert on out-of-hours access',on:true},
        {k:'Allow exact coordinates in reports',on:false},
        {k:'Allow tracking outside the shift',on:false}]},
      panels:[{t:'Parameters',items:[{k:'Position frequency',v:'—— seconds'},{k:'History retention',v:'—— days'},{k:'Session retention',v:'—— days'},{k:'Export expiry',v:'—— hours'},{k:'Maximum temporary access',v:'—— hours'},{k:'Default precision',v:'Sector'}]},
        {t:'Controls that cannot be disabled',items:[{k:'Access log',v:'Always on'},{k:'Chain of custody',v:'Always on'},{k:'Encryption in transit and at rest',v:'Always on'},{k:'Separation by organization',v:'Always on'},{k:'Active tracking indicator',v:'Always visible'}]}],
      note:'Controls marked as non-disableable have no switch. Removing them would require a platform change approved by privacy, security and leadership — not a settings adjustment.'
    }
  };
})();
