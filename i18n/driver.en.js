// Driver app (21–30) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.drv = {
    shell: { app:'Driver app', driver:'E. Rivera', vehicle:'Van 04 · PR-8842', hub:'San Juan hub', online:'Available', offline:'Unavailable', syncOn:'Synced', syncOff:'Offline · 3 actions queued', signout:'Sign out' },
    nav: { dash:'Today\u2019s route', routes:'My routes', scan:'Scan', incidents:'Incidents', profile:'Profile' },
    common: { gps:'GPS', timestamp:'Date & time', photo:'Photo', addPhoto:'Take photo', signature:'Signature', signHere:'Sign here', clear:'Clear', notes:'Notes', notesPh:'Stop observations', save:'Save', submit:'Submit', cancel:'Cancel', back:'Back', required:'Please complete the required fields.', savedOffline:'Saved locally. It will sync once you are back online.', capturedAt:'Captured', condition:'Package condition', conditions:['Good','Packaging opened','Damaged'], qty:'Piece count', call:'Call', message:'Message', navigate:'Navigate', eta:'Estimated arrival', distance:'Distance', duration:'Duration', stops:'Stops', vehicle:'Vehicle', status:'Status', audit:'Audit log' },
    dash: {
      title:'Today\u2019s route', date:'Monday, July 27', start:'Start route', pause:'Pause route', resume:'Resume route', complete:'Complete route',
      kpis:[{l:'Pending pickups',v:'4'},{l:'Pending deliveries',v:'7'},{l:'Completed stops',v:'11'},{l:'Delayed stops',v:'2'}],
      nextT:'Next stop', alertsT:'Alerts & incidents',
      alerts:[{t:'Stop 13 delayed',d:'Delivery window expired 22 min ago.'},{t:'Open incident CS-0231',d:'Damaged cargo · awaiting instructions.'}],
      progress:'Route progress', started:'Route in progress', notStarted:'Route not started'
    },
    routes: {
      title:'My routes', searchPh:'Search by route, city or date',
      tabs:['Today','Upcoming','Completed'],
      cols:['Route','Date','Stops','Duration','Vehicle','Status'],
      empty:'No routes in this section.',
      items:[
        {id:'RT-2607-A',date:'Jul 27',stops:'18',dur:'6 h 20 m',veh:'Van 04',st:'In progress'},
        {id:'RT-2707-B',date:'Jul 28',stops:'15',dur:'5 h 40 m',veh:'Van 04',st:'Scheduled'},
        {id:'RT-2807-C',date:'Jul 29',stops:'21',dur:'7 h 10 m',veh:'Van 07',st:'Scheduled'},
        {id:'RT-2507-A',date:'Jul 26',stops:'16',dur:'5 h 55 m',veh:'Van 04',st:'Completed'},
        {id:'RT-2407-A',date:'Jul 25',stops:'19',dur:'6 h 45 m',veh:'Van 04',st:'Completed'}
      ]
    },
    route: {
      title:'Route details', mapT:'Route map', instructionsT:'Route instructions',
      instructions:'Leave the hub via PR-22 eastbound. Complete commercial pickups before 11:00 a.m., then continue with residential deliveries in order.',
      reorder:'Reorder stops', reorderLocked:'Reordering requires operations authorization.', reorderOn:'Authorized by operations',
      moveUp:'Move up', moveDown:'Move down', totals:'Route totals',
      types:{pickup:'Pickup',delivery:'Delivery'},
      states:{done:'Completed',next:'Next',pending:'Pending',late:'Delayed'}
    },
    stop: {
      title:'Stop details', instructionsT:'Delivery instructions',
      instructions:'Deliver at the rear loading dock. Ask for the shift supervisor.',
      pkgT:'Package information', pkg:'3 pieces · 148 lbs · Consolidated',
      completePickup:'Confirm pickup', completeDelivery:'Confirm delivery', failed:'Failed delivery'
    },
    scan: {
      title:'Scan package', hint:'Align the barcode or QR code inside the frame.',
      manual:'Manual entry', manualPh:'TR3S-0000-0000', scanBtn:'Verify code',
      verified:'Package verified and assigned to this stop.',
      invalid:'Invalid code. Check the tracking number.',
      duplicate:'This package was already scanned on this route.',
      historyT:'Scan history', queueT:'Offline queue', queueNote:'It will be sent automatically once the connection is restored.',
      history:[{id:'TR3S-4587-8821',t:'09:14',st:'Verified'},{id:'TR3S-4587-8790',t:'09:41',st:'Verified'},{id:'TR3S-4587-8744',t:'10:02',st:'Queued'}]
    },
    pickup: {
      title:'Pickup confirmation', received:'I confirm the cargo was received',
      senderName:'Sender name', senderPh:'Name of the person releasing cargo',
      done:'Pickup confirmed and recorded with GPS and timestamp.'
    },
    delivery: {
      title:'Delivery confirmation', recipient:'Recipient name', recipientPh:'Name of the person receiving',
      gpsVerified:'Location verified within the delivery radius',
      receipt:'Proof of delivery', receiptBtn:'Generate receipt',
      done:'Delivery completed. Receipt available to the customer.'
    },
    failed: {
      title:'Failed delivery', reasonT:'Standardized reason',
      reasons:['Recipient unavailable','Incorrect address','Access denied','Recipient refused delivery','Unsafe location','Package damaged','Payment pending','Other documented reason'],
      photoRequired:'A photo is required for this reason.',
      nextT:'Next instruction', next:['Reschedule delivery','Return to hub'],
      done:'Failed attempt recorded. Operations has been notified.'
    },
    incident: {
      title:'Report incident', catT:'Category',
      cats:['Vehicle issue','Accident','Package damage','Security concern','Route obstruction','Customer dispute','Delivery exception'],
      refT:'Shipment or route reference', refPh:'TR3S-0000-0000 or RT-0000-A',
      descT:'Description', descPh:'Describe what happened',
      sevT:'Severity level', sev:['Low','Medium','High','Critical'],
      emergency:'Contact emergency', submit:'Submit to operations',
      done:'Incident submitted to operations. Case CS-0232 opened.',
      openT:'My incidents',
      open:[{id:'CS-0231',t:'Damaged cargo',ship:'TR3S-4587-8744',when:'Jul 25 · 10:12',st:'Under review',sev:'Medium'}]
    },
    profile: {
      title:'Profile & documents', personalT:'Personal information',
      name:'Full name', id:'Employee ID', phone:'Phone', email:'Email',
      photoT:'Driver photograph', vehicleT:'Assigned vehicle',
      docsT:'Documents', docs:[
        {t:'Driver license',n:'PR-4471882',exp:'Expires Mar 14, 2028',ok:true},
        {t:'Vehicle insurance',n:'POL-99412',exp:'Expires Sep 02, 2026',ok:true},
        {t:'Vehicle inspection',n:'INSP-2026-04',exp:'Expires Aug 18, 2026',ok:false}
      ],
      expSoon:'Expiring soon', valid:'Valid',
      trainingT:'Training', training:[{t:'Defensive driving',st:'Completed'},{t:'Cargo handling',st:'Completed'},{t:'Incident protocol',st:'Pending'}],
      emergencyT:'Emergency contact', emergency:'María Rivera · +1 787 555 0184',
      langT:'Preferred language', securityT:'Security',
      security:['Change password','Two-step authentication','Authorized devices']
    }
  };
})();
