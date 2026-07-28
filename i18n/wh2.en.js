// Inventory, products, picking & packing (139–146) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.wh2 = {
    shell: { portal:'Warehouse · inventory', account:'TR3SLOG · Warehouse management', signout:'Sign out', searchPh:'Scan or search tracking, SKU, barcode or location',
      demo:'Placeholder figures', section:{inventory:'Inventory & products',fulfil:'Picking & packing'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{wmgr:'Warehouse manager',wsup:'Warehouse supervisor',recv:'Receiving clerk',invctl:'Inventory controller',picker:'Picker',packer:'Packer',disp:'Dispatcher',compliance:'Compliance reviewer',finance:'Finance',sysadmin:'System administrator'} },
    nav: { inv:'Real-time inventory', find:'Inventory search', sku:'SKU & products', lots:'Lots & serials', expiry:'Expiry control', sensitive:'Sensitive goods', pick:'Order picking', pack:'Packing' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the warehouse, zone or state to see results.',
      errorT:'The information could not be loaded', errorHint:'The warehouse service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Inventory data is limited to authorized roles. Request access from a warehouse manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Movement history', auditNote:'Movement and custody records are immutable.',
      restricted:'Restricted to authorized roles' },
    inv: {
      title:'Real-time inventory', sub:'Updated with every confirmed movement, separated by warehouse, client and state.',
      stats:[{k:'Total units',v:'——',d:'Placeholder'},{k:'Available',v:'——',d:'Placeholder'},{k:'Reserved',v:'——',d:'Placeholder'},{k:'Held',v:'——',d:'Placeholder'},{k:'Damaged',v:'——',d:'Placeholder'},{k:'Internal transit',v:'——',d:'Placeholder'}],
      filters:['Miami hub','San Juan hub','Santo Domingo','By zone','By client','By state'],
      byLoc:{t:'Inventory by zone and location',exp:true,cols:['Warehouse','Zone','Location','Client','SKU or package','Units','State','Last movement'],rows:[
        {c:['Miami hub','B','B-04-14','Distribuidora Caribe','PKG-88512','1','Available','09:16'],st:'ok',pill:'Available'},
        {c:['Miami hub','A','A-01-03','Retail Miami LLC','SKU-2201','——','Reserved','09:15'],st:'info',pill:'Reserved'},
        {c:['Miami hub','C','C-02-07','Textiles Santiago','PKG-88508','1','Available','09:13'],st:'ok',pill:'Available'},
        {c:['Miami hub','D','D-01-02','Importadora RD','SKU-3310','——','Available','08:58'],st:'ok',pill:'Available'},
        {c:['Miami hub','HLD','HLD-01','Unidentified','UNP-0142','2','Held','08:05'],st:'warn',pill:'Held'},
        {c:['Miami hub','DMG','DMG-02','Retail Miami LLC','PKG-88399','1','Damaged','2026-07-26'],st:'bad',pill:'Damaged'}]},
      byState:{t:'Inventory by client and state',exp:true,cols:['Client','Available','Reserved','Held','Damaged','Internal transit','Total'],rows:[
        {c:['Distribuidora Caribe','——','——','——','——','——','——']},
        {c:['Retail Miami LLC','——','——','——','——','——','——']},
        {c:['Importadora RD','——','——','——','——','——','——']},
        {c:['Textiles Santiago','——','——','——','——','——','——']}]},
      note:'Inventory only changes with a confirmed scan; a movement without confirmation stays pending and does not affect the balance.'
    },
    find: {
      title:'Advanced inventory search', sub:'Search by any identifier, location, date or responsible employee.',
      form:{t:'Search criteria',fields:[{l:'Tracking or package',ph:'TR3-884512 · PKG-88512',span:1},{l:'SKU',ph:'SKU-2201',span:1},{l:'Barcode or QR',ph:'Scan or type',span:1},{l:'Client',ph:'Account name',span:1},{l:'Sender',ph:'Name',span:1},{l:'Recipient',ph:'Name',span:1},{l:'Order',ph:'RCV-7712 · ORD-4410',span:1},{l:'Lot or serial',ph:'LOT-2026-07',span:1},{l:'Location',ph:'B-04-14',span:1},{l:'Date range',ph:'YYYY-MM-DD → YYYY-MM-DD',span:1},{l:'State',ph:'Available, reserved, held…',span:1},{l:'Responsible employee',ph:'Name',span:1}],submit:'Search',ok:'Search executed with the selected criteria.'},
      list:{t:'Results',exp:true,cols:['Identifier','Type','Client','Location','Lot','Units','State','Last user','Last movement'],rows:[
        {c:['PKG-88512','Package','Distribuidora Caribe','B-04-14','—','1','Available','C. Méndez','09:16'],st:'ok',pill:'Available'},
        {c:['SKU-2201','Product','Retail Miami LLC','A-01-03','LOT-2026-07','——','Reserved','C. Méndez','09:15'],st:'info',pill:'Reserved'},
        {c:['SKU-3310','Product','Importadora RD','D-01-02','LOT-2026-06','——','Available','L. Rosario','08:58'],st:'ok',pill:'Available'},
        {c:['UNP-0142','Unidentified','—','HLD-01','—','2','Held','R. Soto','08:05'],st:'warn',pill:'Held'}]},
      panels:[{t:'Search notes',items:[{k:'Scanner',v:'Industrial scanners fill the field directly'},{k:'Partial codes',v:'Minimum 4 characters'},{k:'Client separation',v:'Results limited to permitted accounts'},{k:'Export',v:'Only with export permission'}]}],
      note:'Search results respect data separation: a client user only sees their own inventory.'
    },
    sku: {
      title:'SKU & product management', sub:'Product master data per client with handling and restrictions.',
      filters:['All','Active','Inactive','Special handling','Restricted'],
      list:{t:'Products',exp:true,cols:['SKU','Product','Category','Unit','Weight','Dimensions','Declared value','Special handling','Restrictions','Barcode','Client','Status'],rows:[
        {c:['SKU-2201','Cotton fabric roll','Textiles','Roll','—— lbs','—— in','$ ——','No','—','8412—','Retail Miami LLC'],st:'ok',pill:'Active'},
        {c:['SKU-3310','Packaged food','Food','Box','—— lbs','—— in','$ ——','Cold chain','Health certificate','8419—','Importadora RD'],st:'ok',pill:'Active'},
        {c:['SKU-4102','Aluminium spare parts','Industrial','Box','—— lbs','—— in','$ ——','Heavy','—','8422—','Distribuidora Caribe'],st:'ok',pill:'Active'},
        {c:['SKU-5008','Lithium batteries','Electronics','Box','—— lbs','—— in','$ ——','Dangerous goods','Approval required','8431—','Distribuidora Caribe'],st:'warn',pill:'Restricted'},
        {c:['SKU-1190','Promotional material','Marketing','Pack','—— lbs','—— in','$ ——','No','—','8402—','Retail Miami LLC'],st:'neutral',pill:'Inactive'}]},
      form:{t:'Product details',fields:[{l:'SKU',ph:'SKU-2201',span:1},{l:'Product name',ph:'Descriptive name',span:1},{l:'Category',ph:'Textiles, food, electronics…',span:1},{l:'Unit of measure',ph:'Box, roll, pallet…',span:1},{l:'Weight',ph:'—— lbs',span:1},{l:'Dimensions',ph:'L × W × H',span:1},{l:'Declared value',ph:'$ ——',span:1},{l:'Barcode',ph:'Code',span:1},{l:'Description and restrictions',ph:'Handling requirements and limits',span:2}],submit:'Save product',ok:'Product saved for its owning client.'},
      note:'A product with restrictions cannot be stored or dispatched without the documentation its category requires.'
    },
    lots: {
      title:'Lot & serial management', sub:'Full traceability from receipt to dispatch.',
      filters:['All','With expiry','Without expiry','Serialized','Near expiry'],
      list:{t:'Lots & serials',exp:true,cols:['Lot','Serial','SKU','Manufactured','Expires','Supplier','Client','Units','Location','State'],rows:[
        {c:['LOT-2026-07','—','SKU-3310','2026-05-10','2026-11-10','Alimentos DO','Importadora RD','——','D-01-02'],st:'ok',pill:'Available'},
        {c:['LOT-2026-06','—','SKU-3310','2026-04-02','2026-08-12','Alimentos DO','Importadora RD','——','D-01-04'],st:'warn',pill:'Near expiry'},
        {c:['LOT-2026-05','SN-0041 → SN-0080','SKU-5008','2026-03-18','—','Electro US','Distribuidora Caribe','——','HLD-02'],st:'info',pill:'Held'},
        {c:['LOT-2026-04','—','SKU-2201','2026-02-25','—','Textil MX','Retail Miami LLC','——','A-01-03'],st:'ok',pill:'Available'}]},
      panels:[{t:'Traceability · LOT-2026-06',items:[{k:'Received',v:'2026-04-20 · RCV-7620'},{k:'Inspected',v:'2026-04-20 · approved'},{k:'Stored',v:'D-01-04'},{k:'Movements',v:'3 recorded'},{k:'Dispatched',v:'Partial · ORD-4382'}]},
        {t:'Rules',items:[{k:'Dispatch order',v:'First expiring, first out'},{k:'Expired lot',v:'Movement blocked'},{k:'Serial change',v:'Requires approval'},{k:'Split lot',v:'Keeps the parent reference'}]}],
      hist:{t:'Movement history · LOT-2026-06',cols:['Date','Movement','From','To','Units','User'],rows:[
        {c:['2026-07-12','Picking','D-01-04','PCK-02','——','L. Rosario']},
        {c:['2026-06-08','Relocation','D-01-06','D-01-04','——','C. Méndez']},
        {c:['2026-04-20','Putaway','INS-02','D-01-06','——','C. Méndez']}]},
      note:'Traceability is never edited: corrections are recorded as new movements with a reason.'
    },
    expiry: {
      title:'Expiry control', sub:'Products near expiry and expired, with required action and final disposition.',
      stats:[{k:'Expiring in 15 days',v:'——',d:'Needs action'},{k:'Expiring in 30 days',v:'——',d:'Placeholder'},{k:'Expired',v:'——',d:'Needs action'},{k:'Pending disposition',v:'——',d:'Placeholder'}],
      filters:['All','15 days','30 days','60 days','Expired','Pending disposition'],
      list:{t:'Expiry control',exp:true,cols:['SKU','Lot','Client','Location','Expires','Days left','Units','Required action','Owner','Status'],rows:[
        {c:['SKU-3310','LOT-2026-06','Importadora RD','D-01-04','2026-08-12','16','——','Notify client · prioritize dispatch','L. Rosario'],st:'warn',pill:'Near expiry'},
        {c:['SKU-3310','LOT-2026-05','Importadora RD','D-01-06','2026-08-02','6','——','Notify client · hold dispatch','L. Rosario'],st:'bad',pill:'Critical'},
        {c:['SKU-3402','LOT-2026-03','Importadora RD','D-02-01','2026-07-15','—','——','Disposition · client authorization','C. Herrera'],st:'bad',pill:'Expired'},
        {c:['SKU-3310','LOT-2026-08','Importadora RD','D-01-02','2026-11-10','106','——','No action','—'],st:'ok',pill:'Valid'}]},
      panels:[{t:'Alerts',items:[{k:'60 days',v:'Informational alert to the client'},{k:'30 days',v:'Prioritized in picking'},{k:'15 days',v:'Supervisor alert'},{k:'Expired',v:'Movements blocked except disposition'}]},
        {t:'Final disposition',items:[{k:'Return to client',v:'Client authorization'},{k:'Discard',v:'Client authorization and evidence'},{k:'Donation',v:'Not enabled'},{k:'Approval',v:'Warehouse manager'},{k:'Evidence',v:'Photos and signed record'}]}],
      note:'Expired goods are never discarded without written client authorization and recorded evidence.'
    },
    sensitive: {
      title:'Sensitive goods control', sub:'Special handling with specific permissions and procedures per category.',
      filters:['All','Fragile','High value','Perishable','Restricted','Dangerous','Temperature controlled','Confidential'],
      list:{t:'Sensitive goods in storage',exp:true,cols:['Item','Category','Client','Location','Handling','Access','Custody','Units','Status'],rows:[
        {c:['SKU-5008','Dangerous · lithium','Distribuidora Caribe','HLD-02','Segregated · labelled','Supervisor','Special chain','——'],st:'warn',pill:'Approval required'},
        {c:['SKU-3310','Perishable · cold chain','Importadora RD','D-01-02','2–8 °C','Certified staff','Standard','——'],st:'ok',pill:'Compliant'},
        {c:['PKG-88540','High value','Retail Miami LLC','HV-01','Locked cage','Dual sign-off','Special chain','1'],st:'ok',pill:'Compliant'},
        {c:['PKG-88533','Fragile','Textiles Santiago','A-02-05','Protective packaging','Standard','Standard','1'],st:'ok',pill:'Compliant'},
        {c:['DOC-0090','Confidential','Distribuidora Caribe','HV-02','Sealed envelope','Supervisor','Special chain','1'],st:'info',pill:'Restricted'}]},
      toggles:{t:'Procedures applied',items:[
        {k:'Segregated storage for dangerous goods',on:true},{k:'Temperature log every 4 hours',on:true},
        {k:'Dual sign-off for high value',on:true},{k:'Photographic evidence on every movement',on:true},
        {k:'Restrict access by certification',on:true},{k:'Allow picking without supervisor',on:false}]},
      panels:[{t:'Permissions by category',items:[{k:'Dangerous',v:'Certified staff · supervisor approval'},{k:'High value',v:'Supervisor + witness'},{k:'Perishable',v:'Cold-chain certified staff'},{k:'Confidential',v:'Named users only'},{k:'Restricted',v:'Compliance reviewer'}]}],
      note:'A user without the required certification cannot scan, move or pick these goods.'
    },
    pick: {
      title:'Order picking', sub:'Picking lists with suggested internal route and scan confirmation.',
      stats:[{k:'Orders to pick',v:'——',d:'Placeholder'},{k:'In progress',v:'——',d:'Placeholder'},{k:'With differences',v:'——',d:'Needs review'},{k:'Picks per hour',v:'——',d:'Placeholder'}],
      filters:['All','High priority','By order','By lot','By zone','Wave picking'],
      scan:{t:'Confirm pick by scan',hint:'Scan the location, then the item',ph:'Scan location or item',action:'Confirm scan',ok:'Pick confirmed',okLabel:'Confirmed',failLabel:'Wrong item',empty:'Scan the location first.',now:'just now',
        recent:[{code:'A-01-03 → SKU-2201',at:'09:22',ok:true},{code:'B-04-14 → PKG-88512',at:'09:20',ok:true},{code:'C-02-07 → SKU-4102',at:'09:18',ok:false}]},
      list:{t:'Picking list · ORD-4410',exp:true,cols:['Line','SKU or package','Location','Requested','Picked','Difference','Substitution','Picker','Status'],rows:[
        {c:['1','SKU-2201','A-01-03','——','——','—','—','L. Rosario'],st:'ok',pill:'Picked'},
        {c:['2','PKG-88512','B-04-14','1','1','—','—','L. Rosario'],st:'ok',pill:'Picked'},
        {c:['3','SKU-4102','C-02-07','——','——','—— short','Authorized','L. Rosario'],st:'warn',pill:'Difference'},
        {c:['4','SKU-3310','D-01-02','——','—','—','—','L. Rosario'],st:'neutral',pill:'Pending'}]},
      panels:[{t:'Suggested internal route',items:[{k:'Order',v:'A → B → C → D'},{k:'Reason',v:'Shortest path respecting zone access'},{k:'Cold chain',v:'Last, to limit exposure'},{k:'Estimated time',v:'—— min'},{k:'Override',v:'Allowed · recorded'}]},
        {t:'Times & methods',items:[{k:'Started',v:'09:18'},{k:'Finished',v:'—'},{k:'Method',v:'By order'},{k:'Available methods',v:'Order · lot · zone · wave'},{k:'Picker',v:'L. Rosario'}]}],
      steps:{t:'Picking flow',items:['Assigned','In progress','Picked','Differences reviewed','Sent to packing'],action:'Advance picking',ok:'Picking advanced and recorded in the movement history.'},
      note:'A substitution requires prior authorization; without it the line stays as a difference for review.'
    },
    pack: {
      title:'Packing & preparation', sub:'Item confirmation, final weight and dimensions, and shipping label.',
      scan:{t:'Confirm items by scan',hint:'Scan each item before closing the package',ph:'Scan item',action:'Confirm scan',ok:'Item confirmed',okLabel:'Confirmed',failLabel:'Not on the order',empty:'Scan an item first.',now:'just now',
        recent:[{code:'SKU-2201',at:'09:31',ok:true},{code:'PKG-88512',at:'09:30',ok:true},{code:'SKU-9902',at:'09:29',ok:false}]},
      form:{t:'Packing · ORD-4410',fields:[{l:'Packaging selected',ph:'Box M, envelope, pallet…',span:1},{l:'Protective material',ph:'Bubble wrap, corner protectors…',span:1},{l:'Final weight',ph:'—— lbs',span:1},{l:'Final dimensions',ph:'L × W × H',span:1},{l:'Documents included',ph:'Invoice, packing slip…',span:1},{l:'Photos',ph:'2 photos attached',span:1},{l:'Responsible packer',ph:'Name',span:2}],submit:'Confirm packing',ok:'Packing confirmed. The shipping label is ready to print.'},
      list:{t:'Orders in packing',exp:true,cols:['Order','Client','Items','Packages','Final weight','Label','Differences','Packer','Status'],rows:[
        {c:['ORD-4410','Distribuidora Caribe','——','2','—— lbs','Pending','1 line','M. Rivas'],st:'warn',pill:'Blocked by difference'},
        {c:['ORD-4408','Retail Miami LLC','——','1','—— lbs','Printed','—','M. Rivas'],st:'ok',pill:'Ready'},
        {c:['ORD-4405','Importadora RD','——','3','—— lbs','Printed','—','J. Peña'],st:'ok',pill:'Ready'},
        {c:['ORD-4402','Textiles Santiago','——','1','—— lbs','Pending','—','J. Peña'],st:'info',pill:'In progress'}]},
      panels:[{t:'Final checks',items:[{k:'Items scanned',v:'Must match the order'},{k:'Weight',v:'Captured from the scale'},{k:'Dimensions',v:'Captured or measured'},{k:'Documents',v:'Per service and destination'},{k:'Photos',v:'Minimum 2 for high value'}]},
        {t:'Differences',items:[{k:'Order ORD-4410',v:'1 line short'},{k:'Effect',v:'Dispatch blocked'},{k:'Approval',v:'Supervisor'},{k:'Client notice',v:'Required before dispatch'}]}],
      steps:{t:'Packing flow',items:['Items received','Confirmed by scan','Packed','Label printed','Ready for dispatch'],action:'Advance packing',ok:'Packing advanced and recorded in the movement history.'},
      note:'An order with differences cannot be dispatched without supervisor approval and a notice to the client.'
    }
  };
})();
