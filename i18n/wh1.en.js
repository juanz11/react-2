// Warehouse setup & inbound (131–138) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.wh1 = {
    shell: { portal:'Warehouse · inbound', account:'TR3SLOG · Warehouse management', signout:'Sign out', searchPh:'Scan or search tracking, SKU, location or order',
      demo:'Placeholder figures', section:{setup:'Warehouse setup',inbound:'Inbound & putaway'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{wmgr:'Warehouse manager',wsup:'Warehouse supervisor',recv:'Receiving clerk',invctl:'Inventory controller',picker:'Picker',packer:'Packer',disp:'Dispatcher',compliance:'Compliance reviewer',finance:'Finance',sysadmin:'System administrator'} },
    nav: { wdash:'Warehouse dashboard', whs:'Warehouses', layout:'Layout & map', recv:'Goods receipt', unplanned:'Unplanned receipt', inspect:'Inspection', labels:'Labelling', putaway:'Putaway & storage' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the warehouse, zone or date to see results.',
      errorT:'The information could not be loaded', errorHint:'The warehouse service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Warehouse operations are limited to authorized roles. Request access from a warehouse manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Movement history', auditNote:'Movement and custody records are immutable.',
      restricted:'Restricted to authorized roles' },
    wdash: {
      title:'Warehouse dashboard', sub:'Inbound, storage and outbound status for the selected warehouse and shift.',
      stats:[{k:'Goods received today',v:'——',d:'Placeholder'},{k:'Orders to process',v:'——',d:'Placeholder'},{k:'Packages in storage',v:'——',d:'Placeholder'},{k:'Ready to dispatch',v:'——',d:'Placeholder'},{k:'Open incidents',v:'——',d:'Needs action'},{k:'Capacity used',v:'—— %',d:'Placeholder'}],
      filters:['Miami hub','San Juan hub','Santo Domingo','Today','Shift A','Shift B'],
      flow:{t:'Inbound and outbound today',exp:true,cols:['Hour','Receipts','Units stored','Picks','Orders packed','Dispatches','Productivity','Shift'],rows:[
        {c:['06:00 – 10:00','——','——','——','——','——','—— / h','A']},
        {c:['10:00 – 14:00','——','——','——','——','——','—— / h','A']},
        {c:['14:00 – 18:00','——','——','——','——','——','—— / h','B']},
        {c:['18:00 – 22:00','——','——','——','——','——','—— / h','B']}]},
      alerts:{t:'Operational alerts',cols:['Alert','Type','Location','Detected','Owner','Status'],rows:[
        {c:['Zone C above 90 % capacity','Space','Miami · C','09:10','Supervisor'],st:'bad',pill:'Critical'},
        {c:['4 items expiring in 15 days','Inventory','Miami · D2','08:40','Inventory controller'],st:'warn',pill:'Attention'},
        {c:['Unplanned receipt pending review','Receiving','Miami · Dock 2','08:05','Receiving clerk'],st:'warn',pill:'Attention'},
        {c:['1 package not located','Inventory','Miami · B4','07:30','Inventory controller'],st:'bad',pill:'Investigating'}]},
      note:'Figures are placeholders until warehouse scanning data is connected; no simulated data is presented as real inventory.'
    },
    whs: {
      title:'Warehouse management', sub:'Facilities, hours, capacity, internal zones and available services.',
      filters:['All','Active','Inactive','United States','Puerto Rico','Dominican Republic'],
      list:{t:'Warehouses',exp:true,cols:['Warehouse','Address','Hours','Manager','Capacity','Zones','Services','Markets & routes','Contact','Status'],rows:[
        {c:['Miami hub · MIA-W1','1234 Logistics Way, Miami, FL','Mon–Sat 06:00–22:00','C. Méndez','—— pallets','6','Receipt · storage · consolidation · dispatch','US · MIA-01 · MIA-02','Recorded'],st:'ok',pill:'Active'},
        {c:['San Juan hub · SJU-W1','San Juan, PR','Mon–Fri 07:00–19:00','R. Vega','—— pallets','4','Receipt · storage · dispatch','PR · SJU-01 · SJU-02','Recorded'],st:'ok',pill:'Active'},
        {c:['Santo Domingo · SDQ-W1','Santo Domingo, DO','Mon–Fri 07:00–18:00','L. Peña','—— pallets','3','Receipt · dispatch','DO · SDQ-01','Recorded'],st:'ok',pill:'Active'},
        {c:['Santiago · SDQ-W2','Santiago, DO','—','—','—— pallets','2','—','DO · SDQ-02','Recorded'],st:'neutral',pill:'Inactive'}]},
      form:{t:'Warehouse details',fields:[{l:'Name and code',ph:'Miami hub · MIA-W1',span:1},{l:'Manager',ph:'Responsible person',span:1},{l:'Address',ph:'Street, city, state, postal code',span:2},{l:'Operating hours',ph:'Mon–Sat 06:00–22:00',span:1},{l:'Total capacity',ph:'—— pallets',span:1},{l:'Contact',ph:'Phone and email',span:2}],submit:'Save warehouse',ok:'Warehouse saved. Zones can be configured in Layout & map.'},
      toggles:{t:'Available services',items:[
        {k:'Goods receipt',on:true},{k:'Storage',on:true},{k:'Consolidation',on:true},{k:'Packing',on:true},
        {k:'Dispatch',on:true},{k:'Returns processing',on:true},{k:'Temperature-controlled storage',on:false}]},
      note:'Deactivating a warehouse blocks new receipts but keeps its history and inventory records visible.'
    },
    layout: {
      title:'Warehouse layout & map', sub:'Zones and positions with capacity, allowed goods and current occupancy.',
      map:{t:'Miami hub · MIA-W1',legend:['Below 70 %','70 – 90 %','Above 90 %'],zones:[
        {code:'REC',n:'Receiving area',pct:45,meta:'Dock 1–3 · any goods'},
        {code:'INS',n:'Inspection',pct:60,meta:'4 stations'},
        {code:'A',n:'Racking A · light',pct:72,meta:'—— positions · max 40 lbs'},
        {code:'B',n:'Racking B · standard',pct:88,meta:'—— positions · max 120 lbs'},
        {code:'C',n:'Racking C · heavy',pct:93,meta:'—— positions · max 900 lbs'},
        {code:'D',n:'Cold chain D',pct:38,meta:'2–8 °C · restricted access'},
        {code:'PCK',n:'Picking & packing',pct:55,meta:'6 stations'},
        {code:'CON',n:'Consolidation',pct:67,meta:'—— pallet spots'},
        {code:'DSP',n:'Dispatch',pct:50,meta:'Docks 4–6'},
        {code:'RET',n:'Returns',pct:41,meta:'Inspection required'},
        {code:'HLD',n:'Hold & quarantine',pct:29,meta:'Authorized access only'},
        {code:'DMG',n:'Damaged goods',pct:22,meta:'Claim evidence required'}]},
      locations:{t:'Positions',exp:true,cols:['Code','Zone','Type','Capacity','Allowed goods','Restrictions','Occupancy','Status'],rows:[
        {c:['A-01-03','A','Shelf','—— units','General','Max 40 lbs','—— %'],st:'ok',pill:'Available'},
        {c:['B-04-12','B','Pallet','1 pallet','General','Max 120 lbs','100 %'],st:'warn',pill:'Full'},
        {c:['C-02-07','C','Floor','2 pallets','Heavy','Forklift required','—— %'],st:'ok',pill:'Available'},
        {c:['D-01-02','D','Cold shelf','—— units','Perishable','2–8 °C · certified staff','—— %'],st:'ok',pill:'Available'},
        {c:['HLD-01','HLD','Cage','—— units','Held goods','Authorized access · logged','—— %'],st:'info',pill:'Restricted'},
        {c:['DMG-02','DMG','Cage','—— units','Damaged','Evidence required','—— %'],st:'info',pill:'Restricted'}]},
      panels:[{t:'Location coding',items:[{k:'Format',v:'ZONE-AISLE-POSITION'},{k:'Example',v:'B-04-12'},{k:'Label',v:'Barcode and QR printed'},{k:'Verification',v:'Scan required on every movement'},{k:'Audit',v:'Every scan recorded with user and time'}]},
        {t:'Restricted zones',items:[{k:'Cold chain D',v:'Certified staff only'},{k:'Hold & quarantine',v:'Supervisor or compliance'},{k:'Damaged goods',v:'Supervisor'},{k:'High value',v:'Locked cage · dual sign-off'}]}],
      note:'A position cannot receive goods that exceed its weight limit or that are not allowed by its type.'
    },
    recv: {
      title:'Goods receipt', sub:'Expected orders with scanning, evidence and difference recording.',
      stats:[{k:'Expected today',v:'——',d:'Placeholder'},{k:'Received',v:'——',d:'Placeholder'},{k:'With differences',v:'——',d:'Needs review'},{k:'In inspection',v:'——',d:'Placeholder'}],
      filters:['All','Expected','Partially arrived','Received','In inspection','With differences','Rejected','Completed'],
      scan:{t:'Scan packages',hint:'Barcode or QR · industrial scanner supported',ph:'Scan or type a code',action:'Register scan',ok:'Package registered',okLabel:'Registered',failLabel:'Not found',empty:'Scan or type a code first.',now:'just now',
        recent:[{code:'PKG-88512',at:'09:14',ok:true},{code:'PKG-88511',at:'09:13',ok:true},{code:'PKG-88508',at:'09:11',ok:false}]},
      list:{t:'Expected receipts',exp:true,cols:['Order','Sender','Carrier','Arrival','Packages','Weight','Goods type','Condition','Differences','Clerk','Status'],rows:[
        {c:['RCV-7712','Distribuidora Caribe','Caribe Freight Lines','2026-07-27 08:05','12','—— lbs','General','Good','—','R. Soto'],st:'ok',pill:'Received'},
        {c:['RCV-7710','Importadora RD','Antillas Air Cargo','2026-07-27 07:40','8','—— lbs','Fragile','Good','1 missing','R. Soto'],st:'warn',pill:'With differences'},
        {c:['RCV-7708','Retail Miami LLC','Own fleet','2026-07-27 07:10','20','—— lbs','General','Wet packaging','—','C. Méndez'],st:'warn',pill:'In inspection'},
        {c:['RCV-7705','Textiles Santiago','Caribe Freight Lines','2026-07-27 —','15','—— lbs','General','—','—','—'],st:'neutral',pill:'Expected'},
        {c:['RCV-7702','Almacén Bayamón','Own fleet','2026-07-26 16:20','6','—— lbs','General','Good','—','R. Soto'],st:'ok',pill:'Completed'}]},
      form:{t:'Receipt confirmation · RCV-7710',fields:[{l:'Packages received',ph:'7',span:1},{l:'Real weight',ph:'—— lbs',span:1},{l:'Dimensions',ph:'L × W × H',span:1},{l:'Condition on arrival',ph:'Good, damaged packaging…',span:1},{l:'Differences detected',ph:'1 package missing versus the order',span:2},{l:'Carrier signature and photos',ph:'Signature captured · 3 photos attached',span:2}],submit:'Confirm receipt',ok:'Receipt confirmed with differences. An approval is required to close it.'},
      steps:{t:'Receipt flow',items:['Expected','Arrived','Scanned','Inspected','Completed'],action:'Advance receipt',ok:'Receipt advanced and recorded in the movement history.'},
      note:'A receipt with differences cannot be completed without supervisor approval; the difference stays on record either way.'
    },
    unplanned: {
      title:'Unplanned receipt', sub:'Goods arriving without an expected order. Every unplanned receipt raises an alert.',
      form:{t:'Register unplanned goods',fields:[{l:'Sender',ph:'Name and reference',span:1},{l:'Carrier',ph:'Carrier or driver',span:1},{l:'External reference',ph:'Waybill or tracking number',span:1},{l:'Quantity',ph:'Number of packages',span:1},{l:'Weight',ph:'—— lbs',span:1},{l:'Dimensions',ph:'L × W × H',span:1},{l:'Reason for receipt',ph:'Why the goods were accepted',span:2},{l:'Temporary location',ph:'HLD-01, REC-02…',span:1},{l:'Responsible clerk',ph:'Name',span:1}],submit:'Register and raise alert',ok:'Unplanned receipt registered. An alert was sent for review.'},
      scan:{t:'Scan on arrival',hint:'Attach photos from the device',ph:'Scan or type a code',action:'Register scan',ok:'Package registered',okLabel:'Registered',failLabel:'Unknown code',empty:'Scan or type a code first.',now:'just now',
        recent:[{code:'UNK-00214',at:'08:05',ok:false},{code:'UNK-00213',at:'08:03',ok:false}]},
      list:{t:'Unplanned receipts',exp:true,cols:['Reference','Sender','Carrier','Arrival','Packages','Temporary location','Clerk','Review','Status'],rows:[
        {c:['UNP-0142','Unidentified','Caribe Freight Lines','2026-07-27 08:05','2','HLD-01','R. Soto','Required'],st:'warn',pill:'Awaiting review'},
        {c:['UNP-0139','Retail Miami LLC','Own fleet','2026-07-26 15:40','1','REC-02','R. Soto','Required'],st:'warn',pill:'Awaiting review'},
        {c:['UNP-0135','Distribuidora Caribe','Antillas Air Cargo','2026-07-25 11:20','3','B-04-15','C. Méndez','Completed'],st:'ok',pill:'Accepted'},
        {c:['UNP-0131','Unidentified','Unknown','2026-07-24 09:10','1','HLD-01','R. Soto','Completed'],st:'bad',pill:'Rejected'}]},
      panels:[{t:'Review rules',items:[{k:'Alert',v:'Supervisor notified immediately'},{k:'Location',v:'Temporary area until identified'},{k:'Owner unknown',v:'Hold and contact the carrier'},{k:'Acceptance',v:'Supervisor approval required'},{k:'Rejection',v:'Reason and evidence recorded'}]}],
      note:'Unplanned goods stay in a temporary area and cannot be put away until an owner is confirmed.'
    },
    inspect: {
      title:'Goods inspection', sub:'Quantity, packaging and condition checks with photographic evidence.',
      filters:['All','Pending','Approved','Approved with observations','Quarantine','Damaged','Incomplete','Rejected'],
      list:{t:'Inspections',exp:true,cols:['Reference','Order','Goods','Real weight','Real dimensions','Seals','Photos','Restricted','Document differences','Inspector','Result'],rows:[
        {c:['INS-3320','RCV-7708','20 packages','—— lbs','—— in','Intact','4','No','—','C. Méndez'],st:'warn',pill:'Approved with observations'},
        {c:['INS-3318','RCV-7710','7 packages','—— lbs','—— in','Intact','3','No','1 missing package','C. Méndez'],st:'bad',pill:'Incomplete'},
        {c:['INS-3315','RCV-7712','12 packages','—— lbs','—— in','Intact','2','No','—','R. Soto'],st:'ok',pill:'Approved'},
        {c:['INS-3311','UNP-0142','2 packages','—— lbs','—— in','Broken','5','Under review','No documents','C. Herrera'],st:'info',pill:'Quarantine'},
        {c:['INS-3306','RCV-7702','6 packages','—— lbs','—— in','Intact','2','No','—','R. Soto'],st:'ok',pill:'Approved'}]},
      toggles:{t:'Checks performed',items:[
        {k:'Quantity verified against the order',on:true},{k:'Packaging condition verified',on:true},
        {k:'Security seals verified',on:true},{k:'Real weight and dimensions captured',on:true},
        {k:'Photographic evidence attached',on:true},{k:'Restricted-item check',on:true}]},
      form:{t:'Inspection result · INS-3318',fields:[{l:'Result',ph:'Approved, quarantine, rejected…',span:1},{l:'Damage type',ph:'None, wet, crushed…',span:1},{l:'Internal comments',ph:'Findings shared with the team only',span:2}],submit:'Record result',ok:'Inspection result recorded and linked to the receipt.'},
      panels:[{t:'Result effects',items:[{k:'Approved',v:'Goes to putaway'},{k:'Approved with observations',v:'Putaway with a note on the record'},{k:'Quarantine',v:'Moves to HLD · movements blocked'},{k:'Damaged',v:'Moves to DMG · claim assessed'},{k:'Incomplete',v:'Difference recorded · supervisor approval'},{k:'Rejected',v:'Return to carrier with evidence'}]},
        {t:'Evidence',items:[{k:'Photos',v:'Minimum 2 per inspection'},{k:'Weight',v:'Captured from the scale'},{k:'Seals',v:'Number and condition recorded'},{k:'Retention',v:'Per jurisdiction'}]}],
      note:'Restricted goods always require a compliance review; an inspector cannot approve them alone.'
    },
    labels: {
      title:'Labelling & relabelling', sub:'Internal codes, external tracking, batch printing and label history.',
      filters:['All','Package labels','Location labels','Special handling','Relabelled'],
      form:{t:'Generate labels',fields:[{l:'Label type',ph:'Package, location, special handling',span:1},{l:'Quantity',ph:'Number of labels',span:1},{l:'Internal code',ph:'Assigned automatically',span:1},{l:'External tracking',ph:'Carrier tracking number',span:1},{l:'Batch',ph:'Order, pallet or zone',span:1},{l:'Reason for relabelling',ph:'Required when reprinting',span:1}],submit:'Generate and print',ok:'Labels generated. Previous labels for these items are now invalid.'},
      list:{t:'Recent labels',exp:true,cols:['Label','Type','Item','Internal code','External tracking','Printed by','Printed at','Status'],rows:[
        {c:['LBL-91204','Package','PKG-88512','INT-88512','TR3-884512','R. Soto','09:15'],st:'ok',pill:'Valid'},
        {c:['LBL-91203','Special handling','PKG-88508','INT-88508','—','R. Soto','09:12'],st:'ok',pill:'Valid'},
        {c:['LBL-91198','Package','PKG-88499','INT-88499','TR3-884499','C. Méndez','08:40'],st:'bad',pill:'Invalidated'},
        {c:['LBL-91190','Location','B-04-12','—','—','C. Méndez','07:55'],st:'ok',pill:'Valid'}]},
      hist:{t:'Relabelling history',cols:['Date','Item','Previous label','New label','Reason','User'],rows:[
        {c:['2026-07-27 08:41','PKG-88499','LBL-91198','LBL-91205','Damaged label','C. Méndez']},
        {c:['2026-07-26 14:12','PKG-88420','LBL-91102','LBL-91140','Wrong internal code','R. Soto']},
        {c:['2026-07-25 10:30','PKG-88377','LBL-90980','LBL-91011','Repacked after consolidation','C. Méndez']}]},
      note:'Reprinting a label invalidates the previous one: the old code is kept in history and rejected on scan.'
    },
    putaway: {
      title:'Putaway & storage', sub:'Recommended location with reasons, scan confirmation and custody chain.',
      scan:{t:'Confirm putaway by scan',hint:'Scan the package, then the location',ph:'Scan package or location',action:'Confirm scan',ok:'Movement confirmed',okLabel:'Confirmed',failLabel:'Wrong location',empty:'Scan the package first.',now:'just now',
        recent:[{code:'PKG-88512 → B-04-14',at:'09:16',ok:true},{code:'PKG-88511 → A-01-03',at:'09:15',ok:true},{code:'PKG-88508 → C-02-07',at:'09:13',ok:false}]},
      suggest:{t:'Recommended locations',exp:true,cols:['Package','Goods','Weight','Dimensions','Recommended location','Why','Alternative','Status'],rows:[
        {c:['PKG-88512','General','—— lbs','—— in','B-04-14','Capacity available · closest to picking','B-04-16'],st:'ok',pill:'Recommended'},
        {c:['PKG-88511','Light','—— lbs','—— in','A-01-03','Weight within shelf limit','A-01-05'],st:'ok',pill:'Recommended'},
        {c:['PKG-88508','Heavy','—— lbs','—— in','C-02-07','Only zone allowing this weight','C-02-09'],st:'warn',pill:'Forklift required'},
        {c:['PKG-88505','Perishable','—— lbs','—— in','D-01-02','Cold chain · certified staff','D-01-04'],st:'info',pill:'Restricted zone'}]},
      panels:[{t:'Why this location',items:[{k:'Weight and dimensions',v:'Within the position limit'},{k:'Available capacity',v:'Confirmed at scan time'},{k:'Restrictions',v:'Goods type allowed in the zone'},{k:'Distance',v:'Closest to the picking area'},{k:'Override',v:'Allowed with a recorded reason'}]},
        {t:'Custody chain',items:[{k:'Handed over by',v:'R. Soto · receiving'},{k:'Received by',v:'C. Méndez · storage'},{k:'Location',v:'B-04-14'},{k:'Device',v:'Scanner SC-04'},{k:'Record',v:'Immutable'}]}],
      hist:{t:'Movement history',cols:['Date','Package','From','To','User','Device'],rows:[
        {c:['2026-07-27 09:16','PKG-88512','REC-01','B-04-14','C. Méndez','SC-04']},
        {c:['2026-07-27 09:15','PKG-88511','REC-01','A-01-03','C. Méndez','SC-04']},
        {c:['2026-07-27 09:13','PKG-88508','REC-01','C-02-07','C. Méndez','SC-04']},
        {c:['2026-07-27 08:58','PKG-88505','INS-02','D-01-02','L. Rosario','SC-02']}]},
      note:'A scan into a location that does not match the recommendation is flagged as an incorrect location and requires confirmation.'
    }
  };
})();
