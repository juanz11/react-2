// Reserves, replenishment, prep, picking & packing (185–191) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ec3 = {
    shell: { portal:'E-commerce · preparation', account:'TR3SLOG · Fulfillment administration', signout:'Sign out', searchPh:'Scan or search order, SKU, location or reservation',
      demo:'Placeholder figures', section:{inventory:'Inventory control',prep:'Order preparation'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{ecmgr:'E-commerce manager',fmgr:'Fulfillment manager',selleradm:'Seller administrator',selleruser:'Seller user',invctl:'Inventory controller',picker:'Picker',packer:'Packer',returns:'Returns specialist',finance:'Finance',support:'Customer support',opsadm:'Operations administrator',sysadmin:'System administrator'} },
    nav: { reserves:'Inventory reservations', replenish:'Replenishment', alerts:'Inventory alerts', queue:'Preparation queue', pick:'E-commerce picking', pack:'Order packing', packrules:'Packing rules' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the warehouse, seller or state to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Preparation is limited to authorized roles. Request access from a fulfillment manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Reservation and preparation history is immutable.',
      restricted:'Restricted to authorized roles' },
    reserves: {
      title:'Inventory reservations', sub:'Stock held for an order without deducting it definitively until the configured policy is met.',
      stats:[{k:'Active reservations',v:'——',d:'Placeholder'},{k:'Expiring in 2 h',v:'——',d:'Needs action'},{k:'Released today',v:'——',d:'Placeholder'},{k:'Reservation window',v:'—— h',d:'Configurable'}],
      filters:['All','Active','Expiring','Released','Consumed','Expired'],
      list:{t:'Reservations',exp:true,cols:['Reservation','Order','SKU','Variant','Quantity','Warehouse','Created','Expires','Release reason','Status'],rows:[
        {c:['RSV-9021','EC-10421','SKU-2201','BL10','——','Miami hub','07:16','19:16','—'],st:'ok',pill:'Active'},
        {c:['RSV-9020','EC-10421','SKU-1190','Pack of 10','——','Miami hub','07:16','19:16','—'],st:'ok',pill:'Active'},
        {c:['RSV-9018','EC-10418','SKU-2201','BL20','——','Miami hub','06:40','18:40','—'],st:'info',pill:'Consumed on picking'},
        {c:['RSV-9012','EC-10409','SKU-3310','—','——','Santo Domingo','2026-07-26','—','Order held · payment'],st:'warn',pill:'Released'},
        {c:['RSV-9005','EC-10398','SKU-4102','—','——','Miami hub','2026-07-25','—','Window expired'],st:'bad',pill:'Expired'}]},
      toggles:{t:'Reservation policy',items:[
        {k:'Reserve on order validation',on:true},{k:'Deduct inventory on picking confirmation',on:true},
        {k:'Deduct inventory on dispatch instead',on:false},{k:'Release automatically when the window expires',on:true},
        {k:'Release when an order is held or cancelled',on:true},{k:'Allow reserving stock that is not yet received',on:false}]},
      panels:[{t:'What each state means',items:[{k:'Active',v:'Stock unavailable for other orders'},{k:'Consumed',v:'Deducted after picking confirmation'},{k:'Released',v:'Returned to available with a reason'},{k:'Expired',v:'Window elapsed · stock returned'},{k:'History',v:'Kept per reservation'}]}],
      note:'Inventory is never deducted definitively at reservation time: the deduction happens on picking or dispatch per the configured policy.'
    },
    replenish: {
      title:'Replenishment', sub:'Reorder suggestions per product with supplier and lead time.',
      stats:[{k:'Below reorder point',v:'——',d:'Needs action'},{k:'Suggested orders',v:'——',d:'Placeholder'},{k:'Open purchase orders',v:'——',d:'Placeholder'},{k:'Average lead time',v:'—— days',d:'Placeholder'}],
      filters:['All','Below reorder point','Out of stock','With open orders','High priority'],
      list:{t:'Replenishment',exp:true,cols:['SKU','Variant','Seller','Current stock','Reorder point','Suggested quantity','Supplier','Lead time','Open orders','Priority','Owner','Status'],rows:[
        {c:['SKU-4102','—','Distribuidora Caribe','0','——','——','Metal DO','—— days','1','High','L. Rosario'],st:'bad',pill:'Out of stock'},
        {c:['SKU-2201','RD10','Retail Miami LLC','0','——','——','Textil MX','—— days','—','High','L. Rosario'],st:'bad',pill:'Out of stock'},
        {c:['SKU-2201','BL10','Retail Miami LLC','——','——','——','Textil MX','—— days','—','Medium','L. Rosario'],st:'warn',pill:'Below reorder point'},
        {c:['SKU-3310','—','Importadora RD','——','——','——','Alimentos DO','—— days','1','Medium','L. Rosario'],st:'warn',pill:'Below reorder point'},
        {c:['SKU-1190','Pack of 10','Retail Miami LLC','——','——','—','—','—','—','Low','—'],st:'ok',pill:'Sufficient'}]},
      form:{t:'Replenishment request',fields:[{l:'SKU',ph:'SKU-4102',span:1},{l:'Quantity',ph:'Suggested or adjusted',span:1},{l:'Supplier',ph:'Supplier name',span:1},{l:'Expected date',ph:'YYYY-MM-DD',span:1},{l:'Priority',ph:'High, medium, low',span:1},{l:'Owner',ph:'Responsible person',span:1},{l:'Note to the seller',ph:'Why the replenishment is needed',span:2}],submit:'Send request',ok:'Replenishment request sent to the seller and recorded in the history.'},
      note:'Replenishment quantities are suggestions based on recent demand; the seller confirms what actually ships to the warehouse.'
    },
    alerts: {
      title:'Inventory alerts', sub:'Operational alerts with owner and required action.',
      stats:[{k:'Open alerts',v:'——',d:'Needs action'},{k:'Critical',v:'——',d:'Placeholder'},{k:'Resolved today',v:'——',d:'Placeholder'},{k:'Average resolution',v:'—— h',d:'Placeholder'}],
      filters:['All','Low stock','Out of stock','Oversell','Slow moving','Near expiry','Damaged','Sync difference','Negative','Without location'],
      list:{t:'Alerts',exp:true,cols:['Alert','Type','SKU','Seller','Warehouse','Detected','Owner','Required action','Status'],rows:[
        {c:['ALR-4412','Oversell','SKU-4102','Distribuidora Caribe','Miami hub','07:16','E-commerce manager','Hold order · backorder or cancel'],st:'bad',pill:'Critical'},
        {c:['ALR-4410','Out of stock','SKU-2201 · RD10','Retail Miami LLC','Miami hub','06:50','Inventory controller','Unpublish variant · replenish'],st:'bad',pill:'Critical'},
        {c:['ALR-4407','Sync difference','SKU-2201 · BL20','Retail Miami LLC','Miami hub','09:35','Inventory controller','Compare store and warehouse'],st:'warn',pill:'Open'},
        {c:['ALR-4403','Near expiry','SKU-3310','Importadora RD','Santo Domingo','08:40','Inventory controller','Notify seller · prioritize dispatch'],st:'warn',pill:'Open'},
        {c:['ALR-4398','Without location','SKU-5008','Distribuidora Caribe','Miami hub','2026-07-26','Warehouse supervisor','Assign a location'],st:'warn',pill:'Open'},
        {c:['ALR-4390','Slow moving','SKU-1190','Retail Miami LLC','Miami hub','2026-07-20','Seller administrator','Review with the seller'],st:'info',pill:'Monitoring'}]},
      panels:[{t:'Escalation',items:[{k:'Oversell',v:'Immediate · e-commerce manager'},{k:'Negative inventory',v:'Blocks sales · inventory controller'},{k:'Out of stock',v:'Variant unpublished from the store'},{k:'Sync difference',v:'Warehouse quantity prevails'},{k:'Unresolved in 24 h',v:'Fulfillment manager'}]}],
      note:'An alert is closed only when its required action is recorded; the alert history stays with the SKU.'
    },
    queue: {
      title:'Preparation queue', sub:'Orders ready to prepare, ordered by priority and dispatch cut-off.',
      stats:[{k:'In queue',v:'——',d:'Placeholder'},{k:'Within SLA',v:'—— %',d:'Placeholder'},{k:'At risk',v:'——',d:'Needs action'},{k:'Cut-off',v:'16:00',d:'Local time'}],
      filters:['All','High priority','At risk','Single item','Multi item','By warehouse','Wave'],
      list:{t:'Queue',exp:true,cols:['Order','Seller','Items','Units','Warehouse','Picking method','Priority','Cut-off','SLA','Owner','Incidents','Status'],rows:[
        {c:['EC-10421','Distribuidora Caribe','3','——','Miami hub','By order','High','16:00','—— h left','L. Rosario','1 backorder'],st:'warn',pill:'At risk'},
        {c:['EC-10424','Retail Miami LLC','1','——','Miami hub','Wave','Normal','16:00','—— h left','—','—'],st:'ok',pill:'Queued'},
        {c:['EC-10425','Retail Miami LLC','2','——','Miami hub','Wave','Normal','16:00','—— h left','—','—'],st:'ok',pill:'Queued'},
        {c:['EC-10426','Importadora RD','4','——','Santo Domingo','By zone','Normal','15:00','—— h left','M. Peña','—'],st:'info',pill:'In picking'},
        {c:['EC-10419','Textiles Santiago','1','——','Santo Domingo','By order','Low','15:00','Overdue','—','—'],st:'bad',pill:'Overdue'}]},
      panels:[{t:'Queue rules',items:[{k:'Order',v:'Priority, then cut-off time'},{k:'Waves',v:'Grouped single-item orders'},{k:'Backorder',v:'Order waits or is split'},{k:'At risk',v:'Under 2 h to cut-off'},{k:'Overdue',v:'Escalated to the fulfillment manager'}]}],
      note:'An order with an unresolved backorder is not released for picking unless it is split or the seller authorizes a partial shipment.'
    },
    pick: {
      title:'E-commerce picking', sub:'Variant-level picking with scan confirmation and difference handling.',
      stats:[{k:'Lines to pick',v:'——',d:'Placeholder'},{k:'Picked',v:'——',d:'Placeholder'},{k:'Not located',v:'——',d:'Needs action'},{k:'Picks per hour',v:'——',d:'Placeholder'}],
      filters:['All','By order','By wave','By zone','With differences'],
      scan:{t:'Confirm pick by scan',hint:'Scan the location, then the variant barcode',ph:'Scan location or barcode',action:'Confirm scan',ok:'Pick confirmed',okLabel:'Confirmed',failLabel:'Wrong variant',empty:'Scan the location first.',now:'just now',
        recent:[{code:'A-01-03 → 8412-1',at:'09:22',ok:true},{code:'B-04-14 → 8402-1',at:'09:21',ok:true},{code:'C-02-07 → 8422-1',at:'09:19',ok:false}]},
      list:{t:'Picking list · EC-10421',exp:true,cols:['Line','SKU','Variant','Location','Requested','Picked','Difference','Substitution','Picker','Started','Finished','Status'],rows:[
        {c:['1','SKU-2201','BL10','A-01-03','——','——','—','—','L. Rosario','09:20','09:22'],st:'ok',pill:'Picked'},
        {c:['2','SKU-1190','Pack of 10','B-04-14','——','——','—','—','L. Rosario','09:20','09:21'],st:'ok',pill:'Picked'},
        {c:['3','SKU-4102','—','C-02-07','——','0','—— short','Not authorized','L. Rosario','09:19','—'],st:'bad',pill:'Not located'}]},
      panels:[{t:'Internal route',items:[{k:'Order',v:'A → B → C'},{k:'Reason',v:'Shortest path across the assigned zones'},{k:'Estimated time',v:'—— min'},{k:'Override',v:'Allowed · recorded'}]},
        {t:'Differences',items:[{k:'Not located',v:'Opens an inventory alert'},{k:'Substitution',v:'Only with seller authorization'},{k:'Partial pick',v:'Order splits or waits'},{k:'Recount',v:'Requested at the location'}]}],
      steps:{t:'Picking flow',items:['Assigned','In progress','Picked','Differences reviewed','Sent to packing'],action:'Advance picking',ok:'Picking advanced and recorded in the order history.'},
      note:'The scan validates the variant barcode, not just the product, so a similar item cannot be picked by mistake.'
    },
    pack: {
      title:'Order packing', sub:'Item confirmation, packaging by rules, final weight and shipping label.',
      scan:{t:'Confirm items by scan',hint:'Scan every item before closing the parcel',ph:'Scan barcode',action:'Confirm item',ok:'Item confirmed',okLabel:'Confirmed',failLabel:'Not on the order',empty:'Scan an item first.',now:'just now',
        recent:[{code:'8412-1',at:'09:31',ok:true},{code:'8402-1',at:'09:30',ok:true},{code:'8419-1',at:'09:29',ok:false}]},
      form:{t:'Packing · EC-10424',fields:[{l:'Packaging',ph:'Suggested by rules · box M',span:1},{l:'Protective material',ph:'Bubble wrap, corner protectors…',span:1},{l:'Final weight',ph:'—— lbs',span:1},{l:'Final dimensions',ph:'L × W × H',span:1},{l:'Documents included',ph:'Invoice, packing slip, seller insert',span:1},{l:'Photos',ph:'2 photos attached',span:1},{l:'Packer',ph:'Name',span:2}],submit:'Confirm packing',ok:'Packing confirmed. The shipping label is ready to print.'},
      list:{t:'Orders in packing',exp:true,cols:['Order','Seller','Items','Parcels','Packaging','Final weight','Label','Differences','Packer','Status'],rows:[
        {c:['EC-10424','Retail Miami LLC','1','1','Box S','—— lbs','Pending','—','M. Rivas'],st:'info',pill:'In progress'},
        {c:['EC-10418','Retail Miami LLC','2','1','Box M','—— lbs','Printed','—','M. Rivas'],st:'ok',pill:'Ready'},
        {c:['EC-10426','Importadora RD','4','2','Box L + box M','—— lbs','Printed','—','J. Peña'],st:'ok',pill:'Ready'},
        {c:['EC-10421','Distribuidora Caribe','2 of 3','1','Box M','—— lbs','Blocked','1 line short','M. Rivas'],st:'warn',pill:'Blocked by difference'}]},
      panels:[{t:'Final checks',items:[{k:'Items scanned',v:'Must match the order'},{k:'Packaging',v:'Suggested by the packing rules'},{k:'Weight',v:'Captured from the scale'},{k:'Documents',v:'Per channel and destination'},{k:'Seller insert',v:'If configured'}]},
        {t:'Differences',items:[{k:'Order EC-10421',v:'1 line short · SKU-4102'},{k:'Effect',v:'Dispatch blocked'},{k:'Approval',v:'Fulfillment manager'},{k:'Customer notice',v:'Required before shipping'}]}],
      steps:{t:'Packing flow',items:['Items received','Confirmed by scan','Packed','Label printed','Ready for dispatch'],action:'Advance packing',ok:'Packing advanced and recorded in the order history.'},
      note:'An order with differences cannot be dispatched without approval and a notice to the customer and seller.'
    },
    packrules: {
      title:'Packing rules', sub:'Box selection, protection and seller-specific packaging.',
      filters:['All','By box','By product type','By seller','Brand packaging'],
      list:{t:'Rules',exp:true,cols:['Rule','Applies to','Condition','Box','Maximum weight','Dimensions','Protection','Incompatible with','Priority','Status'],rows:[
        {c:['Small parcel','All sellers','Under 5 lbs','Box S','5 lbs','—— in','Bubble wrap','—','1'],st:'ok',pill:'Active'},
        {c:['Standard parcel','All sellers','5 – 20 lbs','Box M','20 lbs','—— in','Bubble wrap','—','2'],st:'ok',pill:'Active'},
        {c:['Large parcel','All sellers','Above 20 lbs','Box L','50 lbs','—— in','Corner protectors','—','3'],st:'ok',pill:'Active'},
        {c:['Fragile','All sellers','Fragile flag','Box M','20 lbs','—— in','Double bubble wrap · fragile label','Heavy items','1'],st:'ok',pill:'Active'},
        {c:['High value','All sellers','Above $ ——','Box M','20 lbs','—— in','Sealed · opaque','—','1'],st:'ok',pill:'Active'},
        {c:['Food and chemicals','All sellers','Both present','Separate parcels','—','—','Sealed bag','Each other','1'],st:'ok',pill:'Active'},
        {c:['Brand packaging · Caribe Store','Distribuidora Caribe','Every order','Branded box','20 lbs','—— in','Branded tissue','—','1'],st:'warn',pill:'Awaiting materials'}]},
      toggles:{t:'Behaviour',items:[
        {k:'Suggest the box automatically',on:true},{k:'Allow the packer to change the box with a reason',on:true},
        {k:'Split parcels when incompatible items are present',on:true},{k:'Include promotional inserts when configured',on:true},
        {k:'Require photos for high-value orders',on:true}]},
      note:'Rules suggest packaging and split parcels when items are incompatible; the packer can override with a recorded reason.'
    }
  };
})();
