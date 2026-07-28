// Platform configuration & system health (85–90) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.cfg = {
    shell: { portal:'Platform configuration', account:'TR3SLOG · System administration', signout:'Sign out', searchPh:'Search market, zone, status or setting',
      demo:'Placeholder figures', section:{markets:'Markets & operations',system:'System'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error'},
      roles:{super:'Super administrator',finance:'Finance manager',support:'Support agent',compliance:'Compliance reviewer',ops:'Operations manager'} },
    nav: { markets:'Countries & markets', zones:'Service areas & zones', statuses:'Operational statuses', doctpl:'Document templates', settings:'General settings', health:'Integrations & system health' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the filters to see results.',
      errorT:'The information could not be loaded', errorHint:'The service did not respond. Retry in a moment.', retry:'Retry',
      deniedT:'You do not have access to this section', deniedHint:'System configuration is limited to technical administrators. Request access from a super administrator.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Audit history', auditNote:'Audit records are immutable and cannot be edited by administrators.',
      restricted:'Restricted to authorized roles' },
    markets: {
      title:'Country & market configuration', sub:'Active markets, supported services and local formats. Venezuela remains future expansion.',
      filters:['All','Active','Future expansion'],
      list:{t:'Markets',exp:true,cols:['Country','Services','Currency','Time zone','Address format','Phone format','Launch status'],rows:[
        {c:['United States','Parcel · Full load · Consolidated · Storage','USD','America/New_York','ZIP 5','+1 (###) ###-####'],st:'ok',pill:'Active'},
        {c:['Puerto Rico','Parcel · Consolidated · Storage','USD','America/Puerto_Rico','ZIP 5','+1 (###) ###-####'],st:'ok',pill:'Active'},
        {c:['Dominican Republic','Parcel · Consolidated','USD · DOP','America/Santo_Domingo','Sector + street','+1 (###) ###-####'],st:'ok',pill:'Active'},
        {c:['Venezuela','—','—','America/Caracas','—','—'],st:'warn',pill:'Future expansion'}]},
      toggles:{t:'Services per market · Dominican Republic',items:[
        {k:'Domestic parcel',on:true},{k:'Consolidated international',on:true},{k:'Full load',on:false},
        {k:'Warehouse & storage',on:false},{k:'Cash on delivery',on:false}]},
      panels:[{t:'Legal notices',items:[{k:'United States',v:'Terms v4 · EN · ES'},{k:'Puerto Rico',v:'Terms v4 · EN · ES'},{k:'Dominican Republic',v:'Terms v3 · ES'},{k:'Venezuela',v:'Not applicable'}]},
        {t:'Currencies & rounding',items:[{k:'Default currency',v:'USD'},{k:'Secondary currency',v:'DOP'},{k:'Rounding',v:'2 decimals'},{k:'Rate source',v:'Manual · finance managed'}]}],
      note:'Venezuela is displayed as future expansion across the platform and cannot be activated from this screen.'
    },
    zones: {
      title:'Service area & zone management', sub:'Pickup and delivery zones by postal code, with schedules and rate zones.',
      stats:[{k:'Active zones',v:'——',d:'Placeholder'},{k:'Postal codes covered',v:'——',d:'Placeholder'},{k:'Restricted areas',v:'——',d:'Placeholder'},{k:'Zones pending review',v:'——',d:'Placeholder'}],
      filters:['All','United States','Puerto Rico','Dominican Republic','Restricted areas'],
      list:{t:'Zones',exp:true,cols:['Country','Region','City','Postal codes','Zone','Delivery schedule','Rate zone','Effective from','Status'],rows:[
        {c:['United States','Florida','Miami','33101 – 33199','MIA-01','Mon–Sat','Zone A','2026-01-01'],st:'ok',pill:'Active'},
        {c:['United States','Florida','Doral','33122 – 33178','MIA-02','Mon–Fri','Zone A','2026-01-01'],st:'ok',pill:'Active'},
        {c:['Puerto Rico','San Juan','San Juan','00901 – 00926','SJU-01','Mon–Fri','Zone B','2026-02-01'],st:'ok',pill:'Active'},
        {c:['Puerto Rico','Bayamón','Bayamón','00956 – 00961','SJU-02','Mon–Fri','Zone B','2026-02-01'],st:'ok',pill:'Active'},
        {c:['Dominican Republic','Distrito Nacional','Santo Domingo','10100 – 10514','SDQ-01','Mon–Fri','Zone C','2026-03-15'],st:'ok',pill:'Active'},
        {c:['Dominican Republic','Santiago','Santiago','51000 – 51080','SDQ-02','Tue · Thu','Zone C','2026-05-01'],st:'warn',pill:'Limited service'}]},
      form:{t:'New zone',fields:[{l:'Country',ph:'United States, Puerto Rico, Dominican Republic',span:1},{l:'City',ph:'City name',span:1},{l:'Postal code range',ph:'33101 – 33199',span:1},{l:'Rate zone',ph:'Zone A, B or C',span:1},{l:'Delivery schedule',ph:'Mon–Fri, Mon–Sat…',span:1},{l:'Effective from',ph:'YYYY-MM-DD',span:1}],submit:'Create zone',ok:'Zone created and available for quoting from its effective date.'},
      panels:[{t:'Restricted areas',items:[{k:'Port restricted access',v:'Escort required'},{k:'Rural route · SDQ-02',v:'Two days per week'},{k:'Gated communities',v:'Prior authorization'}]}],
      note:'Quotes and pickups are only offered for postal codes inside an active zone.'
    },
    statuses: {
      title:'Operational status configuration', sub:'Internal, customer-facing and driver-facing statuses with allowed transitions.',
      list:{t:'Statuses',exp:true,cols:['Order','Internal status','Customer-facing','Driver-facing','Evidence','Notification','Colour','Status'],rows:[
        {c:['1','created','Shipment registered','—','—','Yes','Navy'],st:'ok',pill:'Active'},
        {c:['2','pickup_scheduled','Pickup scheduled','Pickup assigned','—','Yes','Blue'],st:'ok',pill:'Active'},
        {c:['3','picked_up','Picked up','Picked up','Scan','Yes','Blue'],st:'ok',pill:'Active'},
        {c:['4','in_transit','In transit','In transit','—','No','Blue'],st:'ok',pill:'Active'},
        {c:['5','at_warehouse','At warehouse','Delivered to warehouse','Scan','No','Navy'],st:'ok',pill:'Active'},
        {c:['6','out_for_delivery','Out for delivery','Out for delivery','—','Yes','Gold'],st:'ok',pill:'Active'},
        {c:['7','delivered','Delivered','Delivered','Signature · photo','Yes','Green'],st:'ok',pill:'Active'},
        {c:['8','failed_delivery','Delivery attempted','Failed delivery','Reason · photo','Yes','Red'],st:'ok',pill:'Active'},
        {c:['9','returned','Returned to sender','Return','Scan','Yes','Red'],st:'warn',pill:'Draft'}]},
      toggles:{t:'Rules',items:[
        {k:'Require evidence before marking as delivered',on:true},{k:'Require reason on failed delivery',on:true},
        {k:'Notify the customer on every customer-facing status',on:true},{k:'Allow drivers to skip statuses',on:false},
        {k:'Allow manual status change by operations',on:true}]},
      panels:[{t:'Allowed transitions',items:[{k:'picked_up',v:'→ in_transit · at_warehouse'},{k:'in_transit',v:'→ at_warehouse · out_for_delivery'},{k:'out_for_delivery',v:'→ delivered · failed_delivery'},{k:'failed_delivery',v:'→ out_for_delivery · returned'},{k:'delivered',v:'Final state'}]},
        {t:'Translations',items:[{k:'English',v:'Complete'},{k:'Spanish',v:'Complete'},{k:'Simplified Chinese',v:'Complete'}]}],
      note:'Invalid transitions are rejected: a shipment cannot move to delivered without passing through out for delivery.'
    },
    doctpl: {
      title:'Document template management', sub:'Operational and financial documents with language versions and version history.',
      filters:['All','Financial','Operational','International'],
      list:{t:'Templates',exp:true,cols:['Document','Type','Languages','Format','Version','Updated','Status'],rows:[
        {c:['Invoice','Financial','EN · ES · ZH','PDF','v6','2026-06-10'],st:'ok',pill:'Active'},
        {c:['Receipt','Financial','EN · ES · ZH','PDF','v3','2026-06-10'],st:'ok',pill:'Active'},
        {c:['Business statement','Financial','EN · ES','PDF · Excel','v4','2026-05-22'],st:'warn',pill:'Missing ZH'},
        {c:['Shipping label','Operational','EN · ES','PDF · 4×6','v8','2026-07-02'],st:'ok',pill:'Active'},
        {c:['Packing slip','Operational','EN · ES · ZH','PDF','v2','2026-04-18'],st:'ok',pill:'Active'},
        {c:['Proof of delivery','Operational','EN · ES · ZH','PDF','v5','2026-07-02'],st:'ok',pill:'Active'},
        {c:['Claim decision','Financial','EN · ES · ZH','PDF','v2','2026-07-20'],st:'neutral',pill:'Draft'},
        {c:['International commercial invoice','International','EN · ES','PDF','v3','2026-05-30'],st:'ok',pill:'Active'}]},
      form:{t:'Template details',fields:[{l:'Document',ph:'Invoice, label, proof of delivery…',span:1},{l:'Language',ph:'EN · ES · ZH',span:1},{l:'Paper size',ph:'Letter, A4 or 4×6',span:1},{l:'Version',ph:'v6',span:1},{l:'Footer legal text',ph:'Text printed at the bottom of every page',span:2}],submit:'Save version',ok:'Template version saved. Preview before activating it.'},
      panels:[{t:'Preview & version history',items:[{k:'Current version',v:'v6 · 2026-06-10'},{k:'Previous version',v:'v5 · 2026-02-14'},{k:'Editor',v:'A. Peralta'},{k:'Languages complete',v:'EN · ES · ZH'},{k:'Last preview',v:'2026-06-10'}]}],
      note:'Documents sent to customers are generated in the language of their account.'
    },
    settings: {
      title:'General system settings', sub:'Company information, defaults and operational limits.',
      company:{t:'Company information',fields:[{l:'Legal name',ph:'TR3SLOG',span:1},{l:'Contact email',ph:'info@tr3slog.com',span:1},{l:'Phone',ph:'+1 786 123 4567',span:1},{l:'WhatsApp Business',ph:'Not connected',span:1},{l:'Address',ph:'1234 Logistics Way, Miami, FL 33101, USA',span:2}],submit:'Save company information',ok:'Company information saved.'},
      defaults:{t:'Defaults',fields:[{l:'Default language',ph:'Spanish',span:1},{l:'Supported languages',ph:'English · Spanish · Simplified Chinese',span:1},{l:'Time zone',ph:'America/New_York',span:1},{l:'Date format',ph:'YYYY-MM-DD',span:1},{l:'Measurement units',ph:'Pounds and inches',span:1},{l:'Default currency',ph:'USD',span:1},{l:'Tracking-number format',ph:'TR3-######',span:1},{l:'Maximum file size',ph:'10 MB',span:1}],submit:'Save defaults',ok:'Default settings saved.'},
      panels:[{t:'Operational limits',items:[{k:'Maximum pieces per shipment',v:'——'},{k:'Maximum declared value without review',v:'$ ——'},{k:'Pickup cut-off time',v:'16:00 local'},{k:'Delivery attempts before return',v:'3'},{k:'Document retention',v:'Per jurisdiction'}]},
        {t:'Accepted file types',items:[{k:'Documents',v:'PDF · JPG · PNG'},{k:'Bulk upload',v:'CSV · XLSX'},{k:'Maximum per upload',v:'10 MB'},{k:'Storage',v:'Encrypted at rest'}]}],
      note:'Changing the default language does not override a customer’s saved language preference.'
    },
    health: {
      title:'Integrations & system health', sub:'Provider status, background jobs and incident history. Limited to technical administrators.',
      stats:[{k:'Payment provider',v:'Operational',d:'Placeholder'},{k:'Email provider',v:'Operational',d:'Placeholder'},{k:'SMS provider',v:'Operational',d:'Placeholder'},{k:'Mapping service',v:'Degraded',d:'Slow responses'},{k:'Storage',v:'Operational',d:'Placeholder'},{k:'Public API',v:'Operational',d:'Placeholder'}],
      services:{t:'Services',cols:['Service','Type','Last successful sync','Latency','Status'],rows:[
        {c:['Payment processor','Payments','2026-07-27 09:40','—— ms'],st:'ok',pill:'Operational'},
        {c:['Email provider','Notifications','2026-07-27 09:38','—— ms'],st:'ok',pill:'Operational'},
        {c:['SMS provider','Notifications','2026-07-27 09:35','—— ms'],st:'ok',pill:'Operational'},
        {c:['Mapping service','Operations','2026-07-27 08:50','—— ms'],st:'warn',pill:'Degraded'},
        {c:['Document storage','Storage','2026-07-27 09:41','—— ms'],st:'ok',pill:'Operational'},
        {c:['WhatsApp Business','Notifications','—','—'],st:'neutral',pill:'Not connected'}]},
      jobs:{t:'Background jobs & webhook failures',exp:true,cols:['Job or endpoint','Type','Last run','Attempts','Result'],rows:[
        {c:['Nightly invoice generation','Job','2026-07-27 02:00','1'],st:'ok',pill:'Completed'},
        {c:['Tracking status sync','Job','2026-07-27 09:30','1'],st:'ok',pill:'Completed'},
        {c:['Document expiry alerts','Job','2026-07-27 06:00','1'],st:'ok',pill:'Completed'},
        {c:['https://api.—/tr3slog · shipment.delivered','Webhook','2026-07-27 09:12','3'],st:'bad',pill:'Failed · 500'},
        {c:['https://api.—/tr3slog · payment.failed','Webhook','2026-07-27 08:44','2'],st:'warn',pill:'Retrying'}]},
      panels:[{t:'Incident history',items:[{k:'2026-07-27 08:50',v:'Mapping service degraded · monitoring'},{k:'2026-07-19 14:10',v:'Email delays · resolved'},{k:'2026-07-04 22:05',v:'Storage maintenance · planned'}]},
        {t:'Access',items:[{k:'Visible to',v:'Technical administrators'},{k:'Alert channel',v:'Email · internal'},{k:'On-call rotation',v:'Configured externally'}]}],
      note:'Provider names are shown as configured providers; no integration is presented as connected unless it is functional.'
    }
  };
})();
