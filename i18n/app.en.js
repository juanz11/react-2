// App (auth · customer portal · admin) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.app = {
    auth: {
      signinT:'Sign in to TR3SLOG', signinSub:'Access your shipments, quotes and documents.',
      email:'Email', emailPh:'name@company.com', password:'Password', passwordPh:'••••••••',
      remember:'Keep me signed in', forgot:'Forgot your password?', signinBtn:'Sign in',
      noAccount:'New to TR3SLOG?', createLink:'Create an account',
      signupT:'Create your account', signupSub:'Set up your account to request shipments and follow every operation.',
      name:'Full name', namePh:'Your name', company:'Company (optional)', companyPh:'Comercial Bayamón LLC',
      phone:'Phone', phonePh:'+1 787 000 0000', confirm:'Confirm password',
      terms:'I accept the Terms of Service and Privacy Policy', signupBtn:'Create account',
      haveAccount:'Already have an account?', signinLink:'Sign in',
      resetT:'Reset your password', resetSub:'Enter your email and we will send a reset link.',
      resetBtn:'Send reset link', resetSent:'Link sent. Check your inbox for the reset instructions.',
      newPass:'New password', savePass:'Save new password', back:'Back to sign in',
      errEmail:'Enter a valid email address.', errPass:'Password must be at least 8 characters.',
      errMatch:'Passwords do not match.', errTerms:'You must accept the terms to continue.',
      errCreds:'Email or password is incorrect.'
    },
    shell: { portal:'Customer portal', admin:'Operations', signout:'Sign out', viewSite:'View website', account:'Account', role:'Corporate · BIZ-0241', client:'Comercial Bayamón LLC', operator:'Operations · San Juan hub', searchPh:'Search tracking number, client or route' },
    navC: { dashboard:'Dashboard', shipments:'My shipments', create:'Create shipment', payments:'Payments & invoices', addresses:'Addresses', support:'Support' },
    navA: { ops:'Operations dashboard', dispatch:'Shipments & dispatch', drivers:'Drivers', incidents:'Incidents' },
    dash: {
      greeting:'Good afternoon', title:'Your operations at a glance', newShipment:'New shipment', range:'Last 30 days',
      kpis:[{l:'Active shipments',v:'14',n:'3 in transit'},{l:'Delivered this month',v:'248',n:'vs. last month'},{l:'On-time rate',v:'97.6%',n:'SLA target 95%'},{l:'Pending quotes',v:'3',n:'awaiting your approval'}],
      activeT:'Active shipments', seeAll:'See all',
      quickT:'Quick actions', quick:['New shipment','Schedule pickup','Track shipment','Contact support'],
      activityT:'Recent activity',
      activity:[{t:'Delivered to Daniela Cruz',m:'TR3S-4587-8744 · 12 min ago'},{t:'Driver picked up cargo',m:'TR3S-4587-8790 · 38 min ago'},{t:'New shipment booked',m:'TR3S-4587-8821 · 1 h ago'},{t:'Invoice INV-1042 paid',m:'$1,240.00 · yesterday'}],
      alertsT:'Alerts',
      alerts:[{t:'Quote awaiting approval',d:'Quote QT-0091 expires in 2 days.'},{t:'Address needs confirmation',d:'Recipient phone missing on TR3S-4587-8702.'}]
    },
    ship: {
      title:'My shipments', searchPh:'Search by tracking number, city or recipient',
      filters:['All','In transit','Out for delivery','Delivered','Pending'],
      cols:['Tracking','Route','Service','Status','ETA',''],
      empty:'No shipments match this search. Adjust the filters or clear the search field.',
      view:'View', results:'shipments'
    },
    detail: {
      title:'Shipment detail', back:'Back to shipments',
      addressesT:'Addresses', from:'Sender', to:'Recipient',
      fromVal:'Comercial Bayamón LLC\n1234 Logistics Way, Miami, FL 33101',
      toVal:'Daniela Cruz\n1204 Roosevelt Ave, San Juan, PR 00920',
      chargesT:'Charges', charges:[{l:'Freight',v:'$860.00'},{l:'Consolidation',v:'$120.00'},{l:'Documentation',v:'$45.00'}],
      total:'Total', totalVal:'$1,025.00',
      docsT:'Documents', docs:['Bill of lading','Commercial invoice','Packing list'], download:'Download',
      evidenceT:'Delivery evidence', timelineT:'Full tracking timeline'
    },
    create: {
      title:'Create shipment', steps:['Sender','Recipient','Package','Service & pickup','Payment'],
      next:'Continue', back:'Back', submit:'Create shipment', success:'Shipment created. Tracking number TR3S-4587-8830 assigned.',
      f:{name:'Name',company:'Company',address:'Address',city:'City',zip:'ZIP / Postal code',phone:'Phone',email:'Email',pieces:'Pieces',weight:'Weight',dims:'Dimensions',contents:'Contents',declared:'Declared value',service:'Service',date:'Pickup date',window:'Time window',notes:'Notes',payment:'Payment method',card:'Card ending 4242',invoiceMe:'Bill to account'},
      review:'Review before creating', summary:'Summary'
    },
    pay: {
      title:'Payments & invoices', pendingT:'Pending payments', paidT:'Completed payments',
      cols:['Invoice','Shipment','Issued','Amount','Status',''],
      payNow:'Pay now', receipt:'Receipt', invoice:'Invoice', totalDue:'Total due', paidLabel:'Paid', pendingLabel:'Pending',
      empty:'No invoices in this section yet.'
    },
    ops: {
      title:'Operations dashboard', subtitle:'Live view of deliveries, exceptions and driver capacity.',
      kpis:[{l:'Active deliveries',v:'62',n:'18 out for delivery'},{l:'Delayed shipments',v:'5',n:'requires follow-up'},{l:'Unassigned orders',v:'7',n:'awaiting driver'},{l:'Drivers on route',v:'12',n:'of 15 available'}],
      delayedT:'Delayed shipments', unassignedT:'Unassigned orders', driversT:'Drivers', incidentsT:'Open incidents',
      driverCols:['Driver','Vehicle','Stops','Progress','Status'],
      incidentCols:['Case','Shipment','Type','Reported','Status'],
      assign:'Assign'
    },
    disp: {
      title:'Shipments & dispatch', subtitle:'Create, edit and dispatch shipments across all corridors.',
      create:'Create shipment', edit:'Edit', assignDriver:'Assign driver', changeStatus:'Change status',
      scheduleRoute:'Schedule route', reportIncident:'Report incident',
      cols:['Tracking','Client','Route','Driver','Status','Actions'],
      statuses:['Order received','Pending validation','Confirmed','Pickup scheduled','Cargo received','Processing','In transit','Out for delivery','Delivered','Incident','Cancelled'],
      saved:'Changes saved.', assigned:'Driver assigned.', incidentSaved:'Incident reported and case opened.',
      selectDriver:'Select driver', selectStatus:'Select status', unassigned:'Unassigned', apply:'Apply', cancel:'Cancel',
      incidentType:'Incident type', incidentTypes:['Damaged cargo','Failed delivery attempt','Address issue','Delay','Missing piece'], incidentNotes:'Notes'
    },
    addr: {
      title:'Addresses', add:'Add address', edit:'Edit', remove:'Remove', primary:'Primary', setPrimary:'Set as primary',
      types:['Pickup','Delivery','Billing'], cols:['Name','Address','Type','Contact',''],
      empty:'No saved addresses yet.', saved:'Address saved.',
      f:{name:'Address name',address:'Address',city:'City',zip:'ZIP code',contact:'Contact',phone:'Phone',instructions:'Delivery instructions'},
      rows:[
        {n:'Bayamón South Warehouse',a:'Rd. 167 Km 4.2, Bayamón, PR 00961',type:0,c:'R. Colón · +1 787 555 0142',primary:true},
        {n:'Tienda Caguas Centro',a:'88 Betances St, Caguas, PR 00725',type:1,c:'M. Díaz · +1 787 555 0177',primary:false},
        {n:'San Juan Office',a:'1204 Roosevelt Ave, San Juan, PR 00920',type:1,c:'L. Ortiz · +1 787 555 0118',primary:false},
        {n:'Billing · Bayamón',a:'Rd. 167 Km 4.2, Bayamón, PR 00961',type:2,c:'billing@bayamon.com',primary:false}
      ]
    },
    support: {
      title:'Support', sub:'A coordinator replies within the next business day.',
      channelsT:'Support channels', hoursT:'Business hours', hours:'Mon – Fri · 8:00 a.m. – 6:00 p.m. (AST)',
      channels:[{l:'WhatsApp Business',v:'+1 786 123 4567'},{l:'Phone',v:'+1 786 123 4567'},{l:'Email',v:'info@tr3slog.com'},{l:'Telegram',v:'@TR3SLOG'},{l:'Discord',v:'discord.gg/tr3slog'}],
      formT:'Open a case', f:{subject:'Subject',subjectPh:'Claim, follow-up, billing…',ship:'Related shipment',shipPh:'TR3S-0000-0000',msg:'Message',msgPh:'Describe your request'},
      submit:'Submit case', sent:'Case opened. You will receive the reference number by email.',
      openT:'Open cases', open:[{id:'CS-0231',t:'Damaged cargo',st:'Under review',when:'Jul 25'}]
    },
    rows: [
      {id:'TR3S-4587-8821',client:'Comercial Bayamón LLC',route:'Miami → San Juan',svc:'Consolidated',status:6,eta:'Jul 31',driver:'E. Rivera'},
      {id:'TR3S-4587-8790',client:'Farmacia Del Valle',route:'San Juan → Ponce',svc:'Last mile',status:7,eta:'Jul 27',driver:'J. Mejía'},
      {id:'TR3S-4587-8744',client:'Tienda Caguas Centro',route:'Miami → Santo Domingo',svc:'Ocean freight',status:8,eta:'Jul 22',driver:'C. Núñez'},
      {id:'TR3S-4587-8702',client:'Almacén Bayamón Sur',route:'Bayamón → Caguas',svc:'Local delivery',status:0,eta:'—',driver:''},
      {id:'TR3S-4587-8698',client:'E-shop Isla Verde',route:'Miami → Orlando',svc:'Ground freight',status:9,eta:'Jul 26',driver:'P. Rivas'}
    ],
    invoices: [
      {id:'INV-1044',ship:'TR3S-4587-8821',date:'Jul 24, 2026',amount:'$1,025.00',paid:false},
      {id:'INV-1043',ship:'TR3S-4587-8790',date:'Jul 21, 2026',amount:'$318.00',paid:false},
      {id:'INV-1042',ship:'TR3S-4587-8744',date:'Jul 14, 2026',amount:'$1,240.00',paid:true},
      {id:'INV-1041',ship:'TR3S-4587-8698',date:'Jul 08, 2026',amount:'$640.00',paid:true}
    ],
    drivers: [
      {n:'E. Rivera',v:'Van 04',s:'18',p:'11 / 18',st:'On route'},
      {n:'J. Mejía',v:'Van 07',s:'14',p:'9 / 14',st:'On route'},
      {n:'C. Núñez',v:'Truck 02',s:'6',p:'6 / 6',st:'Completed'},
      {n:'P. Rivas',v:'Van 11',s:'0',p:'—',st:'Available'}
    ],
    incidents: [
      {id:'CS-0231',ship:'TR3S-4587-8744',type:'Damaged cargo',when:'Jul 25 · 10:12',st:'Under review'},
      {id:'CS-0230',ship:'TR3S-4587-8790',type:'Failed delivery attempt',when:'Jul 24 · 16:40',st:'Rescheduled'}
    ]
  };
})();
