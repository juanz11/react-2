// International, integrations & administration (51–60) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.intl = {
    shell: { portal:'International & administration', account:'TR3SLOG · Administration', signout:'Sign out', searchPh:'Search shipment, country or integration',
      section:{intl:'International logistics',integ:'Integrations',admin:'Administration'} },
    nav: { req:'International request', customs:'Customs documentation', cons:'Consolidation', track:'International tracking', rates:'Rates & restrictions', integ:'Integrations center', api:'API credentials', hooks:'Webhooks & events', pricing:'Pricing & rates', analytics:'Reports & analytics' },
    common: { save:'Save', cancel:'Cancel', submit:'Submit', back:'Back', next:'Continue', view:'View', download:'Download', add:'Add', edit:'Edit', remove:'Remove', active:'Active', inactive:'Inactive', pending:'Pending', approved:'Approved', rejected:'Rejected', review:'Under review', empty:'No data to display.', required:'Please complete the required fields.', audit:'Audit log', version:'Version', effective:'Effective', export:'Export', restricted:'Limited to authorized administrators.', future:'Future expansion', test:'Test', connect:'Connect', disconnect:'Disconnect', lastSync:'Last synchronization', status:'Status', revoke:'Revoke', copy:'Copy', created:'Created', expires:'Expires', lastUsed:'Last used', notImplemented:'Not implemented' },
    req: {
      title:'International shipment request', sub:'Active markets: United States, Puerto Rico and the Dominican Republic.',
      originT:'Origin country', destT:'Destination country',
      countries:[{n:'United States',future:false},{n:'Puerto Rico',future:false},{n:'Dominican Republic',future:false},{n:'Venezuela',future:true}],
      f:{sender:'Sender',senderPh:'Full name and address',recipient:'Recipient',recipientPh:'Full name and address',cargo:'Package or cargo details',cargoPh:'Pieces, weight, dimensions',value:'Declared value',valuePh:'$0.00',purpose:'Shipment purpose',service:'Service type',mode:'Transport preference'},
      purposes:['Commercial sale','Sample','Personal use','Return'],
      services:['Consolidated','Full load','Single parcel'],
      modes:['Ocean','Air'],
      docsT:'Required documents', docs:['Commercial invoice','Packing list','Sender identification','Recipient authorization'],
      quote:'Request quote', quoted:'Request received. A coordinator will send the international quote.',
      futureNote:'Venezuela is listed as future expansion and does not accept requests at this time.'
    },
    customs: {
      title:'Customs documentation', sub:'Final classification is confirmed by human review; the system does not determine it automatically.',
      docsT:'File documents', docs:[{n:'Commercial invoice',st:'approved'},{n:'Packing list',st:'review'},{n:'Sender identification',st:'pending'}],
      lineT:'Goods description',
      f:{desc:'Product description',descPh:'e.g. aluminium spare parts',qty:'Quantity',qtyPh:'120',value:'Value',valuePh:'$4,800.00',origin:'Country of origin',originPh:'United States',hs:'Harmonized code',hsPh:'7616.99'},
      attachT:'Supporting attachments', attach:['commercial-invoice.pdf','packing-list.pdf'],
      reviewT:'Document review status', reviewNote:'A compliance reviewer validates every file before dispatch.',
      submit:'Submit for review', submitted:'File submitted for compliance review.'
    },
    cons: {
      title:'Consolidation requests', incomingT:'Packages received at warehouse',
      incoming:[
        {id:'PKG-88412',desc:'Box · electronics',w:'12 lbs',st:'Received'},
        {id:'PKG-88407',desc:'Envelope · documents',w:'1 lb',st:'Received'},
        {id:'PKG-88395',desc:'Box · spare parts',w:'34 lbs',st:'Received'},
        {id:'PKG-88377',desc:'Partial pallet · textiles',w:'96 lbs',st:'Being verified'}
      ],
      selectNote:'Select the packages to consolidate into a single shipment.', selected:'selected',
      prefsT:'Consolidation preferences', prefs:['Consolidate at 4 packages','Consolidate by deadline','Consolidate immediately'],
      repackT:'Repacking', repack:['Keep original packaging','Repack and reduce volume'],
      measuresT:'Weight and dimensions', weight:'Estimated total weight', weightVal:'47 lbs', dims:'Estimated dimensions', dimsVal:'24 x 20 x 18 in',
      chargesT:'Estimated charges', charges:[{l:'Consolidation',v:'$45.00'},{l:'Repacking',v:'$18.00'},{l:'Ocean freight',v:'$196.00'}], total:'Estimated total', totalVal:'$259.00',
      approve:'Approve consolidation', approved:'Consolidation approved. Shipment CN-0421 created.', createShipment:'Create final shipment'
    },
    track: {
      title:'International shipment tracking', guide:'CN-0421 · TR3S-4587-8821',
      stagesT:'Shipment stages',
      stages:['Origin received','Warehouse processing','Consolidated','Export documentation','Departed origin','In transit','Arrived destination','Customs review','Released','Local delivery','Delivered'],
      currentT:'Current stage', locationT:'Current location', location:'Port of San Juan, PR', etaT:'Estimated date', eta:'Aug 02, 2026',
      docsT:'Documents', docs:['Commercial invoice','Packing list','Export declaration'],
      chargesT:'Charges', charges:[{l:'International freight',v:'$196.00'},{l:'Destination handling',v:'$62.00'},{l:'Documentation',v:'$45.00'}],
      excT:'Exceptions', exc:[{t:'Extended customs review',d:'Value document requested by the authority · Jul 27'}]
    },
    rates: {
      title:'International rates & restrictions', sub:'Market availability, service limits and restricted items.',
      cols:['Country','Services','Estimated transit','Availability'],
      rows:[
        {n:'United States',svc:'Ocean · Air · Ground',transit:'2 – 5 days',av:'active'},
        {n:'Puerto Rico',svc:'Ocean · Air · Last mile',transit:'3 – 6 days',av:'active'},
        {n:'Dominican Republic',svc:'Ocean · Air',transit:'5 – 9 days',av:'active'},
        {n:'Venezuela',svc:'—',transit:'—',av:'future'}
      ],
      limitsT:'Service limits', limits:[{l:'Maximum weight per piece',v:'150 lbs'},{l:'Maximum dimension',v:'48 x 40 x 60 in'},{l:'Declared value without review',v:'$5,000.00'}],
      restrictedT:'Restricted items', restricted:['Lithium batteries','Perishable goods','Prescription medication','Used electronics'],
      prohibitedT:'Prohibited items', prohibited:['Hazardous materials','Illegal substances','Cash','Weapons and ammunition'],
      docsT:'Documentation requirements', docsList:['Commercial invoice','Packing list','Valid identification'],
      disclaimer:'Transit times and charges are estimates. Customs authorities in each market may require additional review.'
    },
    integ: {
      title:'Integrations center', note:'Only implemented integrations are shown. Others appear as not implemented and cannot be connected.',
      cols:['Integration','Category','Status','Last synchronization',''],
      items:[
        {n:'CSV / Excel export',cat:'Data',st:'connected',sync:'Today · 09:12'},
        {n:'TR3SLOG webhooks',cat:'Events',st:'connected',sync:'Today · 08:47'},
        {n:'TR3SLOG API',cat:'Platform',st:'connected',sync:'Today · 09:20'},
        {n:'E-commerce platforms',cat:'Sales',st:'notImplemented',sync:'—'},
        {n:'Accounting systems',cat:'Finance',st:'notImplemented',sync:'—'}
      ],
      statuses:{connected:'Connected',error:'Error',notImplemented:'Not implemented'},
      setup:'Setup instructions'
    },
    api: {
      title:'API credentials', note:'Page limited to authorized business administrators.',
      create:'Create key', envT:'Environment', envs:['Test','Production'],
      scopesT:'Key permissions', scopes:['Read shipments','Create shipments','Read invoices','Read tracking','Manage webhooks'],
      cols:['Key','Environment','Scopes','Created','Last used',''],
      keys:[
        {id:'tr3s_live_••••4f8a',env:'Production',scopes:'3 scopes',created:'Jun 12, 2026',used:'Today · 09:20'},
        {id:'tr3s_test_••••91c2',env:'Test',scopes:'5 scopes',created:'May 02, 2026',used:'Jul 24 · 16:02'}
      ],
      secretOnce:'The secret is displayed only once when the key is created. Store it securely.',
      created:'Key created. Copy the secret now — it will not be shown again.',
      warning:'Never share credentials over email or chat. Revoke any compromised key.',
      revoked:'Key revoked.', auditT:'Audit history',
      audit:[{t:'Key created · tr3s_live',m:'L. Ortiz · Jun 12, 2026 · 10:04'},{t:'Scopes updated · tr3s_test',m:'L. Ortiz · Jun 18, 2026 · 14:22'}]
    },
    hooks: {
      title:'Webhooks & event notifications',
      urlT:'Webhook URL', urlPh:'https://api.yourcompany.com/tr3slog', urlErr:'Enter a valid URL starting with https://',
      eventsT:'Events', events:['Shipment created','Pickup completed','Shipment in transit','Shipment delivered','Delivery failed','Payment completed','Claim updated'],
      secretT:'Signing secret', secret:'whsec_••••7d31', activeT:'Endpoint status',
      test:'Send test', tested:'Test event sent to the endpoint.', saved:'Webhook configuration saved.',
      attemptsT:'Delivery attempts', cols:['Event','Date','Code','Status'],
      attempts:[
        {e:'Shipment delivered',d:'Jul 27 · 09:14',code:'200',st:'ok'},
        {e:'Payment completed',d:'Jul 26 · 18:02',code:'500',st:'fail'},
        {e:'Shipment in transit',d:'Jul 26 · 17:41',code:'200',st:'ok'}
      ],
      states:{ok:'Delivered',fail:'Failed',retry:'Retrying'},
      retryNote:'Failed events are retried 5 times with increasing backoff.'
    },
    pricing: {
      title:'Pricing & rate management', sub:'Every rate change requires approval and is fully audited.',
      cols:['Service','Base','Per mile','Per pound','Zone','Surcharges','Effective','Status'],
      rows:[
        {svc:'Local delivery',base:'$12.00',dist:'$0.85',weight:'$0.34',zone:'PR-Metro',sur:'Fuel 6%',eff:'Jul 01, 2026',st:'approved'},
        {svc:'Last mile',base:'$9.50',dist:'$0.72',weight:'$0.28',zone:'PR-Island',sur:'Fuel 6%',eff:'Jul 01, 2026',st:'approved'},
        {svc:'Ground freight',base:'$140.00',dist:'$1.90',weight:'$0.22',zone:'US-Southeast',sur:'Fuel 8%',eff:'Jul 01, 2026',st:'approved'},
        {svc:'Consolidation',base:'$45.00',dist:'—',weight:'$0.40',zone:'US → PR',sur:'International 4%',eff:'Aug 01, 2026',st:'pending'},
        {svc:'International ocean',base:'$196.00',dist:'—',weight:'$0.51',zone:'US → DR',sur:'International 6%',eff:'Aug 01, 2026',st:'pending'}
      ],
      contractT:'Contract rates', contracts:[{n:'Comercial Bayamón LLC',d:'12% discount · recurring routes',eff:'Jun 01, 2026 – May 31, 2027'}],
      approvalT:'Approval workflow', approvalSteps:['Created by operations','Finance review','Management approval'],
      submitApproval:'Submit for approval', submitted:'Change submitted for finance approval.',
      versionsT:'Version history',
      versions:[{v:'v12',d:'Jul 01, 2026',who:'Finance · approved'},{v:'v11',d:'Apr 01, 2026',who:'Finance · approved'},{v:'v10',d:'Jan 01, 2026',who:'Finance · approved'}]
    },
    analytics: {
      title:'Reports & analytics center', sub:'Report availability depends on the role\u2019s export permissions.',
      groups:[
        {t:'Operations',items:['Deliveries by period','Route compliance','Exceptions by cause']},
        {t:'Finance',items:['Revenue by service','Accounts receivable','Refunds and adjustments']},
        {t:'Customers & accounts',items:['Volume by account','Performance by customer','Open claims']},
        {t:'International',items:['Activity by market','Customs dwell time','Consolidations per month']}
      ],
      scheduledT:'Scheduled reports',
      scheduled:[{n:'Revenue by service',f:'Monthly · day 1',who:'Finance'},{n:'Exceptions by cause',f:'Weekly · Monday',who:'Operations'}],
      permsT:'Export permissions', perms:[{r:'Finance',v:'PDF · Excel'},{r:'Operations',v:'PDF'},{r:'Viewer',v:'No export'}],
      exported:'Report generated according to your permissions.'
    }
  };
})();
