// Carriers, billing, analytics & config (207–220) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.ec6 = {
    shell: { portal:'E-commerce · shipping & billing', account:'TR3SLOG · Fulfillment administration', signout:'Sign out', searchPh:'Search carrier, tracking, invoice, incident or setting',
      demo:'Placeholder figures', section:{shipping:'Shipping & tracking',commercial:'Billing, analytics & settings'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{ecmgr:'E-commerce manager',fmgr:'Fulfillment manager',selleradm:'Seller administrator',selleruser:'Seller user',invctl:'Inventory controller',picker:'Picker',packer:'Packer',returns:'Returns specialist',finance:'Finance',support:'Customer support',opsadm:'Operations administrator',sysadmin:'System administrator'} },
    nav: { carriers:'E-commerce carriers', shipmethod:'Shipping method selection', tracking:'Order tracking', notifications:'Order notifications', fbilling:'Fulfillment billing', srates:'Seller rates', settlements:'Seller settlements', ecreports:'E-commerce reports', analytics:'Fulfillment analytics', incidents:'E-commerce incidents', disputes:'Seller disputes', sla:'Fulfillment SLA', channelcfg:'Sales channel settings', fulfilcfg:'General fulfillment settings' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the store, carrier or period to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Updates are queued and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'This module is limited to authorized roles. Request access from an operations administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'History', auditNote:'Rate, settlement and configuration changes keep an immutable history.',
      restricted:'Restricted to authorized roles' },
    carriers: {
      title:'E-commerce carriers', sub:'Services, coverage, rates and performance per carrier.',
      filters:['All','Connected','Manual','Suspended','Last mile','Ground','Air'],
      list:{t:'Carriers',exp:true,cols:['Carrier','Services','Coverage','Rates','Estimated transit','Integration','Performance','Errors','Seller preference','Status'],rows:[
        {c:['Own fleet','Standard · same day','US · PR','Agreed','1–3 days','Native','—— % on time','0','Default'],st:'ok',pill:'Active'},
        {c:['Última Milla PR','Last mile','PR','Per stop','Same day','Manual','—— % on time','0','Retail Miami LLC'],st:'ok',pill:'Active'},
        {c:['Caribe Freight Lines','Consolidated · ground','US · PR · DO','Tender','3–7 days','Manual','—— % on time','1','Distribuidora Caribe'],st:'ok',pill:'Active'},
        {c:['Antillas Air Cargo','Air','US · PR · DO','Per kg','1–2 days','Manual','—— % on time','0','Importadora RD'],st:'warn',pill:'Review due'},
        {c:['External label API','—','—','—','—','Not implemented','—','—','—'],st:'neutral',pill:'Not implemented'}]},
      panels:[{t:'Integration state',items:[{k:'Native',v:'Own fleet · tracking in the platform'},{k:'Manual',v:'Label and tracking entered by the team'},{k:'Not implemented',v:'No automatic label purchase yet'},{k:'Effect',v:'Manual carriers need tracking entry'}]}],
      note:'Automatic label purchase from external carriers is not implemented; those services are never shown as connected.'
    },
    shipmethod: {
      title:'Shipping method selection', sub:'Options compared by cost, transit time and restrictions, with the reason for the recommendation.',
      list:{t:'Options · order EC-10424',exp:true,cols:['Carrier','Service','Cost','Estimated transit','Meets SLA','Restrictions','Inventory','Seller preference','Customer preference','Recommendation'],rows:[
        {c:['Own fleet','Standard','$ ——','2 days','Yes','—','Available','Default','Standard'],st:'ok',pill:'Recommended'},
        {c:['Own fleet','Same day','$ ——','Same day','Yes','Cut-off 12:00','Available','—','—'],st:'info',pill:'Alternative'},
        {c:['Última Milla PR','Last mile','$ ——','Same day','Yes','PR only','Available','—','—'],st:'info',pill:'Alternative'},
        {c:['Antillas Air Cargo','Air','$ ——','1 day','Yes','No lithium','Available','—','—'],st:'warn',pill:'Higher cost'}]},
      panels:[{t:'Why this recommendation',items:[{k:'Destination',v:'Within the standard coverage zone'},{k:'Weight and dimensions',v:'Within the service limits'},{k:'Cost',v:'Lowest among options meeting the SLA'},{k:'SLA',v:'Delivery within the promised window'},{k:'Restrictions',v:'No restricted items in the order'},{k:'Preferences',v:'Seller default and customer choice respected'}]},
        {t:'Override',items:[{k:'Allowed',v:'Yes, with a recorded reason'},{k:'Recorded',v:'User, reason and cost difference'},{k:'Effect',v:'Label is generated for the chosen service'}]}],
      note:'The customer’s chosen service always takes precedence when it is available and meets the restrictions.'
    },
    tracking: {
      title:'Order tracking', sub:'Order, fulfillment and shipping status with events and proof of delivery.',
      stats:[{k:'In transit',v:'——',d:'Placeholder'},{k:'Delivered today',v:'——',d:'Placeholder'},{k:'With exception',v:'——',d:'Needs action'},{k:'On-time delivery',v:'—— %',d:'Placeholder'}],
      filters:['All','In transit','Out for delivery','Delivered','With exception','Returned'],
      list:{t:'Shipments',exp:true,cols:['Order','Tracking','Carrier','Service','Shipped','ETA','Last event','Exceptions','Proof of delivery','Notifications','Status'],rows:[
        {c:['EC-10410','TR3-884590','Own fleet','Standard','2026-07-26','2026-07-28','Out for delivery','—','—','3 sent'],st:'info',pill:'Out for delivery'},
        {c:['EC-10398','TR3-884570','Última Milla PR','Last mile','2026-07-25','2026-07-26','Delivered','—','Signature · photo','4 sent'],st:'ok',pill:'Delivered'},
        {c:['EC-10426','TR3-884608','Caribe Freight Lines','Consolidated','2026-07-27','2026-08-01','In transit','—','—','2 sent'],st:'info',pill:'In transit'},
        {c:['EC-10371','TR3-884520','Own fleet','Standard','2026-07-24','2026-07-26','Failed delivery','Recipient absent','—','5 sent'],st:'bad',pill:'Exception'}]},
      timeline:{t:'Events · EC-10410',items:[
        {t:'Label generated',d:'2026-07-26 09:32'},
        {t:'Handed to carrier',d:'2026-07-26 10:15 · own fleet'},
        {t:'In transit',d:'2026-07-27 06:40'},
        {t:'Out for delivery',d:'2026-07-28 07:50 · route RT-4419'},
        {t:'Estimated delivery',d:'2026-07-28 before 14:00'}]},
      note:'Tracking for manual carriers shows the events the team records; automatic updates require an implemented integration.'
    },
    notifications: {
      title:'Order notifications', sub:'Customer messages per event in the three supported languages.',
      filters:['All','Email','SMS','Push','Active','Draft'],
      list:{t:'Notifications',exp:true,cols:['Event','Channel','Languages','Audience','Trigger','Last sent','Sent (month)','Status'],rows:[
        {c:['Order received','Email','EN · ES · ZH','Customer','Order imported','09:41','——'],st:'ok',pill:'Active'},
        {c:['Payment confirmed','Email','EN · ES · ZH','Customer','Payment validated','09:41','——'],st:'ok',pill:'Active'},
        {c:['Preparation started','Email','EN · ES · ZH','Customer','Picking assigned','08:40','——'],st:'ok',pill:'Active'},
        {c:['Shipped','Email · SMS','EN · ES · ZH','Customer','Label generated','09:32','——'],st:'ok',pill:'Active'},
        {c:['In transit','Push','EN · ES · ZH','Customer','Carrier event','06:40','——'],st:'ok',pill:'Active'},
        {c:['Delivered','Email · push','EN · ES · ZH','Customer','Delivery confirmed','2026-07-26','——'],st:'ok',pill:'Active'},
        {c:['Delayed','Email','EN · ES','Customer','SLA at risk','2026-07-25','——'],st:'warn',pill:'Missing ZH'},
        {c:['Cancelled','Email','EN · ES · ZH','Customer','Order cancelled','2026-07-25','——'],st:'ok',pill:'Active'},
        {c:['Return approved','Email','EN · ES · ZH','Customer','RMA issued','2026-07-26','——'],st:'ok',pill:'Active'},
        {c:['Refund issued','Email','EN · ES · ZH','Customer','Refund processed','2026-07-26','——'],st:'ok',pill:'Active'}]},
      panels:[{t:'Rules',items:[{k:'Language',v:'From the store or the customer profile'},{k:'Consent',v:'SMS and push require opt-in'},{k:'Missing translation',v:'Notification stays a draft'},{k:'Sender',v:'On behalf of the seller'},{k:'History',v:'Every message logged per order'}]}],
      note:'A notification is only activated when its three language versions are complete.'
    },
    fbilling: {
      title:'Fulfillment billing', sub:'Fees per seller and period, calculated from recorded operations.',
      stats:[{k:'Period',v:'2026-07',d:'Open'},{k:'Billable sellers',v:'——',d:'Placeholder'},{k:'Fulfillment total',v:'$ ——',d:'Placeholder'},{k:'Adjustments',v:'$ ——',d:'Placeholder'}],
      filters:['Current period','Previous period','Draft','Invoiced','Disputed'],
      list:{t:'Billing',exp:true,cols:['Seller','Period','Receiving','Storage','Picking','Packing','Materials','Labels','Shipping','Returns','Special services','Adjustments','Taxes','Total','Status'],rows:[
        {c:['Distribuidora Caribe','2026-07','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'warn',pill:'Draft'},
        {c:['Retail Miami LLC','2026-07','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'warn',pill:'Draft'},
        {c:['Importadora RD','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'Invoiced'},
        {c:['Textiles Santiago','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——'],st:'info',pill:'Disputed'}]},
      panels:[{t:'How each fee is calculated',items:[{k:'Receiving',v:'Per unit received and confirmed'},{k:'Storage',v:'Per pallet or volume per day'},{k:'Picking',v:'Per line picked'},{k:'Packing',v:'Per parcel packed'},{k:'Materials',v:'Per box and protection used'},{k:'Returns',v:'Per return processed'}]}],
      note:'Every billed line links to the operation that produced it, so a seller can audit any charge.'
    },
    srates: {
      title:'Seller rates', sub:'Fee schedule per seller with effective dates, approval and history.',
      filters:['All','Standard','Per seller','Awaiting approval','Historical'],
      list:{t:'Rates',exp:true,cols:['Rate','Basis','Amount','Seller','Effective from','Approved by','Status'],rows:[
        {c:['Fee per order','Per order','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Fee per unit','Per unit picked','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Fee per SKU','Per active SKU per month','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Storage','Per pallet per day','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Return handling','Per return','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Packing materials','Per parcel','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Integration fee','Per store per month','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Special service','Per hour','$ ——','All sellers','2026-01-01','Finance'],st:'ok',pill:'Active'},
        {c:['Brand packaging','Per parcel','$ ——','Distribuidora Caribe','2026-08-01','—'],st:'warn',pill:'Awaiting approval'}]},
      form:{t:'Rate details',fields:[{l:'Rate name',ph:'Fee per order',span:1},{l:'Basis',ph:'Order, unit, SKU, parcel, hour',span:1},{l:'Amount',ph:'$ ——',span:1},{l:'Seller',ph:'All sellers or one account',span:1},{l:'Effective from',ph:'YYYY-MM-DD',span:1},{l:'Reason for change',ph:'Required for approval',span:1}],submit:'Submit for approval',ok:'Rate submitted for finance approval.'},
      note:'A rate applies from its effective date only after finance approval; the previous rate stays on record.'
    },
    settlements: {
      title:'Seller settlements', sub:'Only applicable when TR3SLOG administers funds on behalf of the seller.',
      stats:[{k:'Period',v:'2026-07',d:'Open'},{k:'Sellers with settlement',v:'——',d:'Placeholder'},{k:'Balance payable',v:'$ ——',d:'Placeholder'},{k:'Open disputes',v:'——',d:'Needs review'}],
      filters:['Current period','Previous period','Awaiting approval','Paid','Disputed'],
      list:{t:'Settlements',exp:true,cols:['Settlement','Seller','Period','Sales','Fulfillment cost','Shipping cost','Returns','Refunds','Adjustments','Commission','Balance','Payment','Status'],rows:[
        {c:['ST-EC-4412','Distribuidora Caribe','2026-07','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','Pending'],st:'warn',pill:'In preparation'},
        {c:['ST-EC-4410','Retail Miami LLC','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','Paid'],st:'ok',pill:'Paid'},
        {c:['ST-EC-4407','Importadora RD','2026-06','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','$ ——','On hold'],st:'bad',pill:'Disputed'}]},
      panels:[{t:'Scope',items:[{k:'Applies when',v:'TR3SLOG collects on behalf of the seller'},{k:'Does not apply when',v:'The store collects directly'},{k:'Current setup',v:'Stores collect directly · settlements limited to fees'},{k:'Approval',v:'Finance before payment'},{k:'Evidence',v:'Every line links to its records'}]}],
      note:'Where the store collects payment directly, this page only settles TR3SLOG fees — never customer funds.'
    },
    ecreports: {
      title:'E-commerce reports', sub:'Operational and commercial reports, exportable by permitted roles.',
      filters:['Today','This week','This month','Quarter','Custom range'],
      cards:{t:'Available reports',items:[
        {t:'Orders by channel',s:'Volume and value per sales channel'},{t:'Orders by seller',s:'Volume, value and incidents'},
        {t:'Fulfillment time',s:'From order to dispatch'},{t:'Late orders',s:'Breaches and causes'},
        {t:'Cancelled orders',s:'Reasons and stage at cancellation'},{t:'Most processed products',s:'Ranking by units'},
        {t:'Inventory',s:'Stock by seller, state and warehouse'},{t:'Oversell',s:'Detected cases and outcomes'},
        {t:'Backorders',s:'Open, released and cancelled'},{t:'Returns',s:'Rate, reasons and dispositions'},
        {t:'Costs',s:'Fulfillment and shipping cost per order'},{t:'Warehouse performance',s:'Comparison by facility'},
        {t:'Store performance',s:'Comparison by store'}]},
      note:'Reports state the exact period and time of the data; every export is audited with the requesting user.'
    },
    analytics: {
      title:'Fulfillment analytics', sub:'Cycle times, SLA compliance and cost per order.',
      stats:[{k:'Order to picking',v:'—— h',d:'Placeholder'},{k:'Picking time',v:'—— min',d:'Placeholder'},{k:'Packing time',v:'—— min',d:'Placeholder'},{k:'Order to dispatch',v:'—— h',d:'Placeholder'},{k:'SLA compliance',v:'—— %',d:'Placeholder'},{k:'Cost per order',v:'$ ——',d:'Placeholder'}],
      filters:['Today','This week','This month','By warehouse','By seller','By shift'],
      list:{t:'Cycle times',exp:true,cols:['Period','Warehouse','Order → picking','Picking','Packing','Order → dispatch','SLA','Error rate','Return rate','Cost per order','Cost per unit','Productivity'],rows:[
        {c:['2026-07-27','Miami hub','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']},
        {c:['2026-07-26','Miami hub','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']},
        {c:['2026-07-27','Santo Domingo','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']},
        {c:['Week 30','All','—— h','—— min','—— min','—— h','—— %','—— %','—— %','$ ——','$ ——','—— / h']}]},
      panels:[{t:'How metrics are read',items:[{k:'Cycle time',v:'From event timestamps, not estimates'},{k:'SLA',v:'Only orders with a committed window'},{k:'Cost per order',v:'Fulfillment plus materials and shipping'},{k:'Error rate',v:'Wrong picks and packing differences'},{k:'Individual data',v:'Reviewed with workload, never alone'}]}],
      note:'Analytics use recorded timestamps; periods with too few orders are shown as insufficient data.'
    },
    incidents: {
      title:'E-commerce incidents', sub:'Categorized incidents with owner, cause and resolution.',
      stats:[{k:'Open incidents',v:'——',d:'Needs action'},{k:'Critical',v:'——',d:'Placeholder'},{k:'Resolved today',v:'——',d:'Placeholder'},{k:'Average resolution',v:'—— h',d:'Placeholder'}],
      filters:['All','Duplicate order','Payment not confirmed','Invalid address','Insufficient inventory','Unknown SKU','Item not located','Label error','Carrier error','Incomplete order','Wrong item','Damage','Delay'],
      list:{t:'Incidents',exp:true,cols:['Incident','Category','Order','Seller','Detected','Owner','Cause','Action','Customer notified','Status'],rows:[
        {c:['INC-EC-4412','Insufficient inventory','EC-10421','Distribuidora Caribe','07:16','E-commerce manager','Oversell on Shopify','Backorder created','Yes'],st:'bad',pill:'Open'},
        {c:['INC-EC-4410','Item not located','EC-10421','Distribuidora Caribe','09:19','Warehouse supervisor','SKU without confirmed location','Inventory alert opened','Yes'],st:'warn',pill:'In progress'},
        {c:['INC-EC-4407','Label error','EC-10410','Distribuidora Caribe','2026-07-26','Fulfillment manager','Wrong service selected','Label reprinted','No'],st:'ok',pill:'Resolved'},
        {c:['INC-EC-4403','Invalid address','EC-10388','Retail Miami LLC','2026-07-24','Support','Incomplete address from the store','Order cancelled · refund','Yes'],st:'ok',pill:'Closed'},
        {c:['INC-EC-4398','Duplicate order','EC-10382','Caribe Store','2026-07-23','System','Repeated webhook','Duplicate blocked','No'],st:'ok',pill:'Closed'}]},
      panels:[{t:'Escalation',items:[{k:'Critical',v:'Immediate · fulfillment manager'},{k:'Unresolved in 4 h',v:'E-commerce manager'},{k:'Seller impact',v:'Seller administrator notified'},{k:'Customer impact',v:'Support contacts the customer'},{k:'Closure',v:'Cause and action recorded'}]}],
      note:'An incident is closed only with a recorded cause and action; recurring causes feed the improvement backlog.'
    },
    disputes: {
      title:'Seller disputes', sub:'Disagreements over fees, damage or responsibility, with evidence and resolution.',
      filters:['All','Fees','Damage','Lost item','Late dispatch','Return','Awaiting approval'],
      list:{t:'Disputes',exp:true,cols:['Dispute','Seller','Order','Reason','Amount','Evidence','Responsibility','Owner','Communication','Resolution','Approval','Status'],rows:[
        {c:['DSP-EC-2210','Textiles Santiago','EC-10344','Fees charged','$ ——','Invoice · records','Under review','Finance','2 messages','—','Pending'],st:'warn',pill:'Under review'},
        {c:['DSP-EC-2208','Importadora RD','EC-10331','Damage in warehouse','$ ——','Photos · inspection','TR3SLOG','Fulfillment','3 messages','Credit issued','Approved'],st:'ok',pill:'Resolved'},
        {c:['DSP-EC-2204','Retail Miami LLC','EC-10310','Item not located','$ ——','Investigation LST-0209','Under review','Operations','1 message','—','Pending'],st:'warn',pill:'Under review'},
        {c:['DSP-EC-2199','Distribuidora Caribe','EC-10298','Late dispatch','$ ——','Fulfillment log','Seller · late stock','Fulfillment','2 messages','Rejected with evidence','Approved'],st:'neutral',pill:'Closed'}]},
      form:{t:'Dispute resolution',fields:[{l:'Responsibility',ph:'TR3SLOG, seller, carrier or shared',span:1},{l:'Resolution',ph:'Credit, rejection, partial adjustment',span:1},{l:'Amount',ph:'$ ——',span:1},{l:'Approval',ph:'Finance above the limit',span:1},{l:'Explanation to the seller',ph:'Evidence-based reasoning',span:2}],submit:'Record resolution',ok:'Resolution recorded and sent to the seller with its evidence.'},
      note:'Responsibility is assigned from recorded evidence: fulfillment logs, inspections and custody records.'
    },
    sla: {
      title:'Fulfillment SLA', sub:'Time limits per stage with alerts, escalation and credits.',
      list:{t:'SLA',exp:true,cols:['Commitment','Limit','Working days','Exceptions','Alert','Escalation','Credit or penalty','Effective from','Status'],rows:[
        {c:['Accept order','Within —— h','Mon–Sat','Store outage','At 80 % of the limit','Fulfillment manager','—','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Picking','Before 12:00','Mon–Sat','Backorder','At 80 % of the limit','Warehouse supervisor','—','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Packing','Before 14:00','Mon–Sat','Difference under review','At 80 % of the limit','Warehouse supervisor','—','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Dispatch cut-off','16:00','Mon–Sat','Carrier delay','At 15:00','Fulfillment manager','Credit per seller policy','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Return processing','Within —— days','Mon–Fri','Missing RMA','At 80 % of the limit','Returns specialist','—','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Refund issue','Within —— days','Mon–Fri','Pending approval','At 80 % of the limit','Finance','Credit per seller policy','2026-08-01'],st:'warn',pill:'Awaiting approval'}]},
      toggles:{t:'Behaviour',items:[
        {k:'Alert at 80 % of the limit',on:true},{k:'Escalate automatically on breach',on:true},
        {k:'Exclude declared exceptions from measurement',on:true},{k:'Apply credits automatically',on:false},
        {k:'Publish SLA compliance in the seller portal',on:true}]},
      note:'Credits are never applied automatically: finance approves each credit before it reaches a seller invoice.'
    },
    channelcfg: {
      title:'Sales channel settings', sub:'Status mapping, taxes, returns and notifications per channel.',
      filters:['All','Shopify','WooCommerce','Custom API'],
      list:{t:'Channel configuration',exp:true,cols:['Channel','Status mapping','Import rules','Taxes','Currency','Cancellations','Returns','Inventory','Shipping methods','Labels','Notifications','Language','Status'],rows:[
        {c:['Shopify','Complete','Paid orders only','From the store','USD','Imported','Imported','Push back','Standard · same day','Native','Active','ES · EN'],st:'ok',pill:'Configured'},
        {c:['WooCommerce','Complete','Paid orders only','From the store','USD','Imported','Imported','Push back','Standard','Native','Active','EN · ES'],st:'ok',pill:'Configured'},
        {c:['Custom API','Partial','All orders','Sent by the API','USD','Imported','Manual','Push back','Standard','Native','Active','ES'],st:'warn',pill:'Review pending'}]},
      panels:[{t:'Unmapped statuses',items:[{k:'Custom API · on_hold',v:'Sent to manual review'},{k:'Custom API · partially_refunded',v:'Sent to manual review'},{k:'Effect',v:'Order imported but not released'},{k:'Owner',v:'E-commerce manager'}]}],
      note:'An unmapped status never guesses an equivalent: the order goes to manual review.'
    },
    fulfilcfg: {
      title:'General fulfillment settings', sub:'Defaults, policies and operational limits for the whole module.',
      form:{t:'Defaults',fields:[{l:'Default warehouse',ph:'Miami hub',span:1},{l:'Allocation strategy',ph:'Seller preference, then proximity',span:1},{l:'Reservation method',ph:'On validation · deduct on picking',span:1},{l:'Reservation window',ph:'—— h',span:1},{l:'Dispatch cut-off',ph:'16:00',span:1},{l:'Label format',ph:'4×6 thermal',span:1},{l:'Split policy',ph:'Propose split with seller authorization',span:1},{l:'Consolidation policy',ph:'Same customer and address',span:1},{l:'Return policy window',ph:'30 days',span:1},{l:'Safety stock',ph:'—— units per SKU',span:1}],submit:'Save settings',ok:'Fulfillment settings saved and recorded in the audit history.'},
      toggles:{t:'Policies',items:[
        {k:'Allow partial shipment with seller authorization',on:true},{k:'Allow order splitting',on:true},
        {k:'Allow order consolidation',on:true},{k:'Allow substitutions with authorization',on:false},
        {k:'Block dispatch when there are differences',on:true},{k:'Require photos for high-value orders',on:true},
        {k:'Publish SLA compliance to sellers',on:true}]},
      panels:[{t:'Operational limits',items:[{k:'Maximum units per order',v:'——'},{k:'Maximum parcels per order',v:'——'},{k:'Maximum weight per parcel',v:'—— lbs'},{k:'Retention of order documents',v:'Per jurisdiction'},{k:'Alerts',v:'Oversell, backorder, SLA at risk'}]},
        {t:'Integrations',items:[{k:'Stores',v:'Shopify · WooCommerce · custom API'},{k:'Carriers',v:'Own fleet native · others manual'},{k:'Marketplaces',v:'Not implemented'},{k:'Webhooks',v:'Orders, cancellations, returns'}]}],
      note:'Changing a policy affects new orders only; orders already in flow keep the policy they started with.'
    }
  };
})();
