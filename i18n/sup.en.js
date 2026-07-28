// Customer support & compliance (69–76) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.sup = {
    shell: { portal:'Support & compliance', account:'TR3SLOG · Internal administration', signout:'Sign out', searchPh:'Search ticket, customer, shipment or document',
      demo:'Placeholder figures', section:{support:'Customer support',compliance:'Compliance & risk'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',finance:'Finance manager',support:'Support agent',compliance:'Compliance reviewer',ops:'Operations manager'} },
    nav: { sup:'Support dashboard', tickets:'Ticket management', comms:'Communication center', help:'Help center', comp:'Compliance dashboard', verify:'Identity & business verification', items:'Restricted items', risk:'Risk review queue' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters or the period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'This module is limited to authorized roles. Request access from an organization administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    sup: {
      title:'Support dashboard', sub:'Ticket load, response times and agent workload.',
      stats:[{k:'Open tickets',v:'——',d:'Placeholder'},{k:'Unassigned',v:'——',d:'Needs routing'},{k:'Urgent',v:'——',d:'Placeholder'},{k:'Overdue',v:'——',d:'Past SLA'},{k:'Average first response',v:'—— h',d:'Placeholder'},{k:'Average resolution',v:'—— h',d:'Placeholder'}],
      filters:['Today','This week','This month','All channels'],
      cat:{t:'Tickets by category',exp:true,cols:['Category','Open','Overdue','Average resolution','Satisfaction'],rows:[
        {c:['Delivery delay','——','——','—— h','—— / 5']},{c:['Damaged shipment','——','——','—— h','—— / 5']},
        {c:['Billing & payments','——','——','—— h','—— / 5']},{c:['Pickup scheduling','——','——','—— h','—— / 5']},
        {c:['International & customs','——','——','—— h','—— / 5']}]},
      agents:{t:'Agent workload',cols:['Agent','Assigned','In progress','Waiting for customer','Status'],rows:[
        {c:['M. Solano','——','——','——'],st:'warn',pill:'At capacity'},
        {c:['J. Rivas','——','——','——'],st:'ok',pill:'Available'},
        {c:['L. Duarte','——','——','——'],st:'ok',pill:'Available'},
        {c:['C. Herrera','——','——','——'],st:'neutral',pill:'Off shift'}]},
      note:'Satisfaction indicators are shown as placeholders until post-resolution surveys are enabled.'
    },
    tickets: {
      title:'Ticket TCK-58120 · Delivery delay', sub:'Full conversation, internal notes and escalation, linked to the related shipment and payment.',
      stats:[{k:'Priority',v:'High',d:'Escalation level 1'},{k:'Age',v:'—— h',d:'Since creation'},{k:'Responses',v:'——',d:'Placeholder'},{k:'SLA remaining',v:'—— h',d:'Placeholder'}],
      filters:['New','Assigned','Waiting for customer','In progress','Escalated','Resolved','Closed'],
      panels:[{t:'Ticket',items:[{k:'Number',v:'TCK-58120'},{k:'Customer',v:'Distribuidora Caribe'},{k:'Business account',v:'BA-2041'},{k:'Category',v:'Delivery delay'},{k:'Assigned agent',v:'M. Solano'},{k:'Status',v:'In progress'}]},
        {t:'Linked records',items:[{k:'Shipment',v:'TR3-884120'},{k:'Payment',v:'TRX-77120'},{k:'Claim',v:'CLM-1042'},{k:'Route',v:'RT-4412'},{k:'Channel',v:'Email'}]},
        {t:'Escalation',items:[{k:'Escalated to',v:'Operations manager'},{k:'Escalated on',v:'2026-07-24 10:12'},{k:'Reason',v:'Second delay on same account'},{k:'Resolution summary',v:'Pending'}]}],
      thread:{t:'Conversation history',items:[
        {t:'Customer · Email',d:'2026-07-23 08:41 · Reports the shipment has not arrived'},
        {t:'M. Solano · Email',d:'2026-07-23 09:15 · Acknowledged, checking with the route'},
        {t:'Internal note · M. Solano',d:'2026-07-23 09:20 · Driver reports address access issue'},
        {t:'Customer · Email',d:'2026-07-24 07:55 · Requests new delivery date'},
        {t:'Escalation · Operations',d:'2026-07-24 10:12 · Reassigned to priority route'}]},
      reply:{t:'Reply to customer',fields:[{l:'Message',ph:'Write the response the customer will receive…',span:2},{l:'Internal note',ph:'Visible to the team only',span:2}],submit:'Send reply',ok:'Reply sent and recorded in the ticket history.'},
      attach:{t:'Attachments & internal notes',cols:['File','Added by','Date','Visibility'],rows:[
        {c:['delivery-photo.jpg','Driver app','2026-07-23'],st:'info',pill:'Internal'},
        {c:['customer-email.pdf','M. Solano','2026-07-24'],st:'neutral',pill:'Ticket'}]},
      note:'Attachments are stored securely; internal notes are never sent to the customer.'
    },
    comms: {
      title:'Customer communication center', sub:'Message history by channel with delivery status and consent.',
      stats:[{k:'Messages sent (month)',v:'——',d:'Placeholder'},{k:'Delivered',v:'—— %',d:'Placeholder'},{k:'Failed',v:'——',d:'Needs review'},{k:'Opt-outs',v:'——',d:'Consent withdrawn'}],
      filters:['All channels','Email','SMS','Push','WhatsApp'],
      channels:{t:'Channels',cols:['Channel','Provider','Templates','Last message','Status'],rows:[
        {c:['Email','Configured provider','12','2026-07-24'],st:'ok',pill:'Operational'},
        {c:['SMS','Configured provider','6','2026-07-24'],st:'ok',pill:'Operational'},
        {c:['Push notifications','Customer app','8','2026-07-23'],st:'ok',pill:'Operational'},
        {c:['WhatsApp Business','—','—','—'],st:'neutral',pill:'Not connected'}]},
      log:{t:'Message history',exp:true,cols:['Date','Customer','Channel','Template','Reference','Status'],rows:[
        {c:['2026-07-24 10:14','Distribuidora Caribe','Email','Delay notice','TCK-58120'],st:'ok',pill:'Delivered'},
        {c:['2026-07-24 09:02','Almacén Bayamón','SMS','Out for delivery','TR3-884077'],st:'ok',pill:'Delivered'},
        {c:['2026-07-23 18:40','Importadora RD','Email','Payment failed','INV-20396'],st:'bad',pill:'Bounced'},
        {c:['2026-07-23 12:11','Retail Miami LLC','Push','Delivered','TR3-883712'],st:'warn',pill:'Not opened'}]},
      panels:[{t:'Communication consent',items:[{k:'Transactional email',v:'Always required'},{k:'Marketing email',v:'Opt-in'},{k:'SMS',v:'Opt-in'},{k:'Push',v:'Device permission'},{k:'WhatsApp',v:'Unavailable'}]},
        {t:'Contact history',items:[{k:'Total contacts',v:'——'},{k:'Last inbound',v:'2026-07-24'},{k:'Last outbound',v:'2026-07-24'},{k:'Failed messages',v:'——'}]}],
      note:'WhatsApp Business appears as not connected: the channel is only shown as available once the integration is functional.'
    },
    help: {
      title:'Help center management', sub:'Articles and FAQs published in English, Spanish and Simplified Chinese.',
      stats:[{k:'Published articles',v:'——',d:'Placeholder'},{k:'Drafts',v:'——',d:'Placeholder'},{k:'Missing translations',v:'——',d:'Needs review'},{k:'Top search terms',v:'——',d:'Placeholder'}],
      filters:['All','Published','Draft','Missing translation','Review overdue'],
      list:{t:'Articles',exp:true,cols:['Title','Category','Languages','Related service','Views','Last reviewed','Owner','Status'],rows:[
        {c:['How to track a shipment','Tracking','EN · ES · ZH','Domestic parcel','——','2026-06-18','L. Duarte'],st:'ok',pill:'Published'},
        {c:['Schedule a pickup','Pickups','EN · ES · ZH','All services','——','2026-05-30','L. Duarte'],st:'ok',pill:'Published'},
        {c:['International consolidation','International','EN · ES','Consolidated','——','2026-07-02','J. Rivas'],st:'warn',pill:'Missing ZH'},
        {c:['Filing a claim','Claims','EN','Claims','——','2026-07-15','M. Solano'],st:'neutral',pill:'Draft'}]},
      form:{t:'New article',fields:[{l:'Title',ph:'Article title',span:1},{l:'Category',ph:'Tracking, pickups, billing…',span:1},{l:'Related service',ph:'Domestic parcel, consolidated…',span:1},{l:'Content owner',ph:'Responsible team member',span:1},{l:'Summary',ph:'Short description shown in search results',span:2}],submit:'Save draft',ok:'Article saved as a draft. Publish once the three languages are complete.'},
      note:'An article is only published when its English, Spanish and Simplified Chinese versions are complete.'
    },
    comp: {
      title:'Compliance dashboard', sub:'Document expirations, alerts and open reviews across the operation.',
      stats:[{k:'Expiring driver documents',v:'——',d:'Next 30 days'},{k:'Expiring vehicle documents',v:'——',d:'Next 30 days'},{k:'Missing business documents',v:'——',d:'Placeholder'},{k:'Restricted-item alerts',v:'——',d:'Placeholder'},{k:'High-risk shipments',v:'——',d:'Under review'},{k:'Open reviews',v:'——',d:'Placeholder'}],
      filters:['All','Next 7 days','Next 30 days','Expired','Incidents'],
      docs:{t:'Documents requiring attention',exp:true,cols:['Holder','Type','Document','Expires','Days left','Status'],rows:[
        {c:['R. Núñez · Driver','Driver','Commercial licence','2026-08-04','8'],st:'warn',pill:'Expiring'},
        {c:['Unit 214 · Van','Vehicle','Insurance policy','2026-07-30','3'],st:'bad',pill:'Critical'},
        {c:['Distribuidora Caribe','Business','Tax registration','—','—'],st:'bad',pill:'Missing'},
        {c:['A. Bello · Driver','Driver','Medical certificate','2026-09-12','47'],st:'ok',pill:'Valid'}]},
      reviews:{t:'Open reviews & incidents',cols:['Reference','Type','Opened','Assigned reviewer','Status'],rows:[
        {c:['CMP-2210','Restricted item','2026-07-22','C. Herrera'],st:'warn',pill:'Under review'},
        {c:['CMP-2204','Policy acknowledgment','2026-07-19','C. Herrera'],st:'info',pill:'Awaiting signature'},
        {c:['CMP-2199','Data request','2026-07-15','A. Peralta'],st:'warn',pill:'In progress'},
        {c:['CMP-2188','Compliance incident','2026-07-08','C. Herrera'],st:'neutral',pill:'Closed'}]},
      note:'Expiration alerts are generated from documents on file; a reviewer confirms every resolution.'
    },
    verify: {
      title:'Identity & business verification', sub:'Manual review of individual and business documentation with a full approval history.',
      stats:[{k:'Pending',v:'——',d:'Placeholder'},{k:'Under review',v:'——',d:'Placeholder'},{k:'Additional info required',v:'——',d:'Placeholder'},{k:'Expired',v:'——',d:'Needs resubmission'}],
      filters:['Not started','Pending','Under review','Additional information required','Approved','Rejected','Expired'],
      queue:{t:'Verification queue',exp:true,cols:['Applicant','Type','Submitted','Documents','Risk indicators','Reviewer','Status'],rows:[
        {c:['Distribuidora Caribe','Business','2026-07-21','4','1 · address mismatch','C. Herrera'],st:'warn',pill:'Under review'},
        {c:['Textiles Santiago','Business','2026-07-20','3','—','C. Herrera'],st:'info',pill:'Additional info required'},
        {c:['J. Medina','Individual','2026-07-19','2','—','—'],st:'neutral',pill:'Pending'},
        {c:['Retail Miami LLC','Business','2026-05-02','5','—','A. Peralta'],st:'bad',pill:'Expired'}]},
      panels:[{t:'Submitted documents',items:[{k:'Certificate of incorporation',v:'Received'},{k:'Tax registration',v:'Received'},{k:'Representative ID',v:'Received'},{k:'Proof of address',v:'Illegible'},{k:'Bank letter',v:'Not provided'}]},
        {t:'Risk indicators',items:[{k:'Address mismatch',v:'Detected'},{k:'Sanctions screening',v:'No match'},{k:'Previous rejections',v:'0'},{k:'Document expiration',v:'2027-03-14'}]},
        {t:'Approval history',items:[{k:'2026-07-21',v:'Submitted by customer'},{k:'2026-07-22',v:'Assigned to C. Herrera'},{k:'2026-07-23',v:'Additional information requested'},{k:'Decision',v:'Pending'}]}],
      form:{t:'Reviewer decision',fields:[{l:'Decision',ph:'Approve, request information or reject',span:1},{l:'Document expiration',ph:'YYYY-MM-DD',span:1},{l:'Reason shared with the applicant',ph:'Explain clearly what must be corrected or resubmitted',span:2}],submit:'Record decision',ok:'Decision recorded. The applicant will be notified with the stated reason.'},
      note:'Verification is completed by a human reviewer. Rejections always include a reason and allow resubmission.'
    },
    items: {
      title:'Restricted & prohibited items', sub:'Restrictions may vary by origin, destination, carrier and transport method.',
      filters:['All','United States','Puerto Rico','Dominican Republic','Air','Ocean'],
      list:{t:'Item categories',exp:true,cols:['Category','Origin','Destination','Service','Required documentation','Effective from','Status'],rows:[
        {c:['Lithium batteries','United States','Puerto Rico','Air','Safety data sheet','2026-01-15'],st:'warn',pill:'Approval required'},
        {c:['Aerosols','United States','Dominican Republic','Ocean','Dangerous goods declaration','2026-01-15'],st:'warn',pill:'Approval required'},
        {c:['Firearms & ammunition','Any','Any','Any','—','2025-11-01'],st:'bad',pill:'Prohibited'},
        {c:['Perishable food','United States','Puerto Rico','Air','Health certificate','2026-03-01'],st:'warn',pill:'Approval required'},
        {c:['Prescription medication','Any','Dominican Republic','Any','Prescription and import permit','2026-04-10'],st:'warn',pill:'Approval required'}]},
      toggles:{t:'Handling rules',items:[
        {k:'Show customer warning at quote',on:true},{k:'Require operations approval before pickup',on:true},
        {k:'Require documentation upload',on:true},{k:'Block automatic label creation',on:true},{k:'Allow exception by compliance reviewer',on:false}]},
      panels:[{t:'Internal handling instructions',items:[{k:'Lithium batteries',v:'Separate handling · label required'},{k:'Aerosols',v:'Ocean only · segregated pallet'},{k:'Perishable food',v:'Cold chain · priority route'},{k:'Prohibited items',v:'Do not accept at warehouse'}]}],
      hist:{t:'Version history',cols:['Version','Effective from','Owner','Markets','Status'],rows:[
        {c:['v2.4','2026-04-10','C. Herrera','US · PR · DO'],st:'ok',pill:'Published'},
        {c:['v2.3','2026-01-15','C. Herrera','US · PR · DO'],st:'neutral',pill:'Archived'}]},
      note:'Venezuela is not included: it remains listed as future expansion and accepts no shipments.'
    },
    risk: {
      title:'Risk review queue', sub:'Flagged records for human review. The system never accuses a customer of fraud.',
      stats:[{k:'Open reviews',v:'——',d:'Placeholder'},{k:'Escalated',v:'——',d:'Placeholder'},{k:'Cleared (month)',v:'——',d:'Placeholder'},{k:'Average review time',v:'—— h',d:'Placeholder'}],
      filters:['All','Shipments','Payments','Addresses','Declared value','Escalated'],
      queue:{t:'Flagged for review',exp:true,cols:['Reference','Type','Signal','Account','Account history','Reviewer','Status'],rows:[
        {c:['TR3-884120','Shipment','High declared value','Distribuidora Caribe','2 previous reviews','C. Herrera'],st:'warn',pill:'Under review'},
        {c:['TRX-77120','Payment','Repeated failed attempts','Distribuidora Caribe','—','C. Herrera'],st:'warn',pill:'Under review'},
        {c:['TR3-883712','Shipment','Repeated failed deliveries','Retail Miami LLC','1 previous review','—'],st:'neutral',pill:'Pending'},
        {c:['TR3-883411','Shipment','Address inconsistency','Textiles Santiago','—','A. Peralta'],st:'info',pill:'Escalated'},
        {c:['TR3-883540','Shipment','Restricted-item indicator','Cliente individual','—','C. Herrera'],st:'ok',pill:'Cleared'}]},
      panels:[{t:'Account risk history',items:[{k:'Account',v:'Distribuidora Caribe'},{k:'Reviews (12 months)',v:'——'},{k:'Cleared',v:'——'},{k:'Confirmed incidents',v:'——'},{k:'Current standing',v:'Active customer'}]},
        {t:'Assignment',items:[{k:'Assigned reviewer',v:'C. Herrera'},{k:'Opened',v:'2026-07-23'},{k:'Due',v:'2026-07-27'},{k:'Escalation level',v:'None'}]}],
      form:{t:'Review notes & decision',fields:[{l:'Decision',ph:'Clear, request information or escalate',span:1},{l:'Escalate to',ph:'Compliance reviewer, operations manager…',span:1},{l:'Review notes',ph:'Objective findings and verification steps performed',span:2}],submit:'Record review',ok:'Review recorded. Notes are stored in the immutable audit log.'},
      steps:{t:'Review flow',items:['Flagged','Reviewer assigned','Under review','Decision','Closed'],action:'Advance stage',ok:'Stage advanced and recorded in the audit log.'},
      note:'Signals are indicators for human review only; no account is blocked or accused automatically.'
    }
  };
})();
