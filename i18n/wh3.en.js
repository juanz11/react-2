// Consolidation, transfers, units & counts (147–154) — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.wh3 = {
    shell: { portal:'Warehouse · movements', account:'TR3SLOG · Warehouse management', signout:'Sign out', searchPh:'Scan or search pallet, container, transfer or count',
      demo:'Placeholder figures', section:{units:'Consolidation & load units',counts:'Counts & adjustments'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{wmgr:'Warehouse manager',wsup:'Warehouse supervisor',recv:'Receiving clerk',invctl:'Inventory controller',picker:'Picker',packer:'Packer',disp:'Dispatcher',compliance:'Compliance reviewer',finance:'Finance',sysadmin:'System administrator'} },
    nav: { cons:'Package consolidation', decons:'Deconsolidation', transfers:'Warehouse transfers', pallets:'Pallets', containers:'Containers & load units', cycle:'Cycle counting', physical:'Physical inventory', adjust:'Inventory adjustments' },
    common: { export:'Export', pdf:'PDF', excel:'Excel', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', submit:'Submit', approve:'Approve', reject:'Reject', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive',
      empty:'No records for the selected filters.', emptyHint:'Adjust the warehouse, zone or period to see results.',
      errorT:'The information could not be loaded', errorHint:'The warehouse service did not respond. Retry in a moment.', retry:'Retry',
      offlineT:'Offline mode', offlineHint:'Scans and counts are queued on the device and sync when the connection returns.',
      deniedT:'You do not have access to this section', deniedHint:'These movements are limited to authorized roles. Request access from a warehouse manager.',
      required:'Please complete the required fields.', exported:'Export prepared and sent to your email.',
      auditT:'Movement history', auditNote:'Movement and adjustment records are immutable.',
      restricted:'Restricted to authorized roles' },
    cons: {
      title:'Package consolidation', sub:'Combine packages from the same owner into a single shipment with client approval.',
      scan:{t:'Scan packages to consolidate',hint:'Only packages of the same client are accepted',ph:'Scan package',action:'Add to consolidation',ok:'Package added',okLabel:'Added',failLabel:'Different owner',empty:'Scan a package first.',now:'just now',
        recent:[{code:'PKG-88512',at:'09:41',ok:true},{code:'PKG-88508',at:'09:40',ok:true},{code:'PKG-88477',at:'09:38',ok:false}]},
      list:{t:'Selected packages',exp:true,cols:['Package','Owner','Contents','Weight','Dimensions','Location','Compatibility','Status'],rows:[
        {c:['PKG-88512','Distribuidora Caribe','General','—— lbs','—— in','B-04-14','Compatible'],st:'ok',pill:'Selected'},
        {c:['PKG-88508','Distribuidora Caribe','Heavy','—— lbs','—— in','C-02-07','Compatible'],st:'ok',pill:'Selected'},
        {c:['PKG-88505','Distribuidora Caribe','Perishable','—— lbs','—— in','D-01-02','Not compatible · cold chain'],st:'warn',pill:'Excluded'},
        {c:['PKG-88477','Retail Miami LLC','General','—— lbs','—— in','A-01-05','Different owner'],st:'bad',pill:'Rejected'}]},
      panels:[{t:'Consolidated result',items:[{k:'New tracking',v:'CN-0428 · generated on approval'},{k:'Packages',v:'2 of 4 selected'},{k:'Consolidated weight',v:'—— lbs'},{k:'Final dimensions',v:'—— in'},{k:'Repacking',v:'Reduce volume'},{k:'Original packages',v:'Kept as related references'}]},
        {t:'Costs & approval',items:[{k:'Repacking service',v:'$ ——'},{k:'Storage adjustment',v:'$ ——'},{k:'Client approval',v:'Requested 09:42'},{k:'Approved by',v:'—'},{k:'Effect',v:'No dispatch without approval'}]}],
      steps:{t:'Consolidation flow',items:['Packages selected','Compatibility verified','Client approval','Repacked','New tracking issued'],action:'Advance consolidation',ok:'Consolidation advanced and recorded in the movement history.'},
      note:'Packages of different owners are never consolidated, and the original references stay linked to the new tracking.'
    },
    decons: {
      title:'Deconsolidation', sub:'Open a consolidated load, confirm contents and assign new locations.',
      scan:{t:'Scan internal packages',hint:'Each package generates an inventory event',ph:'Scan package',action:'Confirm package',ok:'Package confirmed',okLabel:'Confirmed',failLabel:'Not in the manifest',empty:'Scan a package first.',now:'just now',
        recent:[{code:'PKG-88601',at:'10:02',ok:true},{code:'PKG-88602',at:'10:03',ok:true},{code:'PKG-88610',at:'10:04',ok:false}]},
      list:{t:'Consolidated load CN-0421',exp:true,cols:['Package','Client','Expected','Confirmed','Condition','New location','Event','Status'],rows:[
        {c:['PKG-88601','Distribuidora Caribe','1','1','Good','B-05-02','Putaway'],st:'ok',pill:'Confirmed'},
        {c:['PKG-88602','Distribuidora Caribe','1','1','Good','B-05-03','Putaway'],st:'ok',pill:'Confirmed'},
        {c:['PKG-88603','Importadora RD','1','1','Crushed box','DMG-02','Damage recorded'],st:'bad',pill:'Damaged'},
        {c:['PKG-88604','Importadora RD','1','—','—','—','Pending'],st:'warn',pill:'Not found'}]},
      panels:[{t:'Load summary',items:[{k:'Load',v:'CN-0421'},{k:'Origin',v:'Miami hub'},{k:'Expected packages',v:'4'},{k:'Confirmed',v:'3'},{k:'Differences',v:'1 not found · 1 damaged'},{k:'Traceability',v:'Kept to the original packages'}]},
        {t:'Next steps',items:[{k:'Not found',v:'Opens a lost-goods investigation'},{k:'Damaged',v:'Claim assessment'},{k:'Confirmed',v:'Individual distribution'},{k:'Approval',v:'Supervisor for differences'}]}],
      steps:{t:'Deconsolidation flow',items:['Load received','Opened','Contents confirmed','Differences recorded','Ready for distribution'],action:'Advance deconsolidation',ok:'Deconsolidation advanced and recorded in the movement history.'},
      note:'Each confirmed package creates its own inventory event; unconfirmed packages stay open as differences.'
    },
    transfers: {
      title:'Warehouse transfers', sub:'Movements between facilities with custody chain and receipt at destination.',
      stats:[{k:'In transit',v:'——',d:'Placeholder'},{k:'Awaiting approval',v:'——',d:'Placeholder'},{k:'Received with differences',v:'——',d:'Needs review'},{k:'Completed this month',v:'——',d:'Placeholder'}],
      filters:['All','Draft','Approved','Preparing','In transit','Partially received','Received','Cancelled'],
      list:{t:'Transfers',exp:true,cols:['Transfer','Origin','Destination','Goods','Carrier','Vehicle','Departure','Estimated','Received','Differences','Status'],rows:[
        {c:['TRF-2210','Miami hub','San Juan hub','—— units','Caribe Freight Lines','TRK-08','2026-07-26','2026-07-29','—','—'],st:'info',pill:'In transit'},
        {c:['TRF-2208','Miami hub','Santo Domingo','—— units','Antillas Air Cargo','—','2026-07-25','2026-07-27','Partial','2 units'],st:'warn',pill:'Partially received'},
        {c:['TRF-2205','San Juan hub','Miami hub','—— units','Caribe Freight Lines','TRK-04','2026-07-22','2026-07-25','2026-07-25','—'],st:'ok',pill:'Received'},
        {c:['TRF-2203','Miami hub','San Juan hub','—— units','—','—','—','—','—','—'],st:'neutral',pill:'Draft'}]},
      form:{t:'New transfer',fields:[{l:'Origin warehouse',ph:'Miami hub',span:1},{l:'Destination warehouse',ph:'San Juan hub',span:1},{l:'Goods',ph:'Packages, SKUs or pallets',span:2},{l:'Carrier',ph:'Carrier name',span:1},{l:'Vehicle',ph:'Plate or unit',span:1},{l:'Departure date',ph:'YYYY-MM-DD',span:1},{l:'Estimated arrival',ph:'YYYY-MM-DD',span:1},{l:'Documents',ph:'Manifest, seal number…',span:2}],submit:'Save transfer',ok:'Transfer saved as a draft pending approval.'},
      panels:[{t:'Custody chain · TRF-2208',items:[{k:'Handed over by',v:'C. Méndez · Miami'},{k:'Carrier',v:'Antillas Air Cargo'},{k:'Seal',v:'SL-9921'},{k:'Received by',v:'L. Peña · Santo Domingo'},{k:'Record',v:'Immutable'}]},
        {t:'Differences · TRF-2208',items:[{k:'Expected',v:'—— units'},{k:'Received',v:'—— units'},{k:'Difference',v:'2 units'},{k:'Investigation',v:'Open'},{k:'Approval',v:'Warehouse manager'}]}],
      steps:{t:'Transfer flow',items:['Draft','Approved','Preparing','In transit','Received'],action:'Advance transfer',ok:'Transfer advanced and recorded in the movement history.'},
      note:'A transfer with differences cannot be closed without investigation and manager approval.'
    },
    pallets: {
      title:'Pallet management', sub:'Build, seal and dispatch pallets with full contents history.',
      scan:{t:'Add packages to pallet',hint:'Scan the pallet, then each package',ph:'Scan pallet or package',action:'Add to pallet',ok:'Package added',okLabel:'Added',failLabel:'Pallet sealed',empty:'Scan the pallet first.',now:'just now',
        recent:[{code:'PLT-0412 → PKG-88601',at:'10:12',ok:true},{code:'PLT-0412 → PKG-88602',at:'10:13',ok:true},{code:'PLT-0410 → PKG-88603',at:'10:14',ok:false}]},
      list:{t:'Pallets',exp:true,cols:['Pallet','Client','Packages','Weight','Dimensions','Location','Sealed','Photos','Status'],rows:[
        {c:['PLT-0412','Distribuidora Caribe','—— packages','—— lbs','—— in','CON-02','No','2'],st:'info',pill:'Building'},
        {c:['PLT-0410','Importadora RD','—— packages','—— lbs','—— in','DSP-01','Yes · SL-9930','3'],st:'ok',pill:'Ready to dispatch'},
        {c:['PLT-0407','Retail Miami LLC','—— packages','—— lbs','—— in','—','Yes · SL-9925','3'],st:'neutral',pill:'Dispatched'},
        {c:['PLT-0405','Textiles Santiago','—— packages','—— lbs','—— in','CON-01','No','1'],st:'warn',pill:'Awaiting weighing'}]},
      form:{t:'Pallet details · PLT-0412',fields:[{l:'Pallet code',ph:'PLT-0412',span:1},{l:'Client',ph:'Owner account',span:1},{l:'Weight',ph:'—— lbs',span:1},{l:'Dimensions',ph:'L × W × H',span:1},{l:'Location',ph:'CON-02',span:1},{l:'Seal number',ph:'SL-9931',span:1}],submit:'Save pallet',ok:'Pallet saved. Seal it to enable dispatch.'},
      hist:{t:'Pallet history',cols:['Date','Pallet','Action','Item','User'],rows:[
        {c:['2026-07-27 10:13','PLT-0412','Package added','PKG-88602','C. Méndez']},
        {c:['2026-07-27 10:12','PLT-0412','Package added','PKG-88601','C. Méndez']},
        {c:['2026-07-27 09:50','PLT-0410','Sealed','SL-9930','C. Méndez']},
        {c:['2026-07-26 16:40','PLT-0407','Dispatched','RT-4415','M. Rivas']}]},
      note:'A sealed pallet cannot receive or release packages without breaking the seal, which is recorded with a reason.'
    },
    containers: {
      title:'Containers & load units', sub:'Containers with seals, assigned goods and documentation.',
      filters:['All','Loading','Sealed','In transit','At destination','Empty'],
      list:{t:'Containers',exp:true,cols:['Container','Type','Capacity','Seal','Goods','Origin','Destination','Carrier','Loaded','Departure','Status'],rows:[
        {c:['CNT-40HC-1102','40 ft HC','—— ft³','SL-9940','—— pallets','Miami hub','Santo Domingo','Caribe Freight Lines','2026-07-26','2026-07-27'],st:'info',pill:'In transit'},
        {c:['CNT-20ST-0884','20 ft ST','—— ft³','SL-9938','—— pallets','Miami hub','San Juan hub','Caribe Freight Lines','2026-07-25','2026-07-26'],st:'ok',pill:'At destination'},
        {c:['CNT-40RF-0451','40 ft reefer','—— ft³','—','—— pallets','Miami hub','Santo Domingo','—','—','—'],st:'warn',pill:'Loading'},
        {c:['CNT-20ST-0870','20 ft ST','—— ft³','—','—','Miami hub','—','—','—','—'],st:'neutral',pill:'Empty'}]},
      panels:[{t:'Container CNT-40RF-0451',items:[{k:'Type',v:'40 ft reefer · 2–8 °C'},{k:'Temperature log',v:'Every 4 hours'},{k:'Assigned goods',v:'Cold-chain pallets'},{k:'Seal',v:'Pending · applied at closing'},{k:'Documents',v:'Manifest · packing list'}]},
        {t:'History',items:[{k:'2026-07-27 08:10',v:'Loading started'},{k:'2026-07-26 17:00',v:'Pre-cooling verified'},{k:'2026-07-26 15:20',v:'Container inspected'},{k:'Record',v:'Immutable'}]}],
      note:'A container cannot depart without a seal number recorded and its documentation attached.'
    },
    cycle: {
      title:'Cycle counting', sub:'Zone counts with blind quantities, recount and approved adjustments.',
      stats:[{k:'Open counts',v:'——',d:'Placeholder'},{k:'Locations counted',v:'——',d:'Placeholder'},{k:'Differences',v:'——',d:'Needs review'},{k:'Adjustments pending approval',v:'——',d:'Placeholder'}],
      filters:['All','Open','Counting','In recount','Awaiting approval','Closed'],
      list:{t:'Count CC-0912 · zone B',exp:true,cols:['Location','SKU or package','Physical quantity','Recount','Difference','Counter','Time','Status'],rows:[
        {c:['B-04-12','SKU-2201','——','—','—','L. Rosario','09:05'],st:'ok',pill:'Matches'},
        {c:['B-04-14','PKG-88512','1','—','—','L. Rosario','09:07'],st:'ok',pill:'Matches'},
        {c:['B-05-02','SKU-4102','——','——','—— short','L. Rosario','09:12'],st:'bad',pill:'Difference'},
        {c:['B-05-03','SKU-4102','——','——','—','M. Rivas','09:18'],st:'warn',pill:'Recounted'}]},
      form:{t:'New count',fields:[{l:'Warehouse',ph:'Miami hub',span:1},{l:'Zone',ph:'B',span:1},{l:'Locations',ph:'Range or selection',span:1},{l:'Counters',ph:'Assigned team',span:1},{l:'Blind count',ph:'Expected quantity hidden',span:1},{l:'Scheduled date',ph:'YYYY-MM-DD',span:1}],submit:'Create count',ok:'Count created with expected quantities hidden.'},
      panels:[{t:'Count rules',items:[{k:'Blind count',v:'Expected quantity hidden from the counter'},{k:'Difference',v:'Requires recount by a different person'},{k:'Adjustment',v:'Only with supervisor approval'},{k:'Movements',v:'Blocked in the zone during the count'},{k:'Closure',v:'Counter and approver recorded'}]}],
      steps:{t:'Count flow',items:['Created','Counting','Recount','Adjustments approved','Closed'],action:'Advance count',ok:'Count advanced and recorded in the movement history.'},
      note:'A count cannot be closed with unresolved differences or unapproved adjustments.'
    },
    physical: {
      title:'General physical inventory', sub:'Planned full count with movement freeze, teams and final report.',
      stats:[{k:'Zones planned',v:'——',d:'Placeholder'},{k:'Zones counted',v:'——',d:'Placeholder'},{k:'Differences',v:'——',d:'Needs review'},{k:'Adjustment value',v:'$ ——',d:'Placeholder'}],
      filters:['Planning','Counting','Recount','Approval','Closed'],
      list:{t:'Physical inventory PI-2026-07',exp:true,cols:['Zone','Team','First count','Recount','Differences','Adjustments','Approved by','Status'],rows:[
        {c:['A','Team 1','Complete','Complete','—— items','—— items','C. Méndez'],st:'ok',pill:'Closed'},
        {c:['B','Team 2','Complete','In progress','—— items','Pending','—'],st:'warn',pill:'In recount'},
        {c:['C','Team 3','In progress','—','—','—','—'],st:'info',pill:'Counting'},
        {c:['D','Team 1','Not started','—','—','—','—'],st:'neutral',pill:'Planned'}]},
      panels:[{t:'Planning',items:[{k:'Date',v:'2026-07-31'},{k:'Movement freeze',v:'06:00 – 14:00'},{k:'Teams',v:'3 teams · 9 people'},{k:'Zones',v:'A · B · C · D'},{k:'Sign-off',v:'Warehouse manager and finance'}]},
        {t:'Closure',items:[{k:'Final report',v:'Generated at closing'},{k:'Adjustments',v:'Approved before posting'},{k:'Evidence',v:'Count sheets and photos'},{k:'Closing signature',v:'Pending'}]}],
      steps:{t:'Physical inventory flow',items:['Planned','Movements frozen','Counted','Recount and differences','Closed with signature'],action:'Advance inventory',ok:'Physical inventory advanced and recorded in the movement history.'},
      note:'Movements stay frozen during the count; anything received in that window is recorded separately.'
    },
    adjust: {
      title:'Inventory adjustments', sub:'Every adjustment needs a reason, evidence and approval, and is never editable afterwards.',
      filters:['All','Increase','Decrease','Location','State','Lot','Awaiting approval'],
      list:{t:'Adjustments',exp:true,cols:['Adjustment','Type','Item','Location','Previous value','New value','Reason','Evidence','Requested by','Approved by','Status'],rows:[
        {c:['ADJ-W-0412','Decrease','SKU-4102','B-05-02','——','——','Count difference CC-0912','Count sheet','L. Rosario','—'],st:'warn',pill:'Awaiting approval'},
        {c:['ADJ-W-0410','State change','PKG-88603','DMG-02','Available','Damaged','Damage on deconsolidation','3 photos','C. Méndez','C. Méndez'],st:'ok',pill:'Approved'},
        {c:['ADJ-W-0408','Location','SKU-2201','A-01-03','A-01-05','A-01-03','Incorrect location detected','Scan log','C. Méndez','C. Méndez'],st:'ok',pill:'Approved'},
        {c:['ADJ-W-0404','Lot correction','SKU-3310','D-01-04','LOT-2026-05','LOT-2026-06','Wrong lot recorded at receipt','Receipt document','L. Rosario','C. Méndez'],st:'ok',pill:'Approved'}]},
      form:{t:'New adjustment',fields:[{l:'Type',ph:'Increase, decrease, location, state, lot',span:1},{l:'Item',ph:'SKU or package',span:1},{l:'Location',ph:'B-05-02',span:1},{l:'New value',ph:'Quantity, location or state',span:1},{l:'Reason',ph:'Required · explain the cause',span:2},{l:'Evidence',ph:'Count sheet, photos, document',span:2}],submit:'Request adjustment',ok:'Adjustment requested. It applies only after approval.'},
      panels:[{t:'Approval limits',items:[{k:'Up to —— units',v:'Warehouse supervisor'},{k:'Above —— units',v:'Warehouse manager'},{k:'Value above $ ——',v:'Manager and finance'},{k:'State change to damaged',v:'Supervisor · claim assessed'},{k:'Record',v:'Immutable history'}]}],
      note:'Adjustments never overwrite history: the previous value stays on record with its reason and approver.'
    }
  };
})();
