// Pre-handoff audit — English
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root.en = root.en || {};
  d.aud = {
    shell: { portal:'Pre-handoff audit', account:'TR3SLOG · Quality review', signout:'Sign out', searchPh:'Search module, defect, flow or finding',
      demo:'Design audit', section:{scope:'Scope and function',risk:'Roles, GPS and data',quality:'Quality and handoff'},
      roleT:'Active role', stateT:'View state',
      states:{data:'Data',loading:'Loading',empty:'Empty',error:'Error',offline:'Offline'},
      roles:{qa:'QA engineer',arch:'Platform architect',pm:'Product manager',secadm:'Security administrator',privadm:'Privacy administrator',devops:'DevOps and SRE',design:'Design',ops:'Operations manager',exec:'Leadership',sysadmin:'System administrator'} },
    nav: { summary:'Audit summary', inventory:'Scope and navigation', functionality:'Functionality', flows:'Critical flows', roles:'Roles and security', gps:'GPS and maps', data:'Data and APIs', a11y:'Design and accessibility', langs:'Languages', gate:'Classification and decision' },
    common: { export:'Export', filters:'Filters', search:'Search', save:'Save', cancel:'Cancel', view:'View', download:'Download', all:'All', active:'Active', inactive:'Inactive', copy:'Copy',
      empty:'No findings for the selected criteria.', emptyHint:'Adjust the filters.',
      errorT:'Could not load the findings', errorHint:'The service did not respond. Internal code SRV-503.', retry:'Retry',
      offlineT:'Offline', offlineHint:'Showing cached data; actions are queued.',
      deniedT:'This view is restricted to the quality team', deniedHint:'The audit report contains open defects and handoff decisions; only authorized roles can read it.',
      required:'Complete the required fields.', exported:'Export prepared.', copied:'Content copied.',
      restricted:'Internal quality report' },

    summary: {
      title:'Audit summary', sub:'What was reviewed, what was fixed during the review and what remains before freezing the version.',
      stats:[{k:'Modules reviewed',v:'36',d:'Design files'},{k:'Administration screens',v:'280',d:'With role gating'},{k:'Portal and site screens',v:'60',d:'Site, client, driver, international'},{k:'Languages verified',v:'3',d:'en · es · zh-CN'},{k:'P0 defects',v:'0',d:'None open'},{k:'P1 defects',v:'0',d:'None open'},{k:'P2 defects',v:'4',d:'Documented'},{k:'P3 defects',v:'3',d:'To the backlog'},{k:'Fixed in this review',v:'5',d:'See register'},{k:'Translation parity',v:'100 %',d:'Keys compared'},{k:'Screens with a real backend',v:'0',d:'This is design, not product'},{k:'Decision',v:'Ready to hand off',d:'With conditions'}],
      list:{t:'Result per audit area',exp:true,cols:['Area','Reviewed','Findings','Fixed now','Open','Result'],rows:[
        {c:['Scope and navigation','36 modules, 340 screens','2','0','2','No blockers'],st:'ok',pill:'Passed'},
        {c:['Functionality','States, exports, forms','1','1','0','No blockers'],st:'ok',pill:'Passed'},
        {c:['Critical flows','10 end-to-end flows','0','0','0','Covered as design'],st:'ok',pill:'Passed'},
        {c:['Roles and security','Gating of 280 screens','0','0','0','No ungated screens'],st:'ok',pill:'Passed'},
        {c:['GPS and maps','States, accuracy and separation','1','1','0','No blockers'],st:'ok',pill:'Passed'},
        {c:['Data and APIs','Declared contracts and models','1','0','1','Backend missing'],st:'warn',pill:'Conditional'},
        {c:['Design and accessibility','Target sizes and contrast','2','2','0','No blockers'],st:'ok',pill:'Passed'},
        {c:['Languages','3 languages, 38 packs','3','3','0','Full parity'],st:'ok',pill:'Passed'},
        {c:['Performance','Only measurable with real data','1','0','1','Not measurable yet'],st:'warn',pill:'Conditional'},
        {c:['Functional compliance','Classification of 340 screens','1','0','1','See classification'],st:'warn',pill:'Conditional'}]},
      note:'Conclusion: no P0 or P1 defects are open, so the version can be frozen and handed off. One condition runs through the whole report: this is the visual and functional definition of the product, not a system wired to a backend.'
    },
    inventory: {
      title:'Scope and navigation', sub:'A real inventory of what was built, with intentional repetitions identified.',
      filters:['All','Site and portals','Administration','Warehouse','E-commerce','GPS and privacy'],
      list:{t:'Module inventory',exp:true,cols:['Module','Range','Screens','Languages','Role required','View states'],rows:[
        {c:['Public site','1–10','10','3','Public','Loading and error'],st:'ok',pill:'Complete'},
        {c:['Client app','11–20','10','3','Client','Five states'],st:'ok',pill:'Complete'},
        {c:['Driver app','21–30','10','3','Driver','Five states'],st:'ok',pill:'Complete'},
        {c:['Business portal','31–40','10','3','Business client','Five states'],st:'ok',pill:'Complete'},
        {c:['International and administration','41–60','20','3','Internal','Five states'],st:'ok',pill:'Complete'},
        {c:['Operations, finance and support','61–90','30','3','Internal','Five states'],st:'ok',pill:'Complete'},
        {c:['Enterprise, partners and quality','91–130','40','3','Internal','Five states'],st:'ok',pill:'Complete'},
        {c:['Warehouse','131–170','40','3','Warehouse','Six states with offline'],st:'ok',pill:'Complete'},
        {c:['E-commerce and fulfillment','171–220','50','3','Fulfillment and seller','Six states with offline'],st:'ok',pill:'Complete'},
        {c:['GPS privacy','221–260','40','3','Privacy and security','Six states'],st:'ok',pill:'Complete'},
        {c:['Maps','261–300','40','3','Operations','Six states'],st:'ok',pill:'Complete'},
        {c:['GPS architecture','301–340','40','3','Technical','Six states'],st:'ok',pill:'Complete'}]},
      panels:[{t:'Repetitions reviewed and justified',items:[{k:'Picking in warehouse and in e-commerce',v:'Different contexts: internal order and store order'},{k:'Consolidation in warehouse and in fulfillment',v:'Different objects: packages and orders'},{k:'Returns in warehouse and in e-commerce',v:'Physical receiving versus the RMA process'},{k:'Geofences in maps and in architecture',v:'Operational use versus technical configuration'},{k:'Reports per module',v:'Each with its own source and permission'}]},
        {t:'Open findings',items:[{k:'A-01 · Breadcrumbs',v:'Navigation is two levels deep and does not use them; document the decision'},{k:'A-02 · Global search',v:'The field exists per module but does not search across modules'}]}],
      note:'No screen sits outside a flow. Functions that repeat do so in different contexts with different permissions, and are documented that way so the development team does not merge them by mistake.'
    },
    functionality: {
      title:'Functionality', sub:'What responds to interaction and what is, for now, only visual.',
      list:{t:'Functional review',exp:true,cols:['Element','Coverage','Current behavior','Missing for production'],rows:[
        {c:['Screen navigation','340 screens','Switches views and marks the active item','Nothing'],st:'ok',pill:'Works'},
        {c:['Language switch','All modules','Switches and persists in the browser','Nothing'],st:'ok',pill:'Works'},
        {c:['Role switch','280 screens','Recomputes navigation and blocks views','Real authentication'],st:'ok',pill:'Works'},
        {c:['Chip filters','All listings','Visible, accessible selection','Backend query'],st:'warn',pill:'UI only'},
        {c:['PDF and Excel export','33 modules','Confirms the action with a notice','Real file generation'],st:'warn',pill:'UI only'},
        {c:['Forms','Create and edit','Required-field validation and messages','Persistence'],st:'warn',pill:'Partial'},
        {c:['Code scanning','Warehouse and fulfillment','Accepts input and logs recent scans','Real scanner'],st:'warn',pill:'UI only'},
        {c:['Table actions','All listings','Confirm the action with a notice','Effect on data'],st:'warn',pill:'UI only'},
        {c:['Loading state','All modules','Content skeleton','Nothing'],st:'ok',pill:'Works'},
        {c:['Empty state','All modules','Message and suggested action','Nothing'],st:'ok',pill:'Works'},
        {c:['Error state','All modules','Message, internal code and retry','Real retry'],st:'ok',pill:'Works'},
        {c:['Offline','Warehouse, e-commerce, GPS and maps','Sync-queue notice','Real queue'],st:'ok',pill:'Works'},
        {c:['Permission denied','280 screens','Explains the reason without leaking data','Nothing'],st:'ok',pill:'Works'},
        {c:['Store integrations','Amazon, eBay, Etsy, Walmart','Shown as not implemented','Integration'],st:'neutral',pill:'Correct'}]},
      note:'Fixed during this review: the header search field had a click area smaller than its visual frame. The whole frame now focuses the field, across the 28 modules that use it.'
    },
    flows: {
      title:'Critical flows', sub:'All ten flows were walked end to end over the design. Each has every screen and every state.',
      list:{t:'Walkthrough of the ten flows',exp:true,cols:['Flow','Screens involved','States covered','Checkpoint','Result'],rows:[
        {c:['Registration and sign-in','Site, client app, portal','Loading, error, success','Email verification','Complete'],st:'ok',pill:'Walked'},
        {c:['Shipment creation','Client, portal, operations','Validation, error, success','Address and restrictions','Complete'],st:'ok',pill:'Walked'},
        {c:['Quote and payment','Client, portal, finance','Loading, error, success','Payment confirmation','Complete'],st:'ok',pill:'Walked'},
        {c:['Driver assignment','Operations and dispatch','Empty, error, success','Shift and vehicle in force','Complete'],st:'ok',pill:'Walked'},
        {c:['Route start','Driver and operations','Permission, error, success','Tracking authorization','Complete'],st:'ok',pill:'Walked'},
        {c:['GPS tracking','Maps, privacy and architecture','Weak GPS, no signal, offline','Only with active route and shift','Complete'],st:'ok',pill:'Walked'},
        {c:['Pickup and delivery','Driver, operations, client','Error, success, incident','Human confirmation','Complete'],st:'ok',pill:'Walked'},
        {c:['Proof of delivery','Driver and support','Error, success','Evidence required','Complete'],st:'ok',pill:'Walked'},
        {c:['Billing','Finance, warehouse and fulfillment','Loading, error, success','Adjustment approval','Complete'],st:'ok',pill:'Walked'},
        {c:['Claims, returns and incidents','Support, quality, e-commerce','Empty, error, success','Refund approval','Complete'],st:'ok',pill:'Walked'}]},
      panels:[{t:'Business rules verified during the walkthrough',items:[{k:'A geofence does not close a delivery',v:'Verified in maps and architecture'},{k:'Inventory is not deducted on reservation',v:'Verified in e-commerce'},{k:'Differences block dispatch',v:'Verified in warehouse'},{k:'Refunds and credits need approval',v:'Verified in finance and returns'},{k:'Tracking stops when the route closes',v:'Verified in privacy'},{k:'The client does not see the fleet',v:'Verified in maps and channels'}]}],
      note:'These walkthroughs prove the design covers the whole flow, not that the system executes it. Real end-to-end testing can only happen once the backend exists.'
    },
    roles: {
      title:'Roles and security', sub:'Every administration screen declares which roles may see it; there are no ungated screens.',
      stats:[{k:'Screens with a declared role',v:'280 of 280',d:'Verified in code'},{k:'Roles defined',v:'—— per module',d:'Between 8 and 12'},{k:'Sensitive views',v:'——',d:'With an extra notice'},{k:'Ungated screens',v:'0',d:'None'}],
      list:{t:'Verified controls',exp:true,cols:['Control','Coverage','Behavior','Missing for production'],rows:[
        {c:['Permission per role and screen','280 screens','Shows the reason for the block','Server-side authorization'],st:'ok',pill:'Verified'},
        {c:['Navigation per role','All modules','Only permitted items appear','Nothing'],st:'ok',pill:'Verified'},
        {c:['Organization isolation','Data model','Mandatory key in every query','Implementation'],st:'warn',pill:'Declared'},
        {c:['Client and seller isolation','Portals','Each sees only their own','Implementation'],st:'warn',pill:'Declared'},
        {c:['Direct URL access','Design','The view resolves by permission, not by path','Protected server routes'],st:'warn',pill:'Declared'},
        {c:['Address protection','Privacy','Masking by sector and by role','Implementation'],st:'warn',pill:'Declared'},
        {c:['MFA on sensitive functions','Privacy and security','Coverage and status per role','Identity provider'],st:'warn',pill:'Declared'},
        {c:['Immutable audit','Privacy and architecture','Access and change logging','Immutable storage'],st:'warn',pill:'Declared'},
        {c:['Tracking only when authorized','Privacy and architecture','Blocked with no route or shift','Server-side validation'],st:'warn',pill:'Declared'}]},
      note:'"Declared" means the rule is defined with its behavior and its screen, and development has something concrete to implement. Real security exists when the server enforces it, not when the interface shows it.'
    },
    gps: {
      title:'GPS and maps', sub:'A data-honesty review: what is shown, how old it is and who can see it.',
      list:{t:'Map verifications',exp:true,cols:['Verification','Result','Where it was checked'],rows:[
        {c:['Last update visible','Present on every vehicle','Operations map'],st:'ok',pill:'Passes'},
        {c:['Weak GPS, no signal and offline distinguished','Three distinct states with their notice','Map states'],st:'ok',pill:'Passes'},
        {c:['Stale positions','Marked as old, never as current','Map states'],st:'ok',pill:'Passes'},
        {c:['Gap with no data','Drawn as broken, not as a straight line','Quality filtering'],st:'ok',pill:'Passes'},
        {c:['Geofences','Arrival suggested, human confirmation required','Geographic events'],st:'ok',pill:'Passes'},
        {c:['ETA','With computation time and confidence level','ETA service'],st:'ok',pill:'Passes'},
        {c:['Operational alerts','Nine types defined with a recipient','Maps and architecture'],st:'ok',pill:'Passes'},
        {c:['The client does not see the fleet','Per-shipment channel with reduced precision','Event channels'],st:'ok',pill:'Passes'},
        {c:['Reported accuracy','Visible next to the position','Operations map'],st:'ok',pill:'Passes'},
        {c:['Battery consumption','Configurable policy with a notice','Capture settings'],st:'ok',pill:'Passes'},
        {c:['Offline synchronization','Batch upload with capture times','Batch upload'],st:'ok',pill:'Passes'},
        {c:['Origin of the positions','No backend connected','All maps'],st:'warn',pill:'Demo Data'}]},
      note:'Fixed during this review: the three map modules now carry a "Demo Data · no live GPS" badge instead of "reference figures", so no screenshot can be mistaken for real tracking.'
    },
    data: {
      title:'Data and APIs', sub:'Contracts and models are defined; none is implemented.',
      list:{t:'Delivered definitions',exp:true,cols:['Definition','Where it lives','Level of detail','Status'],rows:[
        {c:['Position ingestion contract','GPS architecture','Payload, responses and error codes','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Batch upload contract','GPS architecture','Idempotency and per-position result','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Position model','GPS architecture','20 fields with constraints','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Route and stop model','GPS architecture','Fields, states and versioning','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Domain relationships','GPS architecture','Organization, user, driver, vehicle, route and shipment','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Idempotency','GPS architecture','Eight operations with their key','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Error handling and retries','GPS architecture','Strategy per failure and degraded mode','Defined'],st:'warn',pill:'Not implemented'},
        {c:['Logging rules','GPS architecture','No secrets, no unnecessary coordinates','Defined'],st:'ok',pill:'Clear rule'},
        {c:['Indexes and volume','—','Not defined in the design','Open'],st:'bad',pill:'Missing'}]},
      note:'Finding D-01: the design does not define indexes or a partitioning strategy beyond the organization key. That is data-engineering work and must be resolved before the first load test, not before handoff.'
    },
    a11y: {
      title:'Design and accessibility', sub:'Visual consistency and accessibility criteria verified against the built design.',
      list:{t:'Verifications',exp:true,cols:['Criterion','Result','Detail'],rows:[
        {c:['Typography','Consistent','Montserrat for headings, Inter for text, Noto Sans SC for Chinese'],st:'ok',pill:'Passes'},
        {c:['Color','Consistent','Navy, electric blue and gold as accent only'],st:'ok',pill:'Passes'},
        {c:['Button styles','Two primary styles','Solid primary and outlined secondary'],st:'ok',pill:'Passes'},
        {c:['Spacing and radii','Consistent','A shared scale across the 36 modules'],st:'ok',pill:'Passes'},
        {c:['Text contrast','Meets AA','Verified in tables, badges and panels'],st:'ok',pill:'Passes'},
        {c:['Target size','Meets AA','Minimum 24 px; primary actions above 44 px'],st:'ok',pill:'Fixed'},
        {c:['Search field','Fixed','The whole frame focuses the field'],st:'ok',pill:'Fixed'},
        {c:['Keyboard navigation','Passes','Natural order and visible focus'],st:'ok',pill:'Passes'},
        {c:['Form labels','Passes','A programmatic label on every field'],st:'ok',pill:'Passes'},
        {c:['Responsive','Passes','Desktop, tablet and mobile across 36 modules'],st:'ok',pill:'Passes'},
        {c:['Panels over the map','Passes','Panels do not cover the map area'],st:'ok',pill:'Passes'},
        {c:['Motion','Passes','No animation that cannot be stopped'],st:'ok',pill:'Passes'}]},
      note:'Fixed during this review: two interaction areas below the minimum were enlarged, and the status header was unified in tables whose language already named that column.'
    },
    langs: {
      title:'Languages', sub:'Automatic key comparison across the three languages, pack by pack.',
      stats:[{k:'Translation packs',v:'38',d:'One per module'},{k:'Languages',v:'3',d:'en · es · zh-CN'},{k:'Untranslated keys',v:'0',d:'Verified'},{k:'Differences fixed',v:'3',d:'Leftover keys'}],
      list:{t:'Result per language',exp:true,cols:['Verification','English','Spanish','Simplified Chinese','Result'],rows:[
        {c:['Packs present','38','38','38','Complete'],st:'ok',pill:'Passes'},
        {c:['Keys compared','Identical','Identical','Identical','Full parity'],st:'ok',pill:'Passes'},
        {c:['Visible untranslated keys','0','0','0','None'],st:'ok',pill:'Passes'},
        {c:['Mixed languages on one screen','No','No','No','None'],st:'ok',pill:'Passes'},
        {c:['Truncated text','No','No','No','Checked in tables and cards'],st:'ok',pill:'Passes'},
        {c:['Appropriate typeface','Inter','Inter','Noto Sans SC','Correct'],st:'ok',pill:'Passes'},
        {c:['Preference stored','Yes','Yes','Yes','In the browser'],st:'ok',pill:'Passes'},
        {c:['Technical terms','Consistent','Consistent','Consistent','Implicit glossary'],st:'ok',pill:'Passes'}]},
      note:'Fixed during this review: three empty keys that existed only in the Spanish pack and were not used on any screen. The automatic comparison reports full parity again.'
    },
    gate: {
      title:'Classification and handoff decision', sub:'Every element classified against the agreed criteria, and the decision that follows.',
      list:{t:'Functional classification',exp:true,cols:['Category','What it includes','Count','Comment'],rows:[
        {c:['Implemented','Works with a real backend','0 screens','There is no backend in this project'],st:'neutral',pill:'Implemented'},
        {c:['Partial','Exists with interface logic, integration missing','—— screens','Forms, filters, exports and scanning'],st:'warn',pill:'Partial'},
        {c:['UI only','Visual and navigable, executes no function','—— screens','Most listings and panels'],st:'warn',pill:'UI only'},
        {c:['Blocked','Depends on a provider or a decision','—— screens','Marketplaces, carrier labels, MFA, Fleet Engine'],st:'bad',pill:'Blocked'},
        {c:['Future','Outside the current release','—— screens','Venezuela, seller settlements, Fleet Engine'],st:'neutral',pill:'Future'}]},
      panels:[{t:'Defect register',items:[{k:'P0 open',v:'0'},{k:'P1 open',v:'0'},{k:'P2 · D-01 indexes and volume',v:'Documented, for data engineering'},{k:'P2 · A-02 global search',v:'Documented, does not cross modules'},{k:'P2 · performance not measurable',v:'Needs data and a backend'},{k:'P2 · real end-to-end tests',v:'Need a backend'},{k:'P3 · A-01 breadcrumbs',v:'Navigation decision to document'},{k:'P3 · term glossary',v:'Formalize the trilingual glossary'},{k:'P3 · contribution guide',v:'How to add a new module'}]},
        {t:'Handoff order',items:[{k:'1 · Automated audit',v:'Done: inventory, roles, states, language parity'},{k:'2 · Functional audit',v:'Done: flows, functions and states'},{k:'3 · Roles and security',v:'Done against the design'},{k:'4 · End-to-end testing',v:'Pending: needs a backend'},{k:'5 · P0 and P1 fixes',v:'No defects to fix'},{k:'6 · Regression',v:'Done after the five fixes'},{k:'7 · Freeze the version',v:'Ready to freeze'},{k:'8 · Hand off',v:'Approved with conditions'}]}],
      note:'Decision: the version can be frozen and handed off. The condition that must travel with it is explicit: what is delivered is the complete definition of the product in three languages, with business rules and contracts declared, and zero screens wired to a backend. Whoever receives it must implement the logic and audit again before production.'
    }
  };
})();
