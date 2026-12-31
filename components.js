// Website components shown on the UI components page. Edit the code here and the demo updates.
// g: group, fig: Figma node, html: the code people copy, demo: optional richer preview, wide: drawn at desktop width.
const G=['Buttons and links','Navigation, footer and banner','Controls and forms','Icons and illustrations','Partners','People and metrics','Case study cards','Solution cards','Article cards','Backgrounds and patterns'];
const ARTICLE=(color,light)=>`<article class="br-article${light?' br-article-light':''}">
  <header style="background-image:url(assets/patterns/contour-${color}.svg)">
    <img src="assets/logos/broad-reach-logo-${light?'teal':'white'}.svg" alt="Broad Reach">
    <h3>Duty, Tariffs, and Taxes: What Canadian E-Commerce Brands Need to Know Before Shipping South</h3>
  </header>
  <div>
    <span class="br-overline">Customs &amp; duties</span>
    <p>Exporting to the U.S. is a customs process, not a longer domestic move.</p>
    <time datetime="2026-12-23">Dec 23, 2026</time>
    <a class="br-link" href="#"><span>Read article</span><i class="br-arrow"></i></a>
  </div>
</article>`;
const NAV=(dark,page)=>`<header class="br-nav${dark?' br-nav-dark':''}">
  <div class="br-nav-top"><a href="/news">News &amp; Insights</a><a href="/contact">Contact us</a><a href="/help">Help</a></div>
  <div class="br-nav-main">
    <a href="/"><img src="assets/logos/broad-reach-logo-${dark?'white':'teal'}.svg" alt="Broad Reach, an Asendia company"></a>
    <nav class="br-nav-links" aria-label="Main">
${[['Home','/'],['About','/about'],['Solutions','#',1],['Who we serve','#',1],['Locations','#',1],['Track package','/tracking']].map(([n,h,d])=>`      <a${d?' class="br-nav-drop"':''} href="${h}"${n===page?' aria-current="page"':''}>${n}</a>`).join('\n')}
    </nav>
    <a class="br-btn br-btn-primary" href="/quote">Get a quote</a>
    <button class="br-nav-menu" aria-label="Open menu"></button>
  </div>
</header>`;
const FOOT=`<footer class="br-footer">
  <img src="assets/logos/broad-reach-logo-teal.svg" alt="Broad Reach, an Asendia company">
  <div class="br-footer-cols">
    <div><b>Company</b><a href="/about">About us</a><a href="/news">News &amp; Insights</a><a href="#">LinkedIn</a></div>
    <div><b>Solutions</b><a href="#">Canada Domestic</a><a href="#">USA Domestic</a><a href="#">Cross-border Northbound</a><a href="#">Cross-border Southbound</a><a href="#">ROW / International</a></div>
    <div><b>Who we serve</b><a href="#">Operations</a><a href="#">Technology</a><a href="#">Pricing and Finance</a><a href="#">Customer Support</a></div>
    <div><b>Locations</b><a href="#">Canada</a><a href="#">USA</a></div>
    <div><b>Help</b><a href="/help">Help center</a><a href="/tracking">Track Package</a><a href="/quote">Get a quote</a><a href="/contact">Contact us</a></div>
  </div>
  <div class="br-footer-legal"><span>© 2026 Broad Reach, An Asendia Company.</span><a href="#">Terms</a><a href="#">Privacy</a></div>
</footer>`;
const STATS=`<div class="br-stats">
  <div><b><img src="assets/illustrations/v2/peak-season-planning.svg" alt="">100+ years</b>combined industry experience</div>
  <div><b><img src="assets/illustrations/v2/global-locations.svg" alt="">25+ Markets</b>with focus on Canada &amp; USA</div>
  <div><b><img src="assets/illustrations/v2/quality-assurance.svg" alt="">97%</b>over 8 years</div>
</div>`;
const PEOPLE=[['Network & Transport','Keeps your parcels moving by managing carrier networks and transport routes across borders.'],['Technology & IT','Leads the technology and IT that power our platform, tracking and integrations.'],['Product & Pricing','Shapes our shipping products and pricing so you get clear, competitive rates.'],['Customer Service & Recovery','Supports every shipment with responsive service and fast resolution when issues arise.']];
const PERSON=([r,t])=>`<article class="br-person">
  <div class="br-person-photo"></div>
  <div>
    <span>${r.replace('&','&amp;')}</span>
    <h3>Full name</h3>
    <p>${t}</p>
    <a class="br-link br-link-small" href="#"><span>View page</span><i class="br-arrow"></i></a>
  </div>
</article>`;
const TILES=(dir,l,c='')=>`<div class="br-icons${c}">
${l.map(([f,n])=>`  <figure><img src="assets/${dir}/${f}.svg" alt=""><figcaption>${n}</figcaption></figure>`).join('\n')}
</div>`;
const SOL=(name,text,icon)=>`  <a class="br-solution" href="#">
    <h3>${name}</h3>
    <svg viewBox="0 0 56 56" aria-hidden="true">${icon}</svg>
    <p>${text}</p>
    <span class="br-link br-link-small"><span>Learn more</span><i class="br-arrow"></i></span>
  </a>`;
