(function(){ var root = window.TR3S_I18N = window.TR3S_I18N || {}; root.en = Object.assign(root.en || {}, {
  code:'en', label:'EN', name:'English',
  common:{ close:'Close', required:'Please complete the required fields.', invalidEmail:'Enter a valid email address.', loading:'Checking…', success:'Request received', submit:'Submit', explore:'Explore service', viewAll:'View all', placeholderNote:'Reference figures — pending operational confirmation.', signin:'Sign In', quote:'Request a Quote', track:'Track Shipment', lang:'Language' },
  nav:{ home:'Home', services:'Services', track:'Tracking', quote:'Quote', pickup:'Pickup', coverage:'Coverage', how:'How it works', about:'About', contact:'Contact', faq:'FAQ', login:'Sign In' },
  home:{
    eyebrow:'Logistics Solutions · US · Puerto Rico · Dominican Republic',
    title:'Every route under control', sub:'We coordinate, transport and confirm your shipments with full visibility at every stage.',
    trackTitle:'Track your shipment', trackPh:'TR3S-0000-0000', trackBtn:'Track shipment', quoteBtn:'Request a quote',
    heroSlot:'Logistics operation — freight, routes or distribution',
    trust:['Shipments managed','On-time deliveries','Active routes','Markets served'],
    svcEyebrow:'Services', svcTitle:'A full operation, not just deliveries', svcSub:'From pickup to final confirmation, with a coordinator assigned to your account.',
    howEyebrow:'How it works', howTitle:'Four stages, one continuous path',
    covEyebrow:'Coverage', covTitle:'Active corridors and planned expansion',
    segEyebrow:'Solutions', segTitle:'Built around your operation',
    seg:[
      {t:'Individuals',d:'Receive, send and coordinate parcels with tracking and delivery confirmation.'},
      {t:'Small businesses',d:'Recurring routes, scheduled deliveries and continuous logistics support.'},
      {t:'E-commerce',d:'Order integration, last-mile delivery and automatic proof of delivery.'},
      {t:'Corporate clients',d:'Freight transport, warehouse transfers and regional distribution.'}
    ],
    techEyebrow:'Technology', techTitle:'Visibility in every movement',
    tech:['Real-time tracking','Route optimization','Delivery confirmation','Photo and signature proof','Automated notifications','Customer dashboard'],
    ctaTitle:'Move your shipments with greater visibility and control.', ctaSub:'A coordinator replies within 24 business hours with real routes and timelines.',
    ctaBtn1:'Request a Quote', ctaBtn2:'Contact TR3SLOG'
  },
  svc:{
    title:'Logistics services', sub:'Six operating lines that work independently or as one integrated flow.',
    items:[
      {t:'Local delivery',d:'Same-day and scheduled delivery with pickup, verification and documented confirmation.',b:['Same-day and scheduled','Pickup and drop-off','Confirmation with evidence']},
      {t:'Last-mile delivery',d:'Optimized routes and automatic notifications all the way to the recipient.',b:['Delivery windows','Recipient notification','Photo and signature']},
      {t:'Commercial logistics',d:'Retail distribution with recurring routes and order management.',b:['Recurring routes','Order management','Inventory replenishment']},
      {t:'Freight transportation',d:'Ground transport, warehouse-to-warehouse transfers and regional distribution.',b:['Full and partial loads','Warehouse transfers','Regional distribution']},
      {t:'Package consolidation',d:'Purchase reception in the United States, consolidation and dispatch to the Caribbean.',b:['US address','Parcel consolidation','Scheduled dispatch']},
      {t:'International logistics',d:'Ocean and air coordination with document management across markets.',b:['Ocean and air','Document management','Customs coordination']}
    ]
  },
  trk:{
    title:'Track shipment', sub:'Enter your tracking number to see status, location and delivery evidence.',
    ph:'TR3S-0000-0000', btn:'Track', errEmpty:'Enter a tracking number to continue.', errFormat:'Invalid format. Use TR3S-0000-0000.',
    empty:'No active lookup yet. Enter a tracking number to see shipment detail.',
    notFound:'We could not find that tracking number. Check the value or contact support.',
    guide:'Tracking number', status:'Current status', statusVal:'In transit',
    location:'Last location', locationVal:'Consolidation center, Miami, FL',
    eta:'Estimated delivery', etaVal:'Jul 31, 2026', service:'Service', serviceVal:'Consolidated freight · Ocean',
    timelineTitle:'Timeline',
    timeline:[
      {label:'Request received',time:'Jul 23 · 08:20',place:'Customer portal'},
      {label:'Cargo received',time:'Jul 24 · 09:14',place:'Miami, FL'},
      {label:'Processing',time:'Jul 25 · 11:02',place:'Consolidation center'},
      {label:'In transit',time:'Jul 26 · 18:40',place:'En route to San Juan, PR'},
      {label:'Out for delivery',time:'Pending',place:'San Juan, PR'},
      {label:'Delivered',time:'Pending',place:'—'}
    ],
    proofTitle:'Delivery evidence', proofPhoto:'Delivery photo', proofSign:'Recipient signature', proofDoc:'Delivery document',
    proofPending:'Available once delivery is completed.'
  },
  quo:{
    title:'Request a quote', sub:'Share your operation details and receive available routes, timelines and estimated cost.',
    f:{origin:'Origin',originPh:'Miami, FL',dest:'Destination',destPh:'San Juan, PR',type:'Service type',weight:'Estimated weight',weightPh:'450 lbs',dims:'Dimensions',dimsPh:'48 x 40 x 60 in',pieces:'Pieces',piecesPh:'12',name:'Name / Company',namePh:'Comercial Bayamón LLC',email:'Email',emailPh:'operations@company.com',phone:'Phone',phonePh:'+1 787 000 0000',details:'Operation details',detailsPh:'Frequency, special requirements, dates…'},
    types:['Local delivery','Last mile','Ground freight','Consolidation','International'],
    btn:'Send request', sent:'Request sent',
    toast:'Request received. A coordinator will contact you within 24 business hours.'
  },
  pick:{
    title:'Schedule a pickup', sub:'Tell us where we collect, where we deliver and when it should happen.',
    f:{from:'Pickup address',fromPh:'1234 Logistics Way, Miami, FL',to:'Delivery address',toPh:'1204 Roosevelt Ave, San Juan, PR',date:'Date',time:'Time window',pkg:'Package information',pkgPh:'Quantity, weight and general contents',contact:'On-site contact',contactPh:'Name and phone'},
    windows:['08:00 – 11:00','11:00 – 14:00','14:00 – 17:00'],
    btn:'Schedule pickup', sent:'Pickup scheduled',
    toast:'Pickup scheduled. You will receive confirmation with the assigned tracking number.'
  },
  cov:{
    title:'Coverage', sub:'Active operations in three markets and planned expansion into Venezuela.',
    active:'Active', future:'Future expansion', legend:'Corridors', mapAlt:'TR3SLOG corridor map: United States, Puerto Rico, Dominican Republic and future expansion into Venezuela.',
    ctaT:'We connect markets. We bring opportunities closer.', ctaSub:'Reliable logistics solutions with visibility and control at every stage.',
    rows:[
      {n:'United States',d:'Purchase reception, consolidation and ground transport.',c:'Miami · Orlando · New York'},
      {n:'Puerto Rico',d:'Last-mile, commercial distribution and scheduled delivery.',c:'San Juan · Bayamón · Ponce · Caguas'},
      {n:'Dominican Republic',d:'Ocean and air coordination with document management.',c:'Santo Domingo · Santiago · La Romana'},
      {n:'Venezuela',d:'Market under evaluation. No active operation at this time.',c:'Caracas · Valencia'}
    ],
    stats:[{v:'3',l:'Active markets'},{v:'2',l:'Consolidation hubs'},{v:'48h',l:'Average transit'}]
  },
  how:{
    title:'How it works', sub:'A documented process from end to end.',
    steps:[
      {t:'Request',d:'Send your cargo details and receive a quote with real operating timelines.'},
      {t:'Pickup',d:'We coordinate collection, verify the cargo and register every piece.'},
      {t:'Transportation',d:'The shipment moves along its assigned route with tracking and updates.'},
      {t:'Delivery confirmation',d:'Closed out with photo, signature and document available in your portal.'}
    ]
  },
  about:{
    title:'About TR3SLOG', sub:'A logistics solutions company focused on transport, delivery coordination and distribution across markets.',
    missionT:'Mission', missionB:'To simplify the movement of goods through organized, secure logistics solutions adapted to each client\u2019s needs.',
    promiseT:'Promise', promiseB:'Coordinate every movement with precision, visibility and accountability.',
    valuesT:'Values',
    values:[
      {t:'Reliable',d:'We meet commitments and keep the client informed.'},
      {t:'Strategic',d:'We plan routes, timelines and resources.'},
      {t:'Secure',d:'We protect the cargo and document every operation.'},
      {t:'Technological',d:'Tracking, data and automation applied to logistics.'}
    ],
    teamT:'Leadership',
    team:[{n:'Edwin Pérez-Montalvo',r:'CEO / Founder'},{n:'Operations Director',r:'Routes and dispatch'},{n:'Commercial Director',r:'Clients and accounts'}]
  },
  cont:{
    title:'Contact', sub:'Write to us and a coordinator will follow up on your request.',
    phoneT:'Phone', emailT:'Email', waT:'WhatsApp Business', hoursT:'Business hours',
    hours:'Mon – Fri · 8:00 a.m. – 6:00 p.m. (AST)\nSat · 9:00 a.m. – 1:00 p.m.',
    addressT:'Office', address:'1234 Logistics Way\nMiami, FL 33101, USA',
    f:{name:'Name',namePh:'Your name',email:'Email',emailPh:'name@company.com',subject:'Subject',subjectPh:'Quote, claim, follow-up…',msg:'Message',msgPh:'Describe your request'},
    btn:'Send message', sent:'Message sent', toast:'Message received. We will reply within the next business day.'
  },
  faq:{
    title:'Frequently asked questions', sub:'Deliveries, tracking, pricing, claims and restricted items.',
    groups:[
      {t:'Deliveries',items:[
        {q:'How long does a local delivery take?',a:'Local deliveries are completed same-day or within the scheduled window confirmed when the route is assigned.'},
        {q:'Can I change the delivery address?',a:'Yes, as long as the shipment is not out for delivery. Request the change in your portal or through your coordinator.'}
      ]},
      {t:'Tracking',items:[
        {q:'How do I get my tracking number?',a:'It is assigned when pickup is confirmed and sent by email, and it also appears in your portal.'},
        {q:'Why does my shipment show no movement?',a:'There can be quiet periods between stages. If it exceeds 24 hours, contact support.'}
      ]},
      {t:'Pricing',items:[
        {q:'How is cost calculated?',a:'By origin, destination, weight, volume, service type and operation frequency.'},
        {q:'Do you offer volume pricing?',a:'Yes, for recurring routes and clients with continuous operations.'}
      ]},
      {t:'Claims',items:[
        {q:'What if my cargo arrived damaged?',a:'Report the incident within 48 hours with photos and the tracking number; a documented case is opened.'},
        {q:'How long does a claim take?',a:'Review takes 5 to 10 business days depending on the type of incident.'}
      ]},
      {t:'Restricted items',items:[
        {q:'What can I not ship?',a:'Hazardous materials, illegal substances, cash and items prohibited by each market\u2019s regulations.'},
        {q:'Can I ship perishables?',a:'Only on routes and conditions pre-approved by the operations team.'}
      ]}
    ]
  },
  log:{
    title:'Sign In', sub:'Access your account to manage shipments, routes and documents.',
    email:'Email address', emailPh:'name@company.com',
    password:'Password', passwordPh:'••••••••',
    remember:'Remember me', forgot:'Forgot password?',
    signinBtn:'Sign In', noAccount:'No account?', createLink:'Create account',
    errEmail:'Enter a valid email address.', errPass:'Password must be at least 8 characters.',
    success:'Signed in. Welcome to TR3SLOG.'
  },
  foot:{
    tagline:'TR3SLOG connects routes, cargo and destinations through secure, visible and efficient logistics solutions.',
    colNav:'Website', colServices:'Services', colContact:'Contact',
    privacy:'Privacy Policy', terms:'Terms of Service',
    rights:'© 2026 TR3SLOG Logistics Solutions. All rights reserved.'
  },
  legal:{
    terms:{t:'Terms of Service',b:'Use of TR3SLOG services is subject to confirmation of each operation, the accuracy of information provided by the client, and the transport conditions applicable in each market. Transit times are estimates and are confirmed when the route is assigned.'},
    privacy:{t:'Privacy Policy',b:'We collect only the information required to coordinate, transport and confirm your shipments: contact details, addresses, cargo documents and delivery evidence. Information is never shared with third parties outside the logistics operation.'}
  }
});
})();
