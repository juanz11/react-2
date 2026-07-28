// E-commerce integrations & orders (171–177) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ec1 = {
    shell: { portal:'E-commerce · orders', account:'TR3SLOG · Fulfillment administration', signout:'Sign out', searchPh:'Search order, store, SKU or customer',
      demo:'Placeholder figures', section:{integrations:'Stores & sync',orders:'Orders'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{ecmgr:'E-commerce manager',fmgr:'Fulfillment manager',selleradm:'Seller administrator',selleruser:'Seller user',invctl:'Inventory controller',picker:'Picker',packer:'Packer',returns:'Returns specialist',finance:'Finance',support:'Customer support',opsadm:'Operations administrator',sysadmin:'System administrator'} },
    nav: { ecdash:'Fulfillment dashboard', stores:'Store integrations', cfg:'Integration settings', sync:'Order sync', inbox:'Unified order inbox', order:'Order detail', validate:'Order validation' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the store, channel or date to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans and updates are queued and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'This module is limited to authorized roles. Request access from an operations administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Order and sync history is immutable.',
      restricted:'Restricted to authorized roles' },
    ecdash: {
      title:'E-commerce & fulfillment dashboard', sub:'Order flow by store, seller and warehouse.',
      stats:[{k:'Orders received today',v:'——',d:'Placeholder'},{k:'Pending',v:'——',d:'Placeholder'},{k:'In preparation',v:'——',d:'Placeholder'},{k:'Ready to dispatch',v:'——',d:'Placeholder'},{k:'Shipped',v:'——',d:'Placeholder'},{k:'With incidents',v:'——',d:'Needs action'}],
      filters:['All stores','Shopify','WooCommerce','Custom API','Miami hub','Today','This week'],
      stores:{t:'Performance by store',exp:true,cols:['Store','Channel','Seller','Orders','In preparation','Shipped','Returned','Average fulfillment','Status'],rows:[
        {c:['Caribe Store','Shopify','Distribuidora Caribe','——','——','——','——','—— h'],st:'ok',pill:'Connected'},
        {c:['Miami Retail','WooCommerce','Retail Miami LLC','——','——','——','——','—— h'],st:'ok',pill:'Connected'},
        {c:['RD Import','Custom API','Importadora RD','——','——','——','——','—— h'],st:'warn',pill:'Sync errors'},
        {c:['Santiago Textil','Custom API','Textiles Santiago','——','——','——','——','—— h'],st:'ok',pill:'Connected'}]},
      inv:{t:'Inventory alerts',cols:['SKU','Seller','Available','Reserved','Reorder point','Alert'],rows:[
        {c:['SKU-2201','Retail Miami LLC','——','——','——'],st:'warn',pill:'Low stock'},
        {c:['SKU-4102','Distribuidora Caribe','0','——','——'],st:'bad',pill:'Out of stock'},
        {c:['SKU-3310','Importadora RD','——','——','——'],st:'warn',pill:'Near expiry'},
        {c:['SKU-5008','Distribuidora Caribe','——','——','——'],st:'info',pill:'Held'}]},
      note:'Figures are placeholders until each store integration is authorized and synchronizing.'
    },
    stores: {
      title:'Store integration center', sub:'Only integrations that are implemented and functional are shown as connected.',
      filters:['All','Connected','With errors','Not implemented'],
      list:{t:'Integrations',exp:true,cols:['Platform','Store','Seller','Connected on','Last sync','Errors','Orders imported','Products synced','Inventory synced','Status'],rows:[
        {c:['Shopify','Caribe Store','Distribuidora Caribe','2026-03-12','2026-07-27 09:40','0','——','——','——'],st:'ok',pill:'Connected'},
        {c:['WooCommerce','Miami Retail','Retail Miami LLC','2026-04-02','2026-07-27 09:38','0','——','——','——'],st:'ok',pill:'Connected'},
        {c:['Custom API','RD Import','Importadora RD','2026-05-20','2026-07-27 08:10','3','——','——','——'],st:'warn',pill:'Sync errors'},
        {c:['Amazon','—','—','—','—','—','—','—','—'],st:'neutral',pill:'Not implemented'},
        {c:['eBay','—','—','—','—','—','—','—','—'],st:'neutral',pill:'Not implemented'},
        {c:['Etsy','—','—','—','—','—','—','—','—'],st:'neutral',pill:'Not implemented'},
        {c:['Walmart Marketplace','—','—','—','—','—','—','—','—'],st:'neutral',pill:'Not implemented'}]},
      panels:[{t:'What each state means',items:[{k:'Connected',v:'Credentials valid and syncing'},{k:'Sync errors',v:'Connected with failed operations'},{k:'Not implemented',v:'No integration available yet'},{k:'Disconnect',v:'Stops imports · history kept'}]}],
      note:'Amazon, eBay, Etsy and Walmart appear as not implemented: they are never shown as active until the integration exists and works.'
    },
    cfg: {
      title:'Integration settings · Caribe Store', sub:'Credentials, assigned warehouse and import rules per store.',
      form:{t:'Connection',fields:[{l:'Store name',ph:'Caribe Store',span:1},{l:'Platform',ph:'Shopify',span:1},{l:'URL or domain',ph:'store.example.com',span:2},{l:'API credentials',ph:'Stored encrypted · never displayed',span:2},{l:'Environment',ph:'Production or sandbox',span:1},{l:'Currency',ph:'USD',span:1},{l:'Language',ph:'Spanish',span:1},{l:'Assigned warehouse',ph:'Miami hub',span:1}],submit:'Save and test connection',ok:'Settings saved. Connection test executed against the configured environment.'},
      toggles:{t:'Import rules',items:[
        {k:'Import paid orders only',on:true},{k:'Import orders with pending payment',on:false},
        {k:'Import cancellations',on:true},{k:'Import returns',on:true},
        {k:'Sync inventory back to the store',on:true},{k:'Sync shipping status and tracking',on:true},
        {k:'Fulfil unknown SKUs automatically',on:false}]},
      panels:[{t:'Status mapping',items:[{k:'Store · paid',v:'TR3SLOG · validated'},{k:'Store · fulfilled',v:'TR3SLOG · shipped'},{k:'Store · cancelled',v:'TR3SLOG · cancelled'},{k:'Store · refunded',v:'TR3SLOG · refunded'},{k:'Unmapped',v:'Sent to manual review'}]},
        {t:'Taxes & shipping',items:[{k:'Taxes',v:'Taken from the store'},{k:'Shipping cost',v:'Taken from the store'},{k:'Fulfillment method',v:'Warehouse pick & pack'},{k:'Test connection',v:'Last run 2026-07-27 09:40'}]}],
      note:'Credentials are stored encrypted and never displayed again after saving.'
    },
    sync: {
      title:'Order synchronization', sub:'Automatic, scheduled and webhook sync with duplicate prevention and retries.',
      stats:[{k:'Synced today',v:'——',d:'Placeholder'},{k:'Duplicates blocked',v:'——',d:'Placeholder'},{k:'With errors',v:'——',d:'Needs review'},{k:'Awaiting manual review',v:'——',d:'Placeholder'}],
      filters:['All','Pending','Syncing','Imported','Duplicate','With error','Needs review'],
      list:{t:'Sync log',exp:true,cols:['Run','Store','Method','Started','Orders read','Imported','Duplicates','Errors','Retries','Status'],rows:[
        {c:['SYN-8812','Caribe Store','Webhook','09:40','——','——','——','0','0'],st:'ok',pill:'Imported'},
        {c:['SYN-8810','Miami Retail','Scheduled','09:30','——','——','——','0','0'],st:'ok',pill:'Imported'},
        {c:['SYN-8807','RD Import','Manual','08:10','——','——','——','3','2'],st:'bad',pill:'With error'},
        {c:['SYN-8802','Caribe Store','Webhook','07:55','——','——','1','0','0'],st:'warn',pill:'Duplicate blocked'}]},
      panels:[{t:'Duplicate prevention',items:[{k:'Key',v:'Store + external order number'},{k:'Repeated webhook',v:'Ignored and logged'},{k:'Manual re-import',v:'Blocked if it already exists'},{k:'Result',v:'One order per external order'}]},
        {t:'Errors & retries',items:[{k:'Retries',v:'3 attempts with backoff'},{k:'Persistent error',v:'Sent to manual review'},{k:'Unknown SKU',v:'Order held'},{k:'Notification',v:'E-commerce manager'}]}],
      steps:{t:'Sync flow',items:['Pending','Syncing','Imported','Validated','Available for fulfillment'],action:'Run sync',ok:'Synchronization executed and recorded in the history.'},
      note:'A failed sync never creates partial orders: the order is imported completely or sent to review.'
    },
    inbox: {
      title:'Unified order inbox', sub:'Every channel in one queue, with data separated per seller.',
      stats:[{k:'Orders in queue',v:'——',d:'Placeholder'},{k:'Awaiting validation',v:'——',d:'Placeholder'},{k:'High priority',v:'——',d:'Placeholder'},{k:'With incidents',v:'——',d:'Needs action'}],
      filters:['All channels','Shopify','WooCommerce','Custom API','Awaiting validation','In preparation','Shipped','With incident'],
      list:{t:'Orders',exp:true,cols:['Order','Channel','Store','Seller','Customer','Date','Total','Currency','Payment','Fulfillment','Shipping','Warehouse','Priority','Incidents','Status'],rows:[
        {c:['EC-10421','Shopify','Caribe Store','Distribuidora Caribe','M. Batista','2026-07-27','$ ——','USD','Paid','In preparation','—','Miami hub','High','—'],st:'info',pill:'In preparation'},
        {c:['EC-10418','WooCommerce','Miami Retail','Retail Miami LLC','J. Medina','2026-07-27','$ ——','USD','Paid','Ready','Label printed','Miami hub','Normal','—'],st:'ok',pill:'Ready to dispatch'},
        {c:['EC-10415','Custom API','RD Import','Importadora RD','L. Ortega','2026-07-26','$ ——','USD','Pending','Held','—','Santo Domingo','Normal','Payment'],st:'warn',pill:'Held'},
        {c:['EC-10410','Shopify','Caribe Store','Distribuidora Caribe','R. Salas','2026-07-26','$ ——','USD','Paid','Shipped','In transit','Miami hub','Normal','—'],st:'ok',pill:'Shipped'},
        {c:['EC-10402','WooCommerce','Miami Retail','Retail Miami LLC','P. Almonte','2026-07-25','$ ——','USD','Refunded','Cancelled','—','Miami hub','Low','Cancelled'],st:'neutral',pill:'Cancelled'}]},
      note:'A seller user only sees the orders of their own stores; the warehouse sees the orders assigned to its facility.'
    },
    order: {
      title:'Order EC-10421 · Caribe Store', sub:'Customer, items, totals and complete event history.',
      panels:[{t:'Customer & addresses',items:[{k:'Customer',v:'M. Batista'},{k:'Contact',v:'Recorded'},{k:'Billing address',v:'Santo Domingo, DO'},{k:'Delivery address',v:'Santo Domingo, DO'},{k:'Delivery method',v:'Standard · 2–3 days'}]},
        {t:'Totals',items:[{k:'Subtotal',v:'$ ——'},{k:'Discount',v:'$ ——'},{k:'Taxes',v:'$ ——'},{k:'Shipping',v:'$ ——'},{k:'Total',v:'$ ——'},{k:'Payment status',v:'Paid'}]},
        {t:'Status',items:[{k:'Fulfillment',v:'In preparation'},{k:'Warehouse',v:'Miami hub'},{k:'Shipping',v:'Pending label'},{k:'SLA',v:'Dispatch before 16:00'},{k:'Priority',v:'High'}]}],
      items:{t:'Items',exp:true,cols:['SKU','Product','Variant','Quantity','Price','Discount','Taxes','Line total','Availability'],rows:[
        {c:['SKU-2201','Cotton fabric roll','Blue · 10 m','——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'Available'},
        {c:['SKU-4102','Aluminium spare parts','—','——','$ ——','$ ——','$ ——','$ ——'],st:'bad',pill:'Out of stock'},
        {c:['SKU-1190','Promotional material','Pack of 10','——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'Available'}]},
      timeline:{t:'Order history',items:[
        {t:'Order received',d:'2026-07-27 07:12 · Shopify webhook'},
        {t:'Payment confirmed',d:'2026-07-27 07:12 · store'},
        {t:'Validated',d:'2026-07-27 07:15 · automatic rules'},
        {t:'Inventory reserved',d:'2026-07-27 07:16 · 2 of 3 lines'},
        {t:'Backorder created',d:'2026-07-27 07:16 · SKU-4102'},
        {t:'Picking assigned',d:'2026-07-27 08:40 · L. Rosario'}]},
      form:{t:'Internal note',fields:[{l:'Note',ph:'Visible to the fulfillment team only',span:2}],submit:'Save note',ok:'Internal note saved to the order history.'},
      note:'Documents, invoices and labels attach to the order and stay in its immutable history.'
    },
    validate: {
      title:'Order validation', sub:'Automatic checks with a clear result and a reason for every hold.',
      filters:['All','Approved','Needs review','Held','Rejected','Awaiting information'],
      list:{t:'Validation results',exp:true,cols:['Order','Store','Address','Availability','Payment','SKU','Restrictions','Country','Delivery method','Result'],rows:[
        {c:['EC-10421','Caribe Store','Valid','Partial','Paid','Known','—','Allowed','Available'],st:'warn',pill:'Needs review'},
        {c:['EC-10418','Miami Retail','Valid','Complete','Paid','Known','—','Allowed','Available'],st:'ok',pill:'Approved'},
        {c:['EC-10415','RD Import','Valid','Complete','Pending','Known','—','Allowed','Available'],st:'warn',pill:'Held · payment'},
        {c:['EC-10409','Caribe Store','Incomplete','Complete','Paid','Known','—','Allowed','Available'],st:'warn',pill:'Awaiting information'},
        {c:['EC-10405','RD Import','Valid','Complete','Paid','Unknown','Restricted item','Allowed','Available'],st:'bad',pill:'Rejected'}]},
      toggles:{t:'Automatic checks',items:[
        {k:'Validate delivery address',on:true},{k:'Require confirmed payment',on:true},
        {k:'Check inventory availability',on:true},{k:'Block unknown SKUs',on:true},
        {k:'Check product restrictions by country',on:true},{k:'Approve high-value orders automatically',on:false}]},
      panels:[{t:'Result effects',items:[{k:'Approved',v:'Reserves inventory and enters the queue'},{k:'Needs review',v:'Waits for a human decision'},{k:'Held',v:'No reservation until released'},{k:'Rejected',v:'Reason sent to the store'},{k:'Awaiting information',v:'Customer contacted'}]}],
      note:'Validation flags risks and inconsistencies for review; it never accuses a customer of fraud.'
    }
  };
})();