const RING='<circle cx="28" cy="28" r="22"/>';
const COMPONENTS=[
{g:0,name:'Buttons',fig:'93-660',note:'48 px tall pills. Primary for the main action, outline beside it on light backgrounds.',cls:'btns',html:`<a class="br-btn br-btn-primary" href="/quote">Get a quote</a>
<a class="br-btn br-btn-outline" href="/contact">Contact us</a>`},
{g:0,name:'Ghost button',fig:'3-11',note:'For the second action on teal or photos.',cls:'btns',bg:'#005D69',html:`<a class="br-btn br-btn-primary" href="/quote">Get a quote</a>
<a class="br-btn br-btn-ghost" href="/contact">Contact us</a>`},
{g:0,name:'Button with arrow',fig:'1136-13025',note:'Hover over it: the arrow slides right.',cls:'btns',html:`<a class="br-btn br-btn-primary br-btn-arrow" href="/contact">Talk to a rep</a>`},
{g:0,name:'Text links with arrow',fig:'1136-13053',note:'Small for cards, regular for sections, large for a stand-alone link.',cls:'btns gap',html:`<a class="br-link br-link-small" href="#"><span>Learn more</span><i class="br-arrow"></i></a>
<a class="br-link" href="#"><span>See how we support your lanes</span><i class="br-arrow"></i></a>
<a class="br-link br-link-large" href="#"><span>Start shipping into Canada</span><i class="br-arrow"></i></a>`},
{g:0,name:'Title link on teal',fig:'1136-13043',note:'Light 22 px title with a yellow arrow.',cls:'btns',bg:'#005D69',html:`<a class="br-link br-link-title" href="#">Operations</a>`},
{g:0,name:'Location buttons',fig:'164-1021',note:'Flag, name and arrow.',cls:'btns',bg:'#F9FAFB',html:`<a class="br-place" href="#"><img src="assets/flags/flag-canada.svg" alt="">Canada<i class="br-arrow"></i></a>
<a class="br-place" href="#"><img src="assets/flags/flag-usa.svg" alt="">USA<i class="br-arrow"></i></a>
<a class="br-place" href="#"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>International<i class="br-arrow"></i></a>`},
{g:1,name:'Navigation, home page',fig:'764-6804',note:'Teal, only on Home. The current page is bold.',cls:'flush',wide:1,html:NAV(1,'Home')},
{g:1,name:'Navigation, inner pages',fig:'764-6805',note:'White. Shown for About, Solutions, Who we serve and Locations. Becomes a menu button at 900 px and below.',cls:'flush',wide:1,html:NAV(0,'About'),demo:['About','Solutions','Who we serve','Locations'].map(p=>NAV(0,p)).join('')},
{g:1,name:'Announcement banner',fig:'1273-23600',note:'Thin strip above the navigation. Visitors can close it.',cls:'flush',wide:1,html:`<div class="br-banner" role="region" aria-label="Announcement">
  <p>Welcome to the new brdrch.com. Same Broad Reach, a fresh new look.</p>
  <button aria-label="Close" onclick="this.parentElement.remove()"></button>
</div>`},
{g:1,name:'Call-to-action band',fig:'733-5184',note:'Closes every marketing page, just above the footer. Teal over a truck photo. The photo here is a low-res preview, so take the original from Figma.',cls:'flush',html:`<section class="br-cta" style="background-image:url(assets/components/cta-photo.jpg)">
  <span class="br-overline">Stay ahead of the market</span>
  <h2>Make the switch to Broad Reach</h2>
  <div>
    <a class="br-btn br-btn-primary" href="/quote">Get a quote</a>
    <a class="br-btn br-btn-ghost" href="/contact">Contact us</a>
  </div>
</section>`},
{g:1,name:'Footer, desktop',fig:'420-1013',note:'The Asendia line must stay.',cls:'flush',wide:1,html:FOOT},
{g:1,name:'Footer, mobile',fig:'919-5681',note:'Same code. Switches to two columns at 900 px and below.',cls:'mob',bg:'#EEF4F5',html:FOOT},
{g:2,name:'Transit time',fig:'912-5148',note:'Shows the typical delivery time on service pages.',cls:'btns',html:`<span class="br-transit">Typically 1–5 business days</span>`},
{g:2,name:'Carousel arrows',fig:'1195-14879',note:'Yellow when there is more to see, outlined at the first or last card.',cls:'btns gap',html:`<div class="br-carousel">
  <button aria-label="Previous" disabled></button>
  <button aria-label="Next"></button>
</div>`,demo:[[1,0],[0,0],[0,1]].map(([a,b])=>`<div class="br-carousel"><button aria-label="Previous"${a?' disabled':''}></button><button aria-label="Next"${b?' disabled':''}></button></div>`).join('')},
{g:2,name:'Form fields',fig:'1296-25748',note:'For the quote and contact forms.',cls:'cols',html:`<label class="br-field">Company name *<input type="text" required></label>
<label class="br-field">Monthly shipment volume *
  <select required><option value="">Select</option></select>
</label>`},
{g:2,name:'Tracking search',fig:'1296-25759',note:'White field with a yellow button, on teal.',bg:'#005D69',html:`<form class="br-track">
  <input type="text" aria-label="Tracking number" placeholder="Enter tracking number">
  <button class="br-btn br-btn-primary">Track now</button>
</form>`},
{g:2,k:'faq help',name:'Question search',fig:'1296-25765',note:'Top of the help page. Has a soft shadow.',bg:'#EEF4F5',html:`<input class="br-search" type="search" aria-label="Search questions" placeholder="Search questions">`},
{g:2,k:'faq accordion',name:'Question and answer',fig:'1296-25787',note:'Teal outline when open. Works without any script.',bg:'#F9FAFB',html:`<details class="br-faq" open>
  <summary>How can I track my package, current location, or estimated delivery date?</summary>
  <p>To track your package, click <a href="/tracking">here</a>.</p>
</details>
<details class="br-faq">
  <summary>How do I get started?</summary>
  <p>Request a quote and set up your account with our team.</p>
</details>`},
{g:2,name:'Back to top',fig:'1296-25775',note:'Standard on desktop, round on phones. Has a soft shadow.',cls:'btns gap',html:`<a class="br-top" href="#top">Back to top</a>
<a class="br-top br-top-compact" href="#top" aria-label="Back to top"></a>`},
{g:7,name:'Solution cards',fig:'1296-25577',note:'Light to dark, left to right. Hover over a card: its icon and arrow move. On phones the row scrolls sideways.',cls:'pad1',wide:1,html:`<div class="br-solutions">
${[SOL('Canada Domestic','Fast, reliable parcel delivery to every Canadian address.','<g class="br-pin"><path d="M28 50S12 35 12 22a16 16 0 0132 0c0 13-16 28-16 28z"/><circle cx="28" cy="22" r="6"/></g>'),
SOL('USA Domestic','Dependable delivery across the United States, coast to coast.','<g class="br-truck"><path d="M34 40V14H6v26h28zm0 0h16V30l-6-8H34z"/><circle cx="16" cy="44" r="4"/><circle cx="42" cy="44" r="4"/></g>'),
SOL('Cross-border Northbound','Smooth delivery from the United States into Canada.',RING+'<path class="br-up" d="M28 40V16M38 26L28 16 18 26"/>'),
SOL('Cross-border Southbound','Clear customs and fast delivery from Canada into the United States.',RING+'<path class="br-down" d="M28 16v24M38 30L28 40 18 30"/>'),
SOL('ROW / International','Reach customers worldwide through our international network.','<g class="br-globe">'+RING+'<ellipse cx="28" cy="28" rx="10" ry="22"/><path d="M6 28h44"/></g>')].join('\n')}
</div>`},
{g:6,name:'Case card',fig:'3-19',note:'Photo, topic, title and one sentence.',cls:'cols three',html:`<article class="br-case">
  <img src="assets/components/photo-conveyor.jpg" alt="Parcel on a conveyor belt">
  <div>
    <span>Customs &amp; tariff strategy</span>
    <h3>Tariff changes no longer slow down your parcels.</h3>
    <p>Our team audits your products so shipments clear faster.</p>
  </div>
</article>
<article class="br-case">
  <img src="assets/components/photo-truck-loading.jpg" alt="Worker loading parcels into a truck">
  <div>
    <span>Shipping efficiency &amp; optimization</span>
    <h3>Deliver faster across every border.</h3>
    <p>Efficiency and strategy back our competitive delivery promises.</p>
  </div>
</article>
<article class="br-case">
  <img src="assets/components/photo-customs-check.jpg" alt="Worker checking a customs form at the border">
  <div>
    <span>Compliance &amp; regulation support</span>
    <h3>Enter new markets with confidence.</h3>
    <p>One-on-one help to ship regulated goods into Canada.</p>
  </div>
</article>`},
{g:8,name:'Article card',fig:'1235-17398',note:'Six cover colors, one per category. On yellow and light teal, add br-article-light and the teal logo.',cls:'cols three',bg:'#F9FAFB',html:ARTICLE('primary-teal'),demo:['primary-teal','deep-teal','mid-teal','ink','brand-yellow','light-teal'].map((c,i)=>ARTICLE(c,i>3)).join('')},
{g:6,k:'values icon',name:'Text card',fig:'434-764',note:'Pale teal, 20 px corners, no border or shadow. Round icon on top.',html:`<article class="br-card">
  <img src="assets/icon-tiles/reliability-tile.svg" alt="">
  <h3>Reliability</h3>
  <p>We deliver what we promise, on every lane, every day.</p>
</article>`},
{g:5,k:'stats numbers',name:'Metrics row',fig:'981-9828',note:'Three numbers side by side, stacked on phones.',cls:'flush',wide:1,html:STATS},
{g:5,name:'Metric on dark',fig:'164-1448',note:'One number in a deep teal card.',html:`<div class="br-stat-dark"><img src="assets/illustrations/v2/quality-assurance-on-dark.svg" alt=""><b>97%</b>client retention rate</div>`},
{g:5,k:'stats numbers mobile tablet',name:'Metrics row, mobile',fig:'164-1186',note:'Same code. Stacks at 900 px and below.',cls:'mob',bg:'#EEF4F5',html:STATS},
{g:5,k:'stats numbers',name:'Single metric',fig:'3-33',note:'Icon on top, number, then a short label.',html:`<div class="br-stat"><img src="assets/illustrations/v2/peak-season-planning.svg" alt=""><b>~20 years</b>industry experience</div>`},
{g:5,k:'team people staff leader',name:'Leadership cards',fig:'981-9848',note:'Add a 294 × 300 black and white portrait. Names and photos are left blank here.',cls:'cols four',html:PERSON(PEOPLE[0]),demo:PEOPLE.map(PERSON).join('')},
{g:3,name:'Metric illustrations',fig:'1309-23964',note:'Beside the numbers on Home and About us. 56 px on desktop, 40 on tablet, 44 on phones.',link:['Download','#illustrations'],html:TILES('illustrations/v2',[['peak-season-planning','Years of experience'],['global-locations','Markets'],['quality-assurance','Retention']],' br-icons-large')},
{g:3,name:'Round icons',fig:'1358-24033',note:'For cards on light backgrounds. 64 px in cards, 48 px in tracking results.',bg:'#F9FAFB',link:['Download','#icon-tiles'],html:TILES('icon-tiles',[['canada-locations-tile','Canada locations'],['linehaul-trucking-tile','Delivery options'],['delivery-tracking-tile','Tracking'],['proof-of-delivery-tile','Proof of delivery'],['dedicated-support-tile','Dedicated support'],['parcel-tile','Parcel']])},
{g:4,name:'Partner logos',fig:'981-9897',note:'The 12 homepage partners. 152 × 52 chips, logos always in full color with no hover effect.',bg:'#F9FAFB',html:`<ul class="br-partners">
${[['colissimo','Colissimo'],['swiss-post','Swiss Post'],['broad-reach','Broad Reach'],['esw','ESW'],['la-poste','La Poste'],['chronopost','Chronopost'],['linex','Linex'],['dpd','DPD'],['anchanto','Anchanto'],['ninja-van','Ninja Van'],['asendia','Asendia'],['geopost','Geopost']].map(([f,n])=>`  <li><img src="assets/components/partner-${f}.png" alt="${n}"></li>`).join('\n')}
</ul>`},
{g:9,k:'globe map home',name:'Hero background',fig:'186-2452',note:'Globe with location pins, behind the homepage headline.',cls:'flush',html:`<section class="br-hero" style="background-image:url(assets/components/hero-background.jpg)">
  <span class="br-overline">Enterprise logistics</span>
  <h1>We provide fast &amp; reliable delivery solutions for enterprise brands.</h1>
  <p>Keep your brand ahead of market changes with our innovative strategies, expert advice, and competitive pricing.</p>
  <a class="br-btn br-btn-primary" href="/quote">Get a quote</a>
</section>`,demo:`<img class="shot" src="assets/components/hero-background.jpg" alt="Globe with location pins on teal">`},
{g:9,k:'contour lines',name:'Contour patterns',fig:'335-2393',note:'Seven colors. Crop to fit, never enlarge.',cls:'cols three',link:['Download','#patterns'],html:`<div style="background:url(assets/patterns/contour-primary-teal.svg) center/1440px auto"></div>`,demo:[['primary-teal','Primary teal'],['faded-teal','Faded teal'],['deep-teal','Deep teal'],['mid-teal','Mid teal'],['ink','Ink'],['brand-yellow','Brand yellow'],['light-teal','Light teal']].map(([f,n])=>`<figure class="pat"><img src="assets/patterns/contour-${f}.svg" alt=""><figcaption>${n}</figcaption></figure>`).join('')},
{g:9,name:'World map',fig:'635-5414',note:'Dotted map for teal backgrounds.',bg:'#005D69',link:['Download','#maps'],html:`<img src="assets/maps/world-map.svg" alt="World map">`}];
COMPONENTS.sort((a,b)=>a.g-b.g);
