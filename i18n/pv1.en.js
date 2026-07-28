// GPS tracking authorization & driver privacy (221–228) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.pv1 = {
    shell: { portal:'Privacy · GPS tracking', account:'TR3SLOG · Privacy & security', signout:'Sign out', searchPh:'Search driver, route, session or device',
      demo:'Placeholder figures', section:{overview:'Overview & authorization',driver:'Driver experience'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{privadm:'Privacy administrator',secadm:'Security administrator',compliance:'Compliance reviewer',orgowner:'Organization owner',ops:'Operations manager',disp:'Dispatcher',support:'Customer support',clientadm:'Client administrator',driver:'Driver',auditor:'Auditor',sysadmin:'System administrator'} },
    nav: { pdash:'Privacy dashboard', auth:'Tracking authorization', startstop:'Start & end tracking', indicator:'Active tracking indicator', perms:'Device permissions', consent:'Consent & notice', prefs:'Driver privacy preferences', history:'Personal tracking history' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the organization, driver or date to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Positions are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Location data follows least-privilege access. Request access from a privacy administrator.',
      required:'Please complete the required fields.', exported:'Export prepared with an expiring encrypted link.',
      auditT:'Access history', auditNote:'Location access history is immutable.',
      restricted:'Restricted to authorized roles' },
    pdash: {
      title:'Privacy & security dashboard', sub:'Tracking activity, access to location data and privacy workload.',
      stats:[{k:'Active GPS tracking',v:'——',d:'Authorized sessions'},{k:'Drivers being tracked',v:'——',d:'Now'},{k:'Authorized routes',v:'——',d:'Today'},{k:'Sessions outside hours',v:'——',d:'Needs review'},{k:'Unauthorized access attempts',v:'——',d:'Needs action'},{k:'Locations queried',v:'——',d:'Last 24 h'}],
      filters:['All organizations','Distribuidora Caribe','Retail Miami LLC','Today','This week','High risk'],
      alerts:{t:'Security alerts',exp:true,cols:['Alert','Type','User or driver','Organization','Detected','Risk','Recommended action','Status'],rows:[
        {c:['Tracking active after route end','Tracking','R. Núñez','TR3SLOG','09:41','High','End session and review device'],st:'bad',pill:'Open'},
        {c:['Bulk location query','Access','support · M. Solano','TR3SLOG','09:20','Medium','Verify reason with the agent'],st:'warn',pill:'Investigating'},
        {c:['Access from unknown device','Session','disp · J. Rivas','TR3SLOG','08:55','Medium','Require MFA and register device'],st:'warn',pill:'Investigating'},
        {c:['Cross-organization query blocked','Access','clientadm · M. Batista','Distribuidora Caribe','08:10','Low','No action · attempt blocked'],st:'ok',pill:'Blocked'}]},
      posture:{t:'Privacy posture',cols:['Control','State','Coverage','Last review'],rows:[
        {c:['Encryption in transit','TLS enforced','All endpoints','2026-07-20'],st:'ok',pill:'Compliant'},
        {c:['Encryption at rest','Key-managed','GPS · addresses · evidence','2026-07-20'],st:'ok',pill:'Compliant'},
        {c:['Retention policies','Configured','All organizations','2026-07-15'],st:'ok',pill:'Compliant'},
        {c:['Data pending deletion','—— records','Due in 7 days','2026-07-27'],st:'warn',pill:'Scheduled'},
        {c:['Open privacy requests','——','Access · deletion','2026-07-27'],st:'warn',pill:'In progress'},
        {c:['Open incidents','——','Location exposure','2026-07-26'],st:'bad',pill:'Open'}]},
      note:'Counts come from the access and session logs; no GPS coordinate is displayed on this dashboard.'
    },
    auth: {
      title:'GPS tracking authorization', sub:'Tracking can only start with an authorized route and an active shift.',
      stats:[{k:'Active authorizations',v:'——',d:'Now'},{k:'Awaiting approval',v:'——',d:'Placeholder'},{k:'Expiring in 1 h',v:'——',d:'Needs action'},{k:'Revoked today',v:'——',d:'Placeholder'}],
      filters:['All','Pending','Authorized','Active','Paused','Ended','Revoked','Expired'],
      list:{t:'Authorizations',exp:true,cols:['Authorization','Driver','Vehicle','Route','Authorized shift','Start','End','Organization','Purpose','Authorized by','Approved','Status'],rows:[
        {c:['GA-4412','R. Núñez','Van 214','RT-4419','06:00 – 14:00','07:40','—','TR3SLOG','Delivery route','J. Rivas','2026-07-27 06:05'],st:'ok',pill:'Active'},
        {c:['GA-4410','A. Bello','Van 208','RT-4420','08:00 – 16:00','08:05','—','TR3SLOG','Delivery route','J. Rivas','2026-07-27 07:50'],st:'ok',pill:'Active'},
        {c:['GA-4407','L. Ortega','—','—','—','—','—','TR3SLOG','No route assigned','—','—'],st:'neutral',pill:'Pending'},
        {c:['GA-4402','M. Peña','Van 210','RT-4415','06:00 – 14:00','06:10','13:55','TR3SLOG','Delivery route','J. Rivas','2026-07-26'],st:'info',pill:'Ended'},
        {c:['GA-4398','R. Núñez','Van 214','RT-4408','06:00 – 14:00','06:05','09:30','TR3SLOG','Route reassigned','J. Rivas','2026-07-26'],st:'bad',pill:'Revoked'}]},
      toggles:{t:'Blocking rules',items:[
        {k:'Block tracking without an assigned route',on:true},{k:'Block tracking before the shift starts',on:true},
        {k:'Block tracking when the driver is unavailable',on:true},{k:'End tracking when the authorization expires',on:true},
        {k:'End tracking when the driver closes the shift',on:true},{k:'Block positions from unregistered devices',on:true}]},
      panels:[{t:'What every authorization records',items:[{k:'Purpose',v:'Why tracking is needed'},{k:'Scope',v:'Route, shift and vehicle'},{k:'Authorizer',v:'Named user and timestamp'},{k:'Expiry',v:'End of the authorized shift'},{k:'Revocation',v:'Reason and time recorded'}]}],
      note:'No continuous tracking starts without an authorization: without a route, shift or registered device, positions are rejected.'
    },
    startstop: {
      title:'Start & end tracking', sub:'Driver-initiated start with checks, and an end that always records a reason.',
      steps:{t:'Start flow',items:['Shift confirmed','Route assigned','Permissions verified','Driver confirms','Tracking active'],action:'Advance flow',ok:'Flow advanced and recorded in the session history.'},
      checks:{t:'Pre-start checks',cols:['Check','Result','Detail'],rows:[
        {c:['Active shift','Passed','06:00 – 14:00'],st:'ok',pill:'OK'},
        {c:['Assigned route','Passed','RT-4419 · 18 stops'],st:'ok',pill:'OK'},
        {c:['Assigned vehicle','Passed','Van 214'],st:'ok',pill:'OK'},
        {c:['Location permission','Passed','Precise · background allowed'],st:'ok',pill:'OK'},
        {c:['Registered device','Passed','Android · DEV-0412'],st:'ok',pill:'OK'},
        {c:['Driver confirmation','Passed','07:40'],st:'ok',pill:'OK'},
        {c:['Connection','Degraded','Intermittent · queued positions'],st:'warn',pill:'Warning'}]},
      list:{t:'Recent sessions',exp:true,cols:['Session','Driver','Route','Device','Started by','Start','Start location','End','End reason','End location','Status'],rows:[
        {c:['GS-8812','R. Núñez','RT-4419','DEV-0412','Driver','07:40','Miami hub','—','—','—'],st:'ok',pill:'Active'},
        {c:['GS-8810','A. Bello','RT-4420','DEV-0408','Driver','08:05','Miami hub','—','—','—'],st:'ok',pill:'Active'},
        {c:['GS-8804','M. Peña','RT-4415','DEV-0410','Driver','06:10','Santo Domingo','13:55','Route completed','Santo Domingo'],st:'info',pill:'Ended'},
        {c:['GS-8798','R. Núñez','RT-4408','DEV-0412','Driver','06:05','Miami hub','09:30','Shift closed by driver','Doral'],st:'info',pill:'Ended'},
        {c:['GS-8790','L. Ortega','RT-4402','DEV-0415','Dispatcher','06:00','Santo Domingo','12:40','Authorization revoked','Santiago'],st:'bad',pill:'Revoked'}]},
      note:'Every session records who started it, from which device, with which route, and why it ended — with start and end locations only.'
    },
    indicator: {
      title:'Active tracking indicator', sub:'Permanently visible in the driver app while tracking is active.',
      panels:[{t:'Indicator content',items:[{k:'English',v:'GPS Tracking Active'},{k:'Spanish',v:'Rastreo GPS activo'},{k:'Simplified Chinese',v:'GPS 跟踪已启用'},{k:'Start time',v:'07:40'},{k:'Active route',v:'RT-4419'},{k:'Last update',v:'2 minutes ago'}],},
        {t:'Signal & precision',items:[{k:'Signal',v:'Good'},{k:'Precision level',v:'Precise'},{k:'Update frequency',v:'Every —— seconds'},{k:'Queued positions',v:'——'},{k:'Actions',v:'View details · end route when allowed'}]}],
      rules:{t:'Placement rules',cols:['Rule','Requirement'],rows:[
        {c:['Visibility','Always visible while tracking is active'],st:'ok',pill:'Enforced'},
        {c:['Location in the app','Fixed bar on every screen'],st:'ok',pill:'Enforced'},
        {c:['Hidden in settings','Not allowed'],st:'ok',pill:'Enforced'},
        {c:['Dismissible by the driver','Not allowed while active'],st:'ok',pill:'Enforced'},
        {c:['End route action','Visible when the shift allows it'],st:'ok',pill:'Enforced'},
        {c:['Languages','EN · ES · ZH complete'],st:'ok',pill:'Enforced'}]},
      note:'The indicator can never be hidden inside settings or a secondary menu while tracking is active.'
    },
    perms: {
      title:'Device permission status', sub:'What the app can and cannot do on each registered device.',
      stats:[{k:'Devices with precise location',v:'——',d:'Placeholder'},{k:'Approximate only',v:'——',d:'Needs action'},{k:'Background denied',v:'——',d:'Needs action'},{k:'Unrecognized devices',v:'——',d:'Blocked'}],
      filters:['All','Precise','Approximate','Permission denied','GPS off','Battery saver','Unrecognized'],
      list:{t:'Devices',exp:true,cols:['Device','Driver','OS','App version','Location','Precision','Background','GPS','Internet','Battery saver','Last update','Status'],rows:[
        {c:['DEV-0412','R. Núñez','Android 15','4.2.1','Allowed','Precise','Allowed','On','Online','Off','2 min ago'],st:'ok',pill:'Ready'},
        {c:['DEV-0408','A. Bello','Android 14','4.2.1','Allowed','Precise','Allowed','On','Online','On','3 min ago'],st:'warn',pill:'Battery saver on'},
        {c:['DEV-0410','M. Peña','iOS 18','4.2.0','Allowed','Approximate','Denied','On','Online','Off','2026-07-26'],st:'bad',pill:'Approximate only'},
        {c:['DEV-0415','L. Ortega','Android 13','4.1.8','Denied','—','Denied','Off','Online','Off','2026-07-26'],st:'bad',pill:'Permission denied'},
        {c:['DEV-0420','—','Android 15','4.2.1','—','—','—','—','—','—','—'],st:'neutral',pill:'Unrecognized · blocked'}]},
      panels:[{t:'Alerts and effects',items:[{k:'Permission denied',v:'Tracking cannot start'},{k:'Approximate only',v:'Route guidance limited · dispatcher notified'},{k:'GPS off',v:'Session paused until restored'},{k:'Background denied',v:'Positions stop when the app is closed'},{k:'Unrecognized device',v:'Positions rejected'}]}],
      note:'Positions from unregistered devices are rejected; the driver must complete device verification first.'
    },
    consent: {
      title:'Tracking consent & notice', sub:'What is collected, who can see it and for how long — available to the driver at any time.',
      panels:[{t:'Current notice · v3',items:[{k:'Purpose',v:'Route operation, delivery evidence and safety'},{k:'Authorized hours',v:'Assigned shift only'},{k:'Data collected',v:'Position during the route, device state, timestamps'},{k:'Who can view it',v:'Dispatcher, operations manager, compliance'},{k:'Retention',v:'Per organization policy'},{k:'Rights',v:'Access, correction, complaint channel'}]},
        {t:'Acceptance',items:[{k:'Version',v:'v3 · effective 2026-06-01'},{k:'Accepted on',v:'2026-06-03'},{k:'Languages',v:'EN · ES · ZH'},{k:'Channel to report issues',v:'privacy@placeholder.com'},{k:'Consultable',v:'Any time from the driver app'}]}],
      list:{t:'Consent history',exp:true,cols:['Driver','Notice version','Language','Accepted on','Method','Evidence','Status'],rows:[
        {c:['R. Núñez','v3','ES','2026-06-03','In-app','Signed record'],st:'ok',pill:'Current'},
        {c:['A. Bello','v3','ES','2026-06-04','In-app','Signed record'],st:'ok',pill:'Current'},
        {c:['M. Peña','v2','ES','2026-02-11','In-app','Signed record'],st:'warn',pill:'Update pending'},
        {c:['L. Ortega','v3','EN','2026-06-10','In-app','Signed record'],st:'ok',pill:'Current'}]},
      note:'Accepting the notice never replaces the technical controls: tracking still requires an authorization, a route and an active shift.'
    },
    prefs: {
      title:'Driver privacy preferences', sub:'What the driver can see and request about their own data.',
      panels:[{t:'My tracking',items:[{k:'Current state',v:'Active · route RT-4419'},{k:'Authorized hours',v:'06:00 – 14:00'},{k:'Authorized devices',v:'DEV-0412'},{k:'Retained location data',v:'—— sessions'},{k:'Applicable retention',v:'Per organization policy'}]},
        {t:'My requests',items:[{k:'Access request',v:'Available'},{k:'Correction request',v:'Available'},{k:'Deletion request',v:'Available · subject to retention obligations'},{k:'Consents',v:'Notice v3 accepted'},{k:'Privacy notices',v:'Always consultable'}]}],
      list:{t:'My requests',exp:true,cols:['Request','Type','Submitted','Period requested','Reviewer','Due date','Status'],rows:[
        {c:['DR-1120','Access','2026-07-20','June 2026','Privacy administrator','2026-08-04'],st:'warn',pill:'In progress'},
        {c:['DR-1112','Correction','2026-07-02','Shift 2026-06-28','Operations manager','2026-07-16'],st:'ok',pill:'Completed'},
        {c:['DR-1105','Deletion','2026-06-15','Before 2026-01-01','Privacy administrator','2026-06-30'],st:'info',pill:'Partially approved'}]},
      note:'A driver cannot unilaterally delete operational records that are subject to legitimate retention; those requests are reviewed and answered with reasons.'
    },
    history: {
      title:'Personal tracking history', sub:'Sessions the driver can review, without exposing exact coordinates.',
      stats:[{k:'Sessions this month',v:'——',d:'Placeholder'},{k:'Hours tracked',v:'—— h',d:'Placeholder'},{k:'Retained points',v:'——',d:'Placeholder'},{k:'Next deletion',v:'2026-08-15',d:'Per policy'}],
      filters:['This week','This month','Last 3 months','By route','By vehicle'],
      list:{t:'My sessions',exp:true,cols:['Date','Route','Start','End','Duration','Vehicle','Organization','Purpose','Authorized by','GPS points retained','Scheduled deletion','Status'],rows:[
        {c:['2026-07-27','RT-4419','07:40','—','—','Van 214','TR3SLOG','Delivery route','J. Rivas','——','2026-08-27'],st:'ok',pill:'Active'},
        {c:['2026-07-26','RT-4408','06:05','09:30','3 h 25 min','Van 214','TR3SLOG','Route reassigned','J. Rivas','——','2026-08-26'],st:'info',pill:'Ended'},
        {c:['2026-07-25','RT-4401','06:00','14:02','8 h 2 min','Van 214','TR3SLOG','Delivery route','J. Rivas','——','2026-08-25'],st:'info',pill:'Ended'},
        {c:['2026-07-24','RT-4396','06:02','13:48','7 h 46 min','Van 214','TR3SLOG','Delivery route','J. Rivas','——','2026-08-24'],st:'info',pill:'Ended'},
        {c:['2026-06-30','RT-4310','06:00','14:00','8 h','Van 214','TR3SLOG','Delivery route','J. Rivas','——','2026-07-30'],st:'warn',pill:'Deletion scheduled'}]},
      note:'This view shows sessions, durations and retention dates — not exact coordinates; detailed positions require an authorized role and a recorded reason.'
    }
  };
})();
