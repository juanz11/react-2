// Labels, fulfillment flow, split & cancellations (192–199) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ec4 = {
    shell: { portal:'E-commerce · fulfillment', account:'TR3SLOG · Fulfillment administration', signout:'Sign out', searchPh:'Search order, label, split or backorder',
      demo:'Placeholder figures', section:{labels:'Labels',flow:'Fulfillment flow'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{ecmgr:'E-commerce manager',fmgr:'Fulfillment manager',selleradm:'Seller administrator',selleruser:'Seller user',invctl:'Inventory controller',picker:'Picker',packer:'Packer',returns:'Returns specialist',finance:'Finance',support:'Customer support',opsadm:'Operations administrator',sysadmin:'System administrator'} },
    nav: { shiplabels:'Shipping labels', prodlabels:'Product & warehouse labels', fulfil:'Order fulfillment', frules:'Fulfillment rules', split:'Order splitting', consolidate:'Order consolidation', backorders:'Backorders', cancelled:'Cancelled orders' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the store, warehouse or state to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Label jobs are queued and print when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'This module is limited to authorized roles. Request access from a fulfillment manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Label and fulfillment history is immutable.',
      restricted:'Restricted to authorized roles' },
    shiplabels: {
      title:'Shipping labels', sub:'Generate, reprint and batch-print labels with tracking, QR and barcode.',
      stats:[{k:'Labels today',v:'——',d:'Placeholder'},{k:'Pending',v:'——',d:'Placeholder'},{k:'Reprinted',v:'——',d:'Placeholder'},{k:'Errors',v:'——',d:'Needs action'}],
      filters:['All','Pending','Printed','Reprinted','Invalidated','With error'],
      form:{t:'Generate labels',fields:[{l:'Order or batch',ph:'EC-10424 or wave W-0412',span:1},{l:'Carrier and service',ph:'Own fleet · standard',span:1},{l:'Format',ph:'4×6 thermal or Letter PDF',span:1},{l:'Copies',ph:'1',span:1},{l:'Special instructions',ph:'Fragile, leave with concierge…',span:2},{l:'Reason for reprint',ph:'Required when reprinting',span:2}],submit:'Generate and print',ok:'Labels generated. Previous labels for these orders are now invalid.'},
      list:{t:'Labels',exp:true,cols:['Label','Order','Carrier','Service','Tracking','Format','QR','Barcode','Printed by','Printed at','Status'],rows:[
        {c:['SLB-7712','EC-10418','Own fleet','Standard','TR3-884610','4×6','Yes','Yes','M. Rivas','09:32'],st:'ok',pill:'Printed'},
        {c:['SLB-7710','EC-10426','Caribe Freight Lines','Consolidated','TR3-884608','4×6','Yes','Yes','J. Peña','09:20'],st:'ok',pill:'Printed'},
        {c:['SLB-7708','EC-10424','Own fleet','Standard','—','4×6','Yes','Yes','—','—'],st:'info',pill:'Pending'},
        {c:['SLB-7702','EC-10410','Última Milla PR','Last mile','TR3-884590','4×6','Yes','Yes','M. Rivas','2026-07-26'],st:'bad',pill:'Invalidated'}]},
      panels:[{t:'Label contents',items:[{k:'Sender',v:'TR3SLOG on behalf of the seller'},{k:'Recipient',v:'From the order address'},{k:'Tracking',v:'Barcode and QR'},{k:'Instructions',v:'Printed when present'},{k:'Batch printing',v:'Per wave or per dispatch'}]}],
      note:'Reprinting invalidates the previous label: the old tracking is kept in history and rejected on scan.'
    },
    prodlabels: {
      title:'Product & warehouse labels', sub:'SKU, location, pallet, lot, return and special-handling labels.',
      filters:['All','SKU','Location','Pallet','Lot','Return','Special handling'],
      form:{t:'Print labels',fields:[{l:'Label type',ph:'SKU, location, pallet, lot, return',span:1},{l:'Template',ph:'Standard 2×1 or 4×6',span:1},{l:'Reference',ph:'SKU-2201-BL10, B-04-14, PLT-0412…',span:1},{l:'Copies',ph:'1',span:1},{l:'Additional text',ph:'Handling note printed on the label',span:2}],submit:'Print',ok:'Label job sent to the printer and recorded in the history.'},
      list:{t:'Templates',exp:true,cols:['Template','Type','Size','Content','Printer','Last used','Status'],rows:[
        {c:['TPL-SKU-01','SKU','2×1','SKU · variant · barcode','PR-01','09:15'],st:'ok',pill:'Active'},
        {c:['TPL-LOC-01','Location','4×2','Code · zone · capacity','PR-01','07:55'],st:'ok',pill:'Active'},
        {c:['TPL-PLT-01','Pallet','4×6','Pallet · seller · weight','PR-02','2026-07-26'],st:'ok',pill:'Active'},
        {c:['TPL-LOT-01','Lot','2×1','Lot · expiry','PR-01','2026-07-24'],st:'ok',pill:'Active'},
        {c:['TPL-RET-01','Return','4×6','RMA · order · return address','PR-02','2026-07-25'],st:'ok',pill:'Active'},
        {c:['TPL-SPC-01','Special handling','4×2','Fragile · cold chain · dangerous','PR-01','2026-07-23'],st:'warn',pill:'Review pending'}]},
      hist:{t:'Print history',cols:['Date','Template','Reference','Copies','User'],rows:[
        {c:['2026-07-27 09:15','TPL-SKU-01','SKU-2201-BL10','——','R. Soto']},
        {c:['2026-07-27 07:55','TPL-LOC-01','B-04-14','1','C. Méndez']},
        {c:['2026-07-26 16:40','TPL-PLT-01','PLT-0412','1','C. Méndez']}]},
      note:'Templates are configurable per label type; every print job is recorded with user, reference and copies.'
    },
    fulfil: {
      title:'Order fulfillment', sub:'The complete flow with owner, SLA and timestamp for each event.',
      stats:[{k:'Orders in flow',v:'——',d:'Placeholder'},{k:'Within SLA',v:'—— %',d:'Placeholder'},{k:'With incidents',v:'——',d:'Needs action'},{k:'Closed today',v:'——',d:'Placeholder'}],
      filters:['All','In preparation','Ready','Shipped','Delivered','With incident','Closed'],
      steps:{t:'Flow · EC-10424',items:['Order received','Payment validated','Inventory reserved','Picking assigned','Picking complete','Packing complete','Label generated','Ready to dispatch','Carrier assigned','Shipped','Delivered','Closed'],action:'Advance stage',ok:'Stage advanced and recorded in the order history.'},
      events:{t:'Events',exp:true,cols:['Stage','Owner','Timestamp','SLA','Incident','Approval','Status'],rows:[
        {c:['Order received','Shopify webhook','07:12','—','—','—'],st:'ok',pill:'Complete'},
        {c:['Payment validated','Store','07:12','—','—','—'],st:'ok',pill:'Complete'},
        {c:['Inventory reserved','System','07:16','—','—','—'],st:'ok',pill:'Complete'},
        {c:['Picking assigned','L. Rosario','08:40','Before 12:00','—','—'],st:'ok',pill:'Complete'},
        {c:['Picking complete','L. Rosario','09:22','Before 12:00','—','—'],st:'ok',pill:'Complete'},
        {c:['Packing complete','M. Rivas','—','Before 14:00','—','—'],st:'info',pill:'In progress'},
        {c:['Label generated','—','—','Before 15:00','—','—'],st:'neutral',pill:'Pending'},
        {c:['Carrier assigned','—','—','Before 16:00','—','—'],st:'neutral',pill:'Pending'}]},
      panels:[{t:'SLA',items:[{k:'Accept order',v:'Within —— h'},{k:'Picking',v:'Before 12:00'},{k:'Packing',v:'Before 14:00'},{k:'Dispatch',v:'Before 16:00'},{k:'Breach',v:'Escalated to the fulfillment manager'}]},
        {t:'Incidents & approvals',items:[{k:'Difference',v:'Blocks dispatch'},{k:'Partial shipment',v:'Seller authorization'},{k:'Substitution',v:'Seller authorization'},{k:'Late dispatch',v:'Recorded with reason'}]}],
      note:'Every stage records who did it and when; a stage cannot be skipped without a recorded approval.'
    },
    frules: {
      title:'Fulfillment rules', sub:'How the warehouse and shipping method are chosen for each order.',
      filters:['All','Warehouse','Cost','Capacity','Split','By seller'],
      list:{t:'Rules',exp:true,cols:['Priority','Rule','Condition','Effect','Applies to','Override','Status'],rows:[
        {c:['1','Preferred warehouse','Seller has an assigned warehouse','Assign that warehouse','All orders','Not allowed'],st:'ok',pill:'Active'},
        {c:['2','Available inventory','Stock covers the full order','Keep the order together','All orders','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['3','Proximity to customer','Nearest warehouse with stock','Assign that warehouse','Multi-warehouse sellers','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['4','Cost','Lowest total shipping cost','Choose service','All orders','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['5','Capacity','Warehouse under its daily limit','Reassign if saturated','All orders','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['6','Cut-off time','After 16:00','Schedule for the next day','All orders','Allowed with reason'],st:'ok',pill:'Active'},
        {c:['7','Restricted item','Restricted product present','Hold for approval','All orders','Not allowed'],st:'ok',pill:'Active'},
        {c:['8','Split','Stock in different warehouses','Propose a split','Multi-warehouse sellers','Allowed with reason'],st:'warn',pill:'Draft'}]},
      panels:[{t:'Why an order was assigned',items:[{k:'Warehouse',v:'Miami hub'},{k:'Reason',v:'Seller preference and full stock'},{k:'Service',v:'Standard · lowest cost within SLA'},{k:'Alternative',v:'Santo Domingo · partial stock'},{k:'Override',v:'Allowed with a recorded reason'}]}],
      note:'Every assignment shows the rule that produced it, so a manual override can be justified and recorded.'
    },
    split: {
      title:'Order splitting', sub:'Sub-orders keep the reference to the original order.',
      filters:['All','Different warehouses','Partial inventory','Different shipping','Restricted item','Partial delivery'],
      list:{t:'Splits',exp:true,cols:['Original order','Sub-order','Reason','Items','Warehouse','Shipping method','Seller authorization','Customer notice','Status'],rows:[
        {c:['EC-10421','EC-10421-A','Partial inventory','2 of 3','Miami hub','Standard','Authorized','Sent'],st:'ok',pill:'Ready'},
        {c:['EC-10421','EC-10421-B','Backorder','1 of 3','Miami hub','Standard','Authorized','Sent'],st:'warn',pill:'Awaiting stock'},
        {c:['EC-10426','EC-10426-A','Different warehouses','3 of 4','Santo Domingo','Standard','Authorized','Sent'],st:'ok',pill:'Shipped'},
        {c:['EC-10426','EC-10426-B','Restricted item','1 of 4','Santo Domingo','Held','Pending','—'],st:'bad',pill:'Held'}]},
      form:{t:'Split order',fields:[{l:'Order',ph:'EC-10421',span:1},{l:'Reason',ph:'Partial inventory, different warehouses…',span:1},{l:'Lines in sub-order A',ph:'Select lines',span:1},{l:'Lines in sub-order B',ph:'Select lines',span:1},{l:'Seller authorization',ph:'Required for partial shipment',span:2}],submit:'Create split',ok:'Split created. Sub-orders keep the reference to the original order.'},
      panels:[{t:'Rules',items:[{k:'Reference',v:'Sub-orders link to the original'},{k:'Inventory',v:'Reservations move to the sub-order'},{k:'Shipping',v:'One label per sub-order'},{k:'Cost',v:'Seller agreement applies'},{k:'Notice',v:'Customer informed of each shipment'}]}],
      note:'A split never hides the original order: both references travel together through tracking and billing.'
    },
    consolidate: {
      title:'Order consolidation', sub:'Combine orders for the same customer and address, with validation before dispatch.',
      filters:['All','Same customer','Same address','Same period','Awaiting validation'],
      list:{t:'Consolidation candidates',exp:true,cols:['Group','Orders','Customer','Address','Period','Compatibility','Seller permission','Estimated saving','Validation','Status'],rows:[
        {c:['CG-0412','EC-10424 · EC-10425','J. Medina','Miami, FL','Same day','Compatible','Allowed','$ ——','Pending'],st:'warn',pill:'Awaiting validation'},
        {c:['CG-0410','EC-10418 · EC-10419','P. Almonte','Santo Domingo','Same day','Different sellers','Not allowed','—','—'],st:'bad',pill:'Not eligible'},
        {c:['CG-0407','EC-10402 · EC-10403','R. Salas','San Juan, PR','Same day','Compatible','Allowed','$ ——','Validated'],st:'ok',pill:'Consolidated'}]},
      panels:[{t:'Conditions',items:[{k:'Customer',v:'Same customer'},{k:'Address',v:'Identical delivery address'},{k:'Period',v:'Within the same dispatch window'},{k:'Products',v:'Compatible packing rules'},{k:'Seller',v:'Consolidation permitted'},{k:'Cost',v:'Consolidation reduces shipping cost'}]},
        {t:'Validation',items:[{k:'Required before dispatch',v:'Yes'},{k:'Validated by',v:'Fulfillment manager'},{k:'Effect',v:'One parcel and one label'},{k:'Customer notice',v:'Single tracking number'}]}],
      steps:{t:'Consolidation flow',items:['Candidates detected','Compatibility verified','Seller permission','Validated','Consolidated'],action:'Advance consolidation',ok:'Consolidation advanced and recorded in the order history.'},
      note:'Orders from different sellers are never consolidated; each shipment stays attributable to its seller.'
    },
    backorders: {
      title:'Backorders', sub:'Pending items with estimated date, alternatives and customer communication.',
      stats:[{k:'Open backorders',v:'——',d:'Placeholder'},{k:'With estimated date',v:'——',d:'Placeholder'},{k:'Over 7 days',v:'——',d:'Needs action'},{k:'Released today',v:'——',d:'Placeholder'}],
      filters:['All','With estimated date','Without date','Over 7 days','Released','Cancelled'],
      list:{t:'Backorders',exp:true,cols:['Backorder','Order','SKU','Variant','Quantity','Customer','Estimated date','Priority','Communication','Alternatives','Status'],rows:[
        {c:['BO-2210','EC-10421-B','SKU-4102','—','——','M. Batista','2026-08-04','High','Sent 07:20','Similar SKU offered'],st:'warn',pill:'Awaiting stock'},
        {c:['BO-2208','EC-10419','SKU-2201','RD10','——','P. Almonte','2026-08-06','Normal','Sent 2026-07-26','—'],st:'warn',pill:'Awaiting stock'},
        {c:['BO-2204','EC-10398','SKU-3310','—','——','L. Ortega','—','Normal','Sent 2026-07-25','Cancellation offered'],st:'bad',pill:'No date'},
        {c:['BO-2199','EC-10390','SKU-1190','Pack of 10','——','J. Medina','2026-07-27','Normal','Sent 2026-07-24','—'],st:'ok',pill:'Released'}]},
      panels:[{t:'Handling',items:[{k:'Estimated date',v:'From the replenishment order'},{k:'Communication',v:'Automatic on creation and on change'},{k:'Alternatives',v:'Similar SKU or partial shipment'},{k:'No date after 7 days',v:'Cancellation offered'},{k:'Release',v:'Automatic when stock is received'}]}],
      note:'A backorder is released automatically when replenishment is received and confirmed at the warehouse.'
    },
    cancelled: {
      title:'Cancelled orders', sub:'Reason, preparation state at cancellation, released inventory and refund.',
      stats:[{k:'Cancelled today',v:'——',d:'Placeholder'},{k:'Cancelled after picking',v:'——',d:'Placeholder'},{k:'Pending refund',v:'——',d:'Needs action'},{k:'Labels invalidated',v:'——',d:'Placeholder'}],
      filters:['All','Customer request','Out of stock','Payment failed','Invalid address','Store cancellation'],
      list:{t:'Cancellations',exp:true,cols:['Order','Store','Reason','Cancelled at','Preparation state','Inventory released','Label','Refund','Customer notified','Owner','Status'],rows:[
        {c:['EC-10402','Miami Retail','Customer request','2026-07-25 10:12','Before picking','Yes','Not generated','Issued','Yes','Support'],st:'ok',pill:'Closed'},
        {c:['EC-10399','Caribe Store','Payment failed','2026-07-25 08:40','Before picking','Yes','Not generated','Not applicable','Yes','System'],st:'ok',pill:'Closed'},
        {c:['EC-10394','RD Import','Out of stock','2026-07-24 16:20','After picking','Yes · returned to location','Invalidated','Issued','Yes','Fulfillment'],st:'ok',pill:'Closed'},
        {c:['EC-10388','Miami Retail','Invalid address','2026-07-24 09:05','After packing','Pending','Invalidated','Pending','Yes','Support'],st:'warn',pill:'Pending refund'}]},
      panels:[{t:'Effects by state',items:[{k:'Before picking',v:'Reservation released · no label'},{k:'After picking',v:'Items returned to their locations'},{k:'After packing',v:'Parcel opened and items returned'},{k:'After dispatch',v:'Handled as a return'},{k:'Label',v:'Invalidated and rejected on scan'}]}],
      note:'A cancellation after packing requires the parcel to be opened and every item scanned back into its location.'
    }
  };
})();
