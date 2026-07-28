// Returns, RMA, inspection, refunds & disposition (200–206) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ec5 = {
    shell: { portal:'E-commerce · returns', account:'TR3SLOG · Fulfillment administration', signout:'Sign out', searchPh:'Scan or search RMA, order, SKU or refund',
      demo:'Placeholder figures', section:{returns:'Returns & RMA',resolution:'Resolution'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{ecmgr:'E-commerce manager',fmgr:'Fulfillment manager',selleradm:'Seller administrator',selleruser:'Seller user',invctl:'Inventory controller',picker:'Picker',packer:'Packer',returns:'Returns specialist',finance:'Finance',support:'Customer support',opsadm:'Operations administrator',sysadmin:'System administrator'} },
    nav: { requests:'Return requests', rma:'Return authorization', receive:'Return receiving', inspect:'Return inspection', refunds:'Refunds', exchanges:'Product exchanges', disposition:'Return disposition' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the store, reason or state to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Returns are limited to authorized roles. Request access from a fulfillment manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Return and refund history is immutable.',
      restricted:'Restricted to authorized roles' },
    requests: {
      title:'Return requests', sub:'Customer requests with reason, photos and requested resolution.',
      stats:[{k:'Open requests',v:'——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Needs action'},{k:'Approved today',v:'——',d:'Placeholder'},{k:'Return rate',v:'—— %',d:'Placeholder'}],
      filters:['All','Awaiting approval','Approved','Rejected','In transit','Received','Closed'],
      list:{t:'Requests',exp:true,cols:['Request','Order','Store','Customer','SKU','Quantity','Reason','Photos','Condition declared','Return method','Requested resolution','Status'],rows:[
        {c:['RR-3312','EC-10390','Miami Retail','J. Medina','SKU-1190','——','Wrong item received','3','Unopened','Carrier pickup','Exchange'],st:'warn',pill:'Awaiting approval'},
        {c:['RR-3310','EC-10398','RD Import','L. Ortega','SKU-3310','——','Damaged on arrival','4','Damaged','Drop-off','Refund'],st:'warn',pill:'Awaiting approval'},
        {c:['RR-3305','EC-10371','Caribe Store','R. Salas','SKU-2201','——','No longer needed','1','Unopened','Carrier pickup','Refund'],st:'ok',pill:'Approved'},
        {c:['RR-3298','EC-10360','Miami Retail','P. Almonte','SKU-4102','——','Not as described','2','Opened','Drop-off','Exchange'],st:'info',pill:'In transit'},
        {c:['RR-3290','EC-10344','Caribe Store','M. Batista','SKU-1190','——','Late delivery','1','Unopened','Drop-off','Refund'],st:'bad',pill:'Rejected · outside window'}]},
      form:{t:'Request review',fields:[{l:'Decision',ph:'Approve, request information or reject',span:1},{l:'Applicable policy',ph:'Seller policy · 30 days',span:1},{l:'Reason shared with the customer',ph:'Clear explanation of the decision',span:2}],submit:'Record decision',ok:'Decision recorded. The customer is notified with the stated reason.'},
      note:'A request outside the policy window can still be approved as an exception, with the reason recorded.'
    },
    rma: {
      title:'Return authorization', sub:'RMA with applicable policy, deadline, label and instructions.',
      filters:['All','Issued','In transit','Received','Expired','Closed'],
      list:{t:'RMAs',exp:true,cols:['RMA','Request','Order','Customer','SKU','Quantity','Reason','Policy','Deadline','Label','Instructions','Status'],rows:[
        {c:['RMA-2210','RR-3305','EC-10371','R. Salas','SKU-2201','——','No longer needed','30 days','2026-08-10','Issued','Original packaging'],st:'ok',pill:'Issued'},
        {c:['RMA-2208','RR-3298','EC-10360','P. Almonte','SKU-4102','——','Not as described','30 days','2026-08-05','Issued','Include accessories'],st:'info',pill:'In transit'},
        {c:['RMA-2204','RR-3288','EC-10331','J. Medina','SKU-3310','——','Damaged','30 days','2026-07-30','Issued','Photograph before packing'],st:'ok',pill:'Received'},
        {c:['RMA-2199','RR-3275','EC-10310','L. Ortega','SKU-1190','——','Wrong item','30 days','2026-07-20','Issued','—'],st:'bad',pill:'Expired'}]},
      form:{t:'Issue RMA',fields:[{l:'Request',ph:'RR-3312',span:1},{l:'Applicable policy',ph:'Seller policy · 30 days',span:1},{l:'Return deadline',ph:'YYYY-MM-DD',span:1},{l:'Return method',ph:'Carrier pickup or drop-off',span:1},{l:'Instructions for the customer',ph:'How to pack and what to include',span:2}],submit:'Issue RMA and label',ok:'RMA issued with return label and instructions sent to the customer.'},
      panels:[{t:'Policy applied',items:[{k:'Window',v:'30 days from delivery'},{k:'Condition',v:'Unopened or as described'},{k:'Return shipping',v:'Paid by seller if our error'},{k:'Restocking fee',v:'Per seller policy'},{k:'Exclusions',v:'Perishable and personalized items'}]}],
      note:'An expired RMA is not received automatically: the warehouse holds the parcel and support decides.'
    },
    receive: {
      title:'Return receiving', sub:'Scan the return against its RMA and record condition on arrival.',
      scan:{t:'Scan return',hint:'Scan the RMA label or the original tracking',ph:'Scan RMA or tracking',action:'Register return',ok:'Return registered',okLabel:'Registered',failLabel:'RMA not found',empty:'Scan the RMA first.',now:'just now',
        recent:[{code:'RMA-2204',at:'10:02',ok:true},{code:'RMA-2208',at:'09:58',ok:true},{code:'RMA-2199',at:'09:50',ok:false}]},
      list:{t:'Returns received',exp:true,cols:['Return','RMA','Original order','SKU','Quantity expected','Quantity received','Condition on arrival','Photos','Differences','Clerk','Status'],rows:[
        {c:['RET-E-1120','RMA-2204','EC-10331','SKU-3310','——','——','Damaged packaging','3','—','R. Soto'],st:'warn',pill:'Awaiting inspection'},
        {c:['RET-E-1118','RMA-2208','EC-10360','SKU-4102','——','——','Opened · complete','2','—','R. Soto'],st:'warn',pill:'Awaiting inspection'},
        {c:['RET-E-1115','RMA-2210','EC-10371','SKU-2201','——','—','—','—','Not arrived','—'],st:'neutral',pill:'In transit'},
        {c:['RET-E-1109','—','EC-10310','SKU-1190','—','——','Unidentified','2','No RMA','R. Soto'],st:'bad',pill:'Held · no RMA'}]},
      form:{t:'Receipt · RET-E-1120',fields:[{l:'Quantity received',ph:'3',span:1},{l:'Condition on arrival',ph:'Unopened, opened, damaged…',span:1},{l:'Accessories included',ph:'Yes, partial, no',span:1},{l:'Temporary location',ph:'RET-01',span:1},{l:'Differences',ph:'Missing items or unexpected contents',span:2}],submit:'Confirm receipt',ok:'Return receipt confirmed and queued for inspection.'},
      note:'A parcel without an RMA is held in the returns area until support identifies the order.'
    },
    inspect: {
      title:'Return inspection', sub:'Result with evidence and approval, which drives the disposition.',
      filters:['All','Restock','Repack','Repair','Return to seller','Reject','Liquidate','Donate','Discard'],
      list:{t:'Inspections',exp:true,cols:['Inspection','Return','SKU','Condition','Complete','Photos','Result','Evidence','Inspector','Approval','Status'],rows:[
        {c:['INS-E-4412','RET-E-1118','SKU-4102','Opened · unused','Yes','3','Restock','Photos · checklist','A. Duarte','Approved'],st:'ok',pill:'Closed'},
        {c:['INS-E-4410','RET-E-1120','SKU-3310','Damaged','Yes','4','Return to seller','Photos · report','A. Duarte','Pending'],st:'warn',pill:'Awaiting approval'},
        {c:['INS-E-4407','RET-E-1112','SKU-2201','Used','No','2','Reject return','Photos','A. Duarte','Approved'],st:'bad',pill:'Rejected'},
        {c:['INS-E-4402','RET-E-1105','SKU-1190','Unopened','Yes','2','Restock','Photos','A. Duarte','Approved'],st:'ok',pill:'Closed'}]},
      form:{t:'Inspection result',fields:[{l:'Condition',ph:'Unopened, opened, used, damaged',span:1},{l:'Result',ph:'Restock, repack, repair, return to seller…',span:1},{l:'Evidence',ph:'Photos and checklist attached',span:1},{l:'Approval',ph:'Returns specialist or manager',span:1},{l:'Notes',ph:'What was verified and what was decided',span:2}],submit:'Record result',ok:'Inspection result recorded. Disposition and refund follow from it.'},
      panels:[{t:'Possible results',items:[{k:'Restock',v:'Returns to available inventory'},{k:'Repack',v:'Charged as a service'},{k:'Repair',v:'If the seller allows it'},{k:'Return to seller',v:'Shipped back to the seller'},{k:'Reject return',v:'Customer notified with evidence'},{k:'Liquidate · donate · discard',v:'Seller authorization required'}]}],
      note:'Nothing re-enters available inventory without an approved inspection recording its condition.'
    },
    refunds: {
      title:'Return refunds', sub:'Amount, taxes and shipping with approval and customer notification.',
      stats:[{k:'Refunds this month',v:'$ ——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Needs action'},{k:'Issued today',v:'——',d:'Placeholder'},{k:'Average processing',v:'—— days',d:'Placeholder'}],
      filters:['All','Awaiting approval','Approved','Issued','Rejected','Partial'],
      list:{t:'Refunds',exp:true,cols:['Refund','RMA','Order','Customer','Product amount','Taxes','Shipping','Discount','Total','Payment method','Approval','Reference','Notified','Status'],rows:[
        {c:['RF-2210','RMA-2204','EC-10331','J. Medina','$ ——','$ ——','$ ——','$ ——','$ ——','Card ····4242','Pending','—','—'],st:'warn',pill:'Awaiting approval'},
        {c:['RF-2208','RMA-2208','EC-10360','P. Almonte','$ ——','$ ——','$ ——','$ ——','$ ——','Card ····1881','Approved','rf_ph_0002','Yes'],st:'ok',pill:'Issued'},
        {c:['RF-2204','RMA-2196','EC-10322','R. Salas','$ ——','$ ——','—','$ ——','$ ——','Card ····9002','Approved','rf_ph_0003','Yes'],st:'ok',pill:'Issued · partial'},
        {c:['RF-2199','RMA-2188','EC-10305','L. Ortega','—','—','—','—','—','—','Rejected','—','Yes'],st:'bad',pill:'Rejected'}]},
      form:{t:'Refund request',fields:[{l:'RMA',ph:'RMA-2204',span:1},{l:'Product amount',ph:'$ ——',span:1},{l:'Taxes',ph:'$ ——',span:1},{l:'Shipping refunded',ph:'$ —— or none',span:1},{l:'Payment method',ph:'Original method',span:1},{l:'Reason',ph:'Inspection result and policy applied',span:1}],submit:'Submit for approval',ok:'Refund submitted for approval. It is issued only after approval.'},
      panels:[{t:'Refund rules',items:[{k:'Shipping',v:'Refunded when the error is ours'},{k:'Restocking fee',v:'Per seller policy'},{k:'Method',v:'Always the original payment method'},{k:'Approval',v:'Finance above the configured limit'},{k:'Notification',v:'Automatic on issue'}]}],
      note:'A refund is never issued before the inspection result and the required approval are recorded.'
    },
    exchanges: {
      title:'Product exchanges', sub:'Returned item, replacement item, price difference and new shipment.',
      filters:['All','Awaiting stock','Ready to ship','Shipped','With payment due','Closed'],
      list:{t:'Exchanges',exp:true,cols:['Exchange','RMA','Order','Customer','Returned item','Replacement item','Availability','Price difference','Additional payment','Partial refund','New label','Status'],rows:[
        {c:['EX-1120','RMA-2208','EC-10360','P. Almonte','SKU-4102','SKU-4102 · correct variant','Available','$ 0','—','—','Pending'],st:'ok',pill:'Ready to ship'},
        {c:['EX-1118','RMA-2196','EC-10322','R. Salas','SKU-2201 · RD10','SKU-2201 · BL10','Available','+$ ——','Requested','—','Pending'],st:'warn',pill:'Awaiting payment'},
        {c:['EX-1115','RMA-2190','EC-10312','J. Medina','SKU-3310','SKU-3310','Out of stock','$ 0','—','Offered','—'],st:'bad',pill:'Awaiting stock'},
        {c:['EX-1109','RMA-2182','EC-10298','M. Batista','SKU-1190','SKU-1190 · larger pack','Available','+$ ——','Paid','—','Printed'],st:'ok',pill:'Shipped'}]},
      form:{t:'New exchange',fields:[{l:'RMA',ph:'RMA-2208',span:1},{l:'Returned item',ph:'SKU and variant',span:1},{l:'Replacement item',ph:'SKU and variant',span:1},{l:'Price difference',ph:'+$ —— or -$ ——',span:1},{l:'Resolution',ph:'Additional payment or partial refund',span:2}],submit:'Create exchange',ok:'Exchange created. The replacement ships once stock and payment are confirmed.'},
      panels:[{t:'Rules',items:[{k:'Stock',v:'Replacement reserved when available'},{k:'Price difference',v:'Charged or refunded per policy'},{k:'Shipping',v:'New label for the replacement'},{k:'No stock',v:'Refund offered instead'},{k:'History',v:'Both items linked to the order'}]}],
      note:'An exchange ships only when the replacement is reserved and any additional payment is confirmed.'
    },
    disposition: {
      title:'Return disposition', sub:'Final destination of returned goods with evidence, approval and recorded cost.',
      stats:[{k:'Awaiting disposition',v:'——',d:'Needs action'},{k:'Restocked (month)',v:'——',d:'Placeholder'},{k:'Returned to seller',v:'——',d:'Placeholder'},{k:'Discarded',v:'——',d:'Placeholder'}],
      filters:['All','Restock','Repair','Refurbish','Liquidate','Return to seller','Donate','Destroy'],
      list:{t:'Dispositions',exp:true,cols:['Disposition','Return','SKU','Quantity','Inspection result','Action','Evidence','Approval','Cost','Owner','Status'],rows:[
        {c:['DSP-E-2210','RET-E-1118','SKU-4102','——','Restock','Restock','Photos','Approved','$ ——','A. Duarte'],st:'ok',pill:'Completed'},
        {c:['DSP-E-2208','RET-E-1120','SKU-3310','——','Return to seller','Ship to seller','Photos · report','Pending','$ ——','A. Duarte'],st:'warn',pill:'Awaiting approval'},
        {c:['DSP-E-2204','RET-E-1112','SKU-2201','——','Reject return','Return to customer','Photos','Approved','$ ——','Support'],st:'info',pill:'Shipped back'},
        {c:['DSP-E-2199','RET-E-1098','SKU-3402','——','Damaged','Destroy','Photos · certificate','Approved','$ ——','C. Herrera'],st:'neutral',pill:'Completed'}]},
      form:{t:'Record disposition',fields:[{l:'Return',ph:'RET-E-1120',span:1},{l:'Action',ph:'Restock, repair, liquidate, destroy…',span:1},{l:'Evidence',ph:'Photos, certificate, report',span:1},{l:'Cost',ph:'$ ——',span:1},{l:'Seller authorization',ph:'Required for liquidate, donate and destroy',span:2}],submit:'Record disposition',ok:'Disposition recorded with evidence and approval.'},
      panels:[{t:'Authorization by action',items:[{k:'Restock',v:'Returns specialist'},{k:'Repair or refurbish',v:'Seller authorization'},{k:'Liquidate',v:'Seller authorization'},{k:'Donate',v:'Seller authorization · not enabled by default'},{k:'Destroy',v:'Seller authorization and certificate'},{k:'Return to seller',v:'Shipping cost per agreement'}]}],
      note:'Liquidation, donation and destruction always require written seller authorization and recorded evidence.'
    }
  };
})();
