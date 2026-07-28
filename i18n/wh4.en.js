// Exceptions, returns, dispatch & custody (155–162) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.wh4 = {
    shell: { portal:'Warehouse · exceptions & dispatch', account:'TR3SLOG · Warehouse management', signout:'Sign out', searchPh:'Scan or search package, dock, load or custody record',
      demo:'Placeholder figures', section:{exceptions:'Exceptions & holds',outbound:'Dispatch & custody'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{wmgr:'Warehouse manager',wsup:'Warehouse supervisor',recv:'Receiving clerk',invctl:'Inventory controller',picker:'Picker',packer:'Packer',disp:'Dispatcher',compliance:'Compliance reviewer',finance:'Finance',sysadmin:'System administrator'} },
    nav: { damaged:'Damaged goods', lost:'Lost or not located', hold:'Quarantine & holds', returns:'Returns to warehouse', dispatch:'Dispatch management', docks:'Dock management', loading:'Vehicle loading', custody:'Chain of custody' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the warehouse, zone or period to see results.',
      errorT:'The information could not be loaded', errorHint:'The warehouse service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Exceptions and dispatch are limited to authorized roles. Request access from a warehouse manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Movement history', auditNote:'Custody and exception records are immutable.',
      restricted:'Restricted to authorized roles' },
    damaged: {
      title:'Damaged goods', sub:'Damage reports with evidence, affected client and recommended action.',
      stats:[{k:'Open reports',v:'——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Placeholder'},{k:'With linked claim',v:'——',d:'Placeholder'},{k:'Estimated value',v:'$ ——',d:'Placeholder'}],
      filters:['All','On receipt','In storage','On handling','With claim','Pending disposition'],
      list:{t:'Damage reports',exp:true,cols:['Report','Item','Location','Damage type','Date','Reported by','Photos','Estimated value','Client','Recommended action','Claim','Status'],rows:[
        {c:['DMG-0412','PKG-88603','DMG-02','Crushed box','2026-07-27','C. Méndez','3','$ ——','Importadora RD','Inspect contents · assess claim','CLM-1048'],st:'warn',pill:'Under review'},
        {c:['DMG-0409','PKG-88399','DMG-02','Wet packaging','2026-07-26','R. Soto','2','$ ——','Retail Miami LLC','Repack · notify client','—'],st:'warn',pill:'Under review'},
        {c:['DMG-0404','SKU-3402','DMG-01','Broken seal','2026-07-24','L. Rosario','4','$ ——','Importadora RD','Quarantine · compliance review','CLM-1044'],st:'bad',pill:'Quarantined'},
        {c:['DMG-0398','PKG-88301','—','Handling damage','2026-07-20','M. Rivas','2','$ ——','Textiles Santiago','Compensation approved','CLM-1039'],st:'ok',pill:'Closed'}]},
      form:{t:'New damage report',fields:[{l:'Item',ph:'Package or SKU',span:1},{l:'Location',ph:'Where it was detected',span:1},{l:'Damage type',ph:'Crushed, wet, broken seal…',span:1},{l:'Estimated value',ph:'$ ——',span:1},{l:'Photos',ph:'Minimum 2 photos',span:1},{l:'Recommended action',ph:'Repack, quarantine, discard…',span:1},{l:'Description',ph:'What happened and when it was detected',span:2}],submit:'Create report',ok:'Damage report created with evidence. Disposition requires approval.'},
      panels:[{t:'Final disposition',items:[{k:'Repack',v:'Supervisor · client notified'},{k:'Return to client',v:'Client authorization'},{k:'Discard',v:'Client authorization and evidence'},{k:'Compensation',v:'Claim decision'},{k:'Approval',v:'Warehouse manager'}]}],
      note:'Damaged goods stay in the DMG zone with movements restricted until an approved disposition exists.'
    },
    lost: {
      title:'Lost or not located goods', sub:'Investigation from the last known scan, with areas searched and resolution.',
      stats:[{k:'Open investigations',v:'——',d:'Placeholder'},{k:'Located',v:'——',d:'Placeholder'},{k:'Escalated',v:'——',d:'Needs action'},{k:'With linked claim',v:'——',d:'Placeholder'}],
      filters:['All','Open','Searching','Located','Escalated','Closed'],
      list:{t:'Investigations',exp:true,cols:['Case','Item','Client','Last known location','Last scan','Responsible at last scan','Detected','Areas searched','Escalation','Claim','Status'],rows:[
        {c:['LST-0212','PKG-88604','Importadora RD','CN-0421 · deconsolidation','2026-07-26 17:40','C. Méndez','2026-07-27','REC · CON · B','Supervisor','—'],st:'bad',pill:'Searching'},
        {c:['LST-0209','SKU-4102','Textiles Santiago','B-05-02','2026-07-20 11:15','L. Rosario','2026-07-27','B · C','Supervisor','—'],st:'warn',pill:'Open'},
        {c:['LST-0204','PKG-88512','Distribuidora Caribe','B-04-14','2026-07-25 09:16','C. Méndez','2026-07-25','B','—','—'],st:'ok',pill:'Located'},
        {c:['LST-0198','PKG-88190','Retail Miami LLC','A-02-05','2026-07-10 14:20','R. Soto','2026-07-12','A · B · DSP','Manager','CLM-1035'],st:'neutral',pill:'Closed · claim'}]},
      form:{t:'Investigation · LST-0212',fields:[{l:'Areas searched',ph:'Zones and locations reviewed',span:2},{l:'Evidence reviewed',ph:'Scan log, camera, count sheets',span:2},{l:'Findings',ph:'Objective description of what was verified',span:2}],submit:'Save investigation',ok:'Investigation notes saved to the case record.'},
      panels:[{t:'Trace · PKG-88604',items:[{k:'Received',v:'2026-07-26 · CN-0421'},{k:'Last scan',v:'2026-07-26 17:40 · CON-02'},{k:'Expected next step',v:'Putaway'},{k:'Missing scan',v:'No putaway confirmation'},{k:'Camera review',v:'Requested'}]},
        {t:'Escalation & resolution',items:[{k:'Level 1',v:'Supervisor · 24 h'},{k:'Level 2',v:'Warehouse manager · 48 h'},{k:'Level 3',v:'Claim opened'},{k:'Client notice',v:'On escalation to level 2'},{k:'Resolution',v:'Located or claim'}]}],
      steps:{t:'Investigation flow',items:['Detected','Searching','Evidence reviewed','Escalated','Resolved'],action:'Advance investigation',ok:'Investigation advanced and recorded in the case history.'},
      note:'Investigations record facts and areas searched; they never assign blame to an employee without a formal review.'
    },
    hold: {
      title:'Quarantine & holds', sub:'Goods held by reason, with unauthorized movements blocked.',
      filters:['All','Damage','Incomplete documents','Restricted item','Customs review','Dispute','Security risk','Pending payment','Verification'],
      list:{t:'Held goods',exp:true,cols:['Item','Client','Location','Hold reason','Held since','Requested by','Release requires','Movements','Status'],rows:[
        {c:['UNP-0142','Unidentified','HLD-01','Verification required','2026-07-27','R. Soto','Owner confirmation','Blocked'],st:'warn',pill:'Held'},
        {c:['SKU-5008','Distribuidora Caribe','HLD-02','Restricted item','2026-07-24','C. Herrera','Compliance approval','Blocked'],st:'warn',pill:'Held'},
        {c:['SKU-3402','Importadora RD','DMG-01','Damage','2026-07-24','L. Rosario','Claim decision','Blocked'],st:'bad',pill:'Quarantined'},
        {c:['PKG-88477','Retail Miami LLC','HLD-01','Pending payment','2026-07-22','A. Peralta','Finance release','Blocked'],st:'info',pill:'Held'},
        {c:['PKG-88355','Textiles Santiago','HLD-02','Customs review','2026-07-18','C. Herrera','Customs clearance','Blocked'],st:'info',pill:'Held'}]},
      form:{t:'Hold or release',fields:[{l:'Item',ph:'Package or SKU',span:1},{l:'Action',ph:'Hold or release',span:1},{l:'Reason',ph:'Required · category and detail',span:2},{l:'Authorized by',ph:'Role that authorizes the release',span:2}],submit:'Record action',ok:'Action recorded. Movements update only after authorization.'},
      panels:[{t:'Blocking rules',items:[{k:'Picking',v:'Blocked'},{k:'Transfer',v:'Blocked'},{k:'Dispatch',v:'Blocked'},{k:'Relocation inside the hold zone',v:'Allowed with authorization'},{k:'Every attempt',v:'Recorded in the audit log'}]},
        {t:'Release by reason',items:[{k:'Damage',v:'Claim decision'},{k:'Restricted item',v:'Compliance reviewer'},{k:'Customs review',v:'Customs clearance'},{k:'Pending payment',v:'Finance'},{k:'Security risk',v:'Manager and compliance'}]}],
      note:'A blocked movement cannot be forced: the attempt is recorded and an authorization is required.'
    },
    returns: {
      title:'Returns to warehouse', sub:'Reason, condition on arrival, inspection and final route for the goods.',
      stats:[{k:'Returns today',v:'——',d:'Placeholder'},{k:'Awaiting inspection',v:'——',d:'Placeholder'},{k:'To relocate',v:'——',d:'Placeholder'},{k:'To discard',v:'——',d:'Needs approval'}],
      filters:['All','Failed delivery','Recipient refused','Address error','Customer return','Damaged','Awaiting inspection'],
      list:{t:'Returns',exp:true,cols:['Return','Shipment','Client','Reason','Arrival','Condition','Photos','Inspection','Action','Owner','Status'],rows:[
        {c:['RET-1120','TR3-883540','Individual customer','Failed delivery','2026-07-27','Good','2','Complete','Relocate · reship','R. Soto'],st:'ok',pill:'To reship'},
        {c:['RET-1118','TR3-883712','Retail Miami LLC','Recipient refused','2026-07-27','Damaged packaging','3','Complete','Repack · notify client','R. Soto'],st:'warn',pill:'To repack'},
        {c:['RET-1115','TR3-883411','Textiles Santiago','Address error','2026-07-26','Good','1','Pending','Relocate','—'],st:'info',pill:'Awaiting inspection'},
        {c:['RET-1109','TR3-883190','Distribuidora Caribe','Customer return','2026-07-24','Broken','4','Complete','Discard · client authorization','C. Méndez'],st:'bad',pill:'Awaiting authorization'}]},
      form:{t:'Return processing · RET-1118',fields:[{l:'Condition on arrival',ph:'Good, damaged packaging, broken…',span:1},{l:'Inspection result',ph:'Approved, repack, discard…',span:1},{l:'New location',ph:'A-01-05',span:1},{l:'Action',ph:'Relocate, reship, refund, discard',span:1},{l:'Notes',ph:'What was verified and what was decided',span:2}],submit:'Record processing',ok:'Return processed and recorded in the movement history.'},
      panels:[{t:'Available actions',items:[{k:'Relocate',v:'Back to storage'},{k:'Reship',v:'New shipment for the client'},{k:'Repack',v:'Charged as a service'},{k:'Refund',v:'Finance decision'},{k:'Discard',v:'Client authorization required'}]}],
      note:'A return only enters available inventory after inspection; without inspection it stays in the returns area.'
    },
    dispatch: {
      title:'Dispatch management', sub:'Ready orders assigned to routes, with load scanning and departure confirmation.',
      stats:[{k:'Ready to dispatch',v:'——',d:'Placeholder'},{k:'Loading',v:'——',d:'Placeholder'},{k:'Departed today',v:'——',d:'Placeholder'},{k:'Incidents',v:'——',d:'Needs action'}],
      filters:['All','Ready','Assigned','Loading','Departed','With incident'],
      list:{t:'Dispatches',exp:true,cols:['Dispatch','Route','Vehicle','Driver','Scheduled','Dock','Orders','Documents','Load scan','Owner','Status'],rows:[
        {c:['DSP-3312','RT-4419','Van 214','R. Núñez','08:00','Dock 4','——','Complete','—— of ——','M. Rivas'],st:'info',pill:'Loading'},
        {c:['DSP-3310','RT-4420','Van 208','A. Bello','08:30','Dock 5','——','Complete','Complete','M. Rivas'],st:'ok',pill:'Departed'},
        {c:['DSP-3308','RT-4421','Partner','Última Milla PR','09:00','Dock 6','——','Pending','—','—'],st:'warn',pill:'Awaiting documents'},
        {c:['DSP-3305','TRF-2210','TRK-08','Caribe Freight Lines','06:30','Dock 4','—— pallets','Complete','Complete','C. Méndez'],st:'ok',pill:'Departed'}]},
      scan:{t:'Load scan',hint:'Scan each package before closing the vehicle',ph:'Scan package or pallet',action:'Confirm load',ok:'Item loaded',okLabel:'Loaded',failLabel:'Not on this route',empty:'Scan an item first.',now:'just now',
        recent:[{code:'PKG-88601',at:'07:52',ok:true},{code:'PLT-0410',at:'07:50',ok:true},{code:'PKG-88477',at:'07:48',ok:false}]},
      panels:[{t:'Departure confirmation',items:[{k:'Items scanned',v:'—— of ——'},{k:'Total weight',v:'—— lbs'},{k:'Driver confirmation',v:'Pending'},{k:'Supervisor confirmation',v:'Pending'},{k:'Departure time',v:'—'}]},
        {t:'Incidents',items:[{k:'DSP-3308',v:'Documents pending'},{k:'PKG-88477',v:'Held · pending payment'},{k:'Effect',v:'Package excluded from the load'},{k:'Owner',v:'Dispatcher'}]}],
      steps:{t:'Dispatch flow',items:['Orders ready','Route assigned','Loading','Confirmed by driver and supervisor','Departed'],action:'Advance dispatch',ok:'Dispatch advanced and recorded in the movement history.'},
      note:'A vehicle cannot be marked as departed without complete documents and both confirmations recorded.'
    },
    docks: {
      title:'Dock management', sub:'Dock booking, arrival control and loading or unloading times.',
      filters:['All','Free','Reserved','Loading','Unloading','With incident'],
      list:{t:'Docks',exp:true,cols:['Dock','Type','Booking','Vehicle','Carrier','Arrival','Start','End','Wait time','Incidents','Status'],rows:[
        {c:['Dock 1','Unloading','07:00 – 08:00','TRK-08','Caribe Freight Lines','07:05','07:12','08:02','7 min','—'],st:'ok',pill:'Completed'},
        {c:['Dock 2','Unloading','08:00 – 09:00','—','Antillas Air Cargo','08:05','—','—','—— min','Late arrival'],st:'warn',pill:'Waiting'},
        {c:['Dock 4','Loading','07:30 – 08:30','Van 214','Own fleet','07:28','07:40','—','12 min','—'],st:'info',pill:'Loading'},
        {c:['Dock 5','Loading','08:00 – 09:00','Van 208','Own fleet','07:55','08:05','08:35','10 min','—'],st:'ok',pill:'Completed'},
        {c:['Dock 6','Loading','09:00 – 10:00','—','Última Milla PR','—','—','—','—','—'],st:'neutral',pill:'Reserved'}]},
      form:{t:'New booking',fields:[{l:'Dock',ph:'Dock 3',span:1},{l:'Type',ph:'Loading or unloading',span:1},{l:'Time slot',ph:'09:00 – 10:00',span:1},{l:'Vehicle',ph:'Plate or unit',span:1},{l:'Carrier',ph:'Carrier name',span:1},{l:'Reference',ph:'Dispatch, receipt or transfer',span:1}],submit:'Book dock',ok:'Dock booked for the selected time slot.'},
      panels:[{t:'Times',items:[{k:'Average wait',v:'—— min'},{k:'Average unloading',v:'—— min'},{k:'Average loading',v:'—— min'},{k:'Late arrivals today',v:'——'},{k:'Recorded incidents',v:'——'}]}],
      note:'A vehicle without a booking is queued and recorded as an unplanned arrival.'
    },
    loading: {
      title:'Vehicle loading', sub:'Load order by capacity with scan verification and dual confirmation.',
      scan:{t:'Verify load by scan',hint:'Scan in the suggested load order',ph:'Scan package or pallet',action:'Confirm item',ok:'Item verified',okLabel:'Verified',failLabel:'Out of order',empty:'Scan an item first.',now:'just now',
        recent:[{code:'PLT-0410',at:'07:41',ok:true},{code:'PKG-88601',at:'07:43',ok:true},{code:'PKG-88602',at:'07:44',ok:false}]},
      list:{t:'Load · route RT-4419',exp:true,cols:['Order','Item','Client','Stop','Weight','Position','Verified','Difference','Status'],rows:[
        {c:['1','PLT-0410','Importadora RD','Last stop','—— lbs','Front','Yes','—'],st:'ok',pill:'Loaded'},
        {c:['2','PKG-88601','Distribuidora Caribe','Stop 12','—— lbs','Middle','Yes','—'],st:'ok',pill:'Loaded'},
        {c:['3','PKG-88602','Distribuidora Caribe','Stop 3','—— lbs','Rear','No','Out of order'],st:'warn',pill:'To review'},
        {c:['4','PKG-88605','Retail Miami LLC','Stop 1','—— lbs','Rear','No','—'],st:'neutral',pill:'Pending'}]},
      panels:[{t:'Capacity',items:[{k:'Vehicle',v:'Van 214'},{k:'Weight capacity',v:'—— lbs'},{k:'Loaded weight',v:'—— lbs'},{k:'Volume used',v:'—— %'},{k:'Stops',v:'18'}]},
        {t:'Confirmations',items:[{k:'Load order',v:'Last stop loads first'},{k:'Driver confirmation',v:'Pending'},{k:'Supervisor confirmation',v:'Pending'},{k:'Departure time',v:'—'},{k:'Differences',v:'1 item out of order'}]}],
      steps:{t:'Loading flow',items:['Load prepared','Verified by scan','Driver confirms','Supervisor confirms','Departed'],action:'Advance loading',ok:'Loading advanced and recorded in the movement history.'},
      note:'Load order follows the route in reverse so the first stop is the last item loaded; deviations are recorded.'
    },
    custody: {
      title:'Chain of custody', sub:'Who handed over, who received, when, where and in what condition. Never editable.',
      filters:['All','Receiving','Storage','Picking','Dispatch','Transfers','Returns'],
      list:{t:'Custody records',exp:true,cols:['Record','Item','Action','Handed over by','Received by','Date and time','Location','Condition','Signature','Photo','Device','Event reference'],rows:[
        {c:['CUS-9921','PKG-88601','Loading','C. Méndez','R. Núñez','2026-07-27 07:43','Dock 4','Good','Captured','1','SC-04','DSP-3312'],st:'ok',pill:'Recorded'},
        {c:['CUS-9918','PKG-88512','Putaway','R. Soto','C. Méndez','2026-07-27 09:16','B-04-14','Good','Captured','1','SC-04','RCV-7712'],st:'ok',pill:'Recorded'},
        {c:['CUS-9914','PKG-88603','Damage transfer','C. Méndez','L. Rosario','2026-07-27 10:05','DMG-02','Crushed box','Captured','3','SC-02','DMG-0412'],st:'warn',pill:'Recorded'},
        {c:['CUS-9908','PLT-0407','Dispatch','C. Méndez','M. Rivas','2026-07-26 16:40','Dock 5','Sealed','Captured','2','SC-01','DSP-3301'],st:'ok',pill:'Recorded'}]},
      panels:[{t:'What every record contains',items:[{k:'People',v:'Who handed over and who received'},{k:'Time',v:'Date and time from the device'},{k:'Place',v:'Location or dock'},{k:'Condition',v:'Description and photo'},{k:'Evidence',v:'Signature and device reference'}]},
        {t:'Immutability',items:[{k:'Editing',v:'Not possible for any role'},{k:'Correction',v:'New record referencing the previous one'},{k:'Export',v:'Audited'},{k:'Retention',v:'Per jurisdiction'},{k:'Access',v:'Authorized roles only'}]}],
      note:'The chain of custody is append-only: corrections are added as new records that reference the original.'
    }
  };
})();
