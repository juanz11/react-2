// Sellers, catalog & seller inventory (178–184) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ec2 = {
    shell: { portal:'E-commerce · sellers', account:'TR3SLOG · Fulfillment administration', signout:'Sign out', searchPh:'Search seller, SKU, variant or store',
      demo:'Placeholder figures', section:{sellers:'Sellers',catalog:'Catalog & inventory'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{ecmgr:'E-commerce manager',fmgr:'Fulfillment manager',selleradm:'Seller administrator',selleruser:'Seller user',invctl:'Inventory controller',picker:'Picker',packer:'Packer',returns:'Returns specialist',finance:'Finance',support:'Customer support',opsadm:'Operations administrator',sysadmin:'System administrator'} },
    nav: { sellers:'Seller management', onboard:'Seller onboarding', portal:'Seller portal', catalog:'Product catalog', variants:'Variants & attributes', sinv:'Seller inventory', isync:'Inventory sync' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the seller, store or state to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Changes are queued and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'Seller data is limited to authorized roles. Request access from an operations administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Seller and catalog changes keep an immutable history.',
      restricted:'Restricted to authorized roles' },
    sellers: {
      title:'Seller management', sub:'Seller profiles with stores, warehouses, billing and compliance state.',
      stats:[{k:'Active sellers',v:'——',d:'Placeholder'},{k:'Pending review',v:'——',d:'Placeholder'},{k:'Suspended',v:'——',d:'Needs action'},{k:'Orders this month',v:'——',d:'Placeholder'}],
      filters:['All','Draft','Pending review','Active','Suspended','Inactive','Rejected'],
      list:{t:'Sellers',exp:true,cols:['Seller','Trade name','Tax ID','Stores','Warehouses','SKUs','Orders (month)','Billing','Commission','Compliance','Status'],rows:[
        {c:['Distribuidora Caribe','Caribe Store','Recorded','1','Miami hub','——','——','Monthly','—— %','Complete'],st:'ok',pill:'Active'},
        {c:['Retail Miami LLC','Miami Retail','Recorded','1','Miami hub','——','——','Monthly','—— %','Complete'],st:'ok',pill:'Active'},
        {c:['Importadora RD','RD Import','Recorded','1','Santo Domingo','——','——','Monthly','—— %','Documents missing'],st:'warn',pill:'Pending review'},
        {c:['Textiles Santiago','Santiago Textil','Recorded','1','Santo Domingo','——','——','Monthly','—— %','Complete'],st:'ok',pill:'Active'},
        {c:['Nuevo Vendedor','—','Pending','0','—','0','0','—','—','Not started'],st:'neutral',pill:'Draft'}]},
      panels:[{t:'Seller profile · Distribuidora Caribe',items:[{k:'Legal name',v:'Distribuidora Caribe SRL'},{k:'Contacts',v:'Commercial · operations · billing'},{k:'Stores',v:'Caribe Store · Shopify'},{k:'Warehouses',v:'Miami hub'},{k:'Documents',v:'4 of 5 on file'},{k:'Status',v:'Active'}]}],
      note:'A seller can only be activated with complete documents and an approved compliance review.'
    },
    onboard: {
      title:'Seller onboarding · Nuevo Vendedor', sub:'Registration, documents and approvals before activation.',
      steps:{t:'Onboarding flow',items:['Registration','Documents received','Compliance review','Catalog loaded','Activated'],action:'Advance stage',ok:'Stage advanced and recorded in the audit history.'},
      form:{t:'Business registration',fields:[{l:'Legal name',ph:'Company legal name',span:1},{l:'Trade name',ph:'Name shown to customers',span:1},{l:'Tax information',ph:'Tax ID and jurisdiction',span:2},{l:'Representative identity',ph:'Name and identity document',span:2},{l:'Banking information',ph:'Account for settlements · verified separately',span:2},{l:'Stores to integrate',ph:'Shopify, WooCommerce, custom API',span:1},{l:'Initial inventory',ph:'Units to receive at the warehouse',span:1}],submit:'Save registration',ok:'Registration saved. Compliance review is required before activation.'},
      docs:{t:'Documents & policies',exp:true,cols:['Item','Type','Received','Reviewer','Status'],rows:[
        {c:['Certificate of incorporation','Document','2026-07-24','Compliance'],st:'ok',pill:'Received'},
        {c:['Tax registration','Document','2026-07-24','Compliance'],st:'ok',pill:'Received'},
        {c:['Representative ID','Document','—','Compliance'],st:'bad',pill:'Missing'},
        {c:['Bank letter','Document','—','Finance'],st:'bad',pill:'Missing'},
        {c:['Fulfillment terms','Policy','2026-07-25','Legal'],st:'ok',pill:'Accepted'},
        {c:['Returns policy','Policy','2026-07-25','Legal'],st:'ok',pill:'Accepted'}]},
      panels:[{t:'Activation',items:[{k:'Compliance approval',v:'Pending'},{k:'Banking verification',v:'Pending'},{k:'Catalog',v:'Not loaded'},{k:'Activation',v:'Blocked until approvals complete'},{k:'Reviewer',v:'C. Herrera'}]}],
      note:'No store integration is connected and no inventory is received until the seller is activated.'
    },
    portal: {
      title:'Seller portal · Caribe Store', sub:'What the seller sees: their own orders, products, inventory and settlements.',
      stats:[{k:'Orders today',v:'——',d:'Placeholder'},{k:'In preparation',v:'——',d:'Placeholder'},{k:'Shipped',v:'——',d:'Placeholder'},{k:'Returns',v:'——',d:'Placeholder'},{k:'Available inventory',v:'——',d:'Placeholder'},{k:'Balance',v:'$ ——',d:'Placeholder'}],
      orders:{t:'Recent orders',cols:['Order','Customer','Date','Total','Fulfillment','Shipping'],rows:[
        {c:['EC-10421','M. Batista','2026-07-27','$ ——','In preparation'],st:'info',pill:'Pending label'},
        {c:['EC-10410','R. Salas','2026-07-26','$ ——','Shipped'],st:'ok',pill:'In transit'},
        {c:['EC-10398','L. Ortega','2026-07-25','$ ——','Delivered'],st:'ok',pill:'Closed'},
        {c:['EC-10390','J. Medina','2026-07-24','$ ——','Returned'],st:'warn',pill:'RMA open'}]},
      panels:[{t:'Sections available to the seller',items:[{k:'Orders',v:'Own stores only'},{k:'Products',v:'Own catalog'},{k:'Inventory',v:'Own stock at each warehouse'},{k:'Returns',v:'Own RMAs'},{k:'Billing',v:'Own fees and settlements'},{k:'Support',v:'Tickets with TR3SLOG'}]},
        {t:'Data separation',items:[{k:'Other sellers',v:'Not visible'},{k:'Customer data',v:'Limited to their own orders'},{k:'Warehouse',v:'Own stock only'},{k:'Export',v:'Own data only'}]}],
      note:'Every seller sees only their own data; no query can cross into another seller’s records.'
    },
    catalog: {
      title:'Product catalog', sub:'Product master data per seller and sales channel.',
      filters:['All','Active','Inactive','Special handling','Restricted','Without location'],
      list:{t:'Products',exp:true,cols:['SKU','Product','Category','Variants','Weight','Dimensions','Price','Cost','Declared value','Barcode','Seller','Channel','Status'],rows:[
        {c:['SKU-2201','Cotton fabric roll','Textiles','3','—— lbs','—— in','$ ——','$ ——','$ ——','8412—','Retail Miami LLC','Shopify'],st:'ok',pill:'Active'},
        {c:['SKU-3310','Packaged food','Food','2','—— lbs','—— in','$ ——','$ ——','$ ——','8419—','Importadora RD','Custom API'],st:'ok',pill:'Active'},
        {c:['SKU-4102','Aluminium spare parts','Industrial','1','—— lbs','—— in','$ ——','$ ——','$ ——','8422—','Distribuidora Caribe','Shopify'],st:'ok',pill:'Active'},
        {c:['SKU-5008','Lithium batteries','Electronics','1','—— lbs','—— in','$ ——','$ ——','$ ——','8431—','Distribuidora Caribe','Shopify'],st:'warn',pill:'Restricted'},
        {c:['SKU-1190','Promotional material','Marketing','1','—— lbs','—— in','$ ——','$ ——','$ ——','8402—','Retail Miami LLC','WooCommerce'],st:'neutral',pill:'Inactive'}]},
      form:{t:'Product details',fields:[{l:'SKU',ph:'SKU-2201',span:1},{l:'Product name',ph:'Descriptive name',span:1},{l:'Category',ph:'Textiles, food, electronics…',span:1},{l:'Seller',ph:'Owning account',span:1},{l:'Price',ph:'$ ——',span:1},{l:'Cost',ph:'$ ——',span:1},{l:'Weight',ph:'—— lbs',span:1},{l:'Dimensions',ph:'L × W × H',span:1},{l:'Description',ph:'Text shown on the store',span:2},{l:'Images',ph:'Uploaded by the seller',span:2}],submit:'Save product',ok:'Product saved and queued for sync with its store.'},
      note:'A restricted product can be listed but never dispatched without the documentation its category requires.'
    },
    variants: {
      title:'Variants & attributes', sub:'One SKU, barcode and stock per variant.',
      filters:['All','Size','Colour','Material','Model','Presentation'],
      list:{t:'Variants · SKU-2201',exp:true,cols:['Variant SKU','Size','Colour','Material','Presentation','Weight','Dimensions','Barcode','Available','Status'],rows:[
        {c:['SKU-2201-BL10','10 m','Blue','Cotton','Roll','—— lbs','—— in','8412-1','——'],st:'ok',pill:'Active'},
        {c:['SKU-2201-BL20','20 m','Blue','Cotton','Roll','—— lbs','—— in','8412-2','——'],st:'ok',pill:'Active'},
        {c:['SKU-2201-RD10','10 m','Red','Cotton','Roll','—— lbs','—— in','8412-3','0'],st:'bad',pill:'Out of stock'}]},
      form:{t:'New variant',fields:[{l:'Variant SKU',ph:'SKU-2201-GR10',span:1},{l:'Barcode',ph:'8412-4',span:1},{l:'Size',ph:'10 m',span:1},{l:'Colour',ph:'Green',span:1},{l:'Material',ph:'Cotton',span:1},{l:'Presentation',ph:'Roll',span:1},{l:'Weight',ph:'—— lbs',span:1},{l:'Dimensions',ph:'L × W × H',span:1}],submit:'Create variant',ok:'Variant created with its own SKU and barcode.'},
      panels:[{t:'Rules',items:[{k:'Unique SKU',v:'One per variant'},{k:'Barcode',v:'One per variant'},{k:'Inventory',v:'Counted per variant'},{k:'Picking',v:'Scan validates the variant, not just the product'}]}],
      note:'Inventory, picking and labels always work at variant level to avoid shipping the wrong item.'
    },
    sinv: {
      title:'Seller inventory', sub:'Stock by state, warehouse and channel for each seller.',
      stats:[{k:'Available',v:'——',d:'Placeholder'},{k:'Reserved',v:'——',d:'Placeholder'},{k:'In preparation',v:'——',d:'Placeholder'},{k:'Returned',v:'——',d:'Placeholder'},{k:'Damaged',v:'——',d:'Placeholder'},{k:'Held',v:'——',d:'Placeholder'}],
      filters:['All sellers','Distribuidora Caribe','Retail Miami LLC','Importadora RD','By warehouse','By channel'],
      list:{t:'Inventory by SKU',exp:true,cols:['SKU','Variant','Seller','Warehouse','Channel','Available','Reserved','In preparation','Shipped','Returned','Damaged','Held','Status'],rows:[
        {c:['SKU-2201','BL10','Retail Miami LLC','Miami hub','Shopify','——','——','——','——','——','——','—'],st:'ok',pill:'Available'},
        {c:['SKU-2201','RD10','Retail Miami LLC','Miami hub','Shopify','0','——','—','——','——','—','—'],st:'bad',pill:'Out of stock'},
        {c:['SKU-3310','—','Importadora RD','Santo Domingo','Custom API','——','——','——','——','——','—','——'],st:'warn',pill:'Partially held'},
        {c:['SKU-4102','—','Distribuidora Caribe','Miami hub','Shopify','0','——','—','——','—','—','—'],st:'bad',pill:'Backorder'},
        {c:['SKU-5008','—','Distribuidora Caribe','Miami hub','Shopify','—','—','—','—','—','—','——'],st:'info',pill:'Held · restricted'}]},
      note:'Inventory is separated per seller: two sellers never share stock even with the same product.'
    },
    isync: {
      title:'Inventory synchronization', sub:'Stock pushed back to each store with safety stock and oversell prevention.',
      stats:[{k:'Synced today',v:'——',d:'Placeholder'},{k:'Differences',v:'——',d:'Needs review'},{k:'Oversells blocked',v:'——',d:'Placeholder'},{k:'Failed syncs',v:'——',d:'Needs action'}],
      filters:['All','By store','By product','With differences','Failed'],
      list:{t:'Sync log',exp:true,cols:['Run','Store','Scope','SKUs','Sent','Differences','Errors','Retries','Last sync','Status'],rows:[
        {c:['INV-4412','Caribe Store','Full','——','——','0','0','0','09:40'],st:'ok',pill:'Synced'},
        {c:['INV-4410','Miami Retail','By product','——','——','1','0','0','09:35'],st:'warn',pill:'Difference'},
        {c:['INV-4407','RD Import','Full','——','——','0','2','2','08:10'],st:'bad',pill:'Failed'},
        {c:['INV-4402','Santiago Textil','Full','——','——','0','0','0','07:50'],st:'ok',pill:'Synced'}]},
      toggles:{t:'Inventory rules',items:[
        {k:'Automatic sync after every confirmed movement',on:true},{k:'Keep safety stock per SKU',on:true},
        {k:'Block sales when available reaches zero',on:true},{k:'Allow overselling with backorder',on:false},
        {k:'Record differences between store and warehouse',on:true},{k:'Retry failed syncs automatically',on:true}]},
      panels:[{t:'Oversell prevention',items:[{k:'Reserved stock',v:'Not published as available'},{k:'Safety stock',v:'Subtracted from the published quantity'},{k:'Sync delay',v:'Store shows the last confirmed quantity'},{k:'Oversell detected',v:'Order held for review'}]}],
      note:'A difference between store and warehouse is recorded and reviewed; the warehouse quantity is always the source of truth.'
    }
  };
})();
