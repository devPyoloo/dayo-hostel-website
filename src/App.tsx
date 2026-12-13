import { useState } from "react";

type IconName =
  | "arrow"
  | "bed"
  | "calendar"
  | "camera"
  | "check"
  | "chevron"
  | "coffee"
  | "compass"
  | "guests"
  | "lock"
  | "menu"
  | "mountain"
  | "pin"
  | "shield"
  | "spark"
  | "utensils"
  | "wifi"
  | "x";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bed: <><path d="M2 19v-8h20v8" /><path d="M4 11V6h6a4 4 0 0 1 4 4v1" /><path d="M2 16h20M5 19v2m14-2v2" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    camera: <><path d="M14.5 4 16 7h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4l1.5-3z" /><circle cx="12" cy="13" r="3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    coffee: <><path d="M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z" /><path d="M17 10h1a3 3 0 0 1 0 6h-2M6 2v3m4-3v3m4-3v3" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
    guests: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    lock: <><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    mountain: <><path d="m3 20 7-12 4 6 2-3 5 9z" /><path d="m8.5 10.5 1.5 1.5 1.5-1.5" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></>,
    spark: <><path d="m12 3-1.3 4.2a5 5 0 0 1-3.4 3.4L3 12l4.3 1.4a5 5 0 0 1 3.4 3.4L12 21l1.3-4.2a5 5 0 0 1 3.4-3.4L21 12l-4.3-1.4a5 5 0 0 1-3.4-3.4z" /></>,
    utensils: <><path d="M7 2v8M4 2v5a3 3 0 0 0 6 0V2M7 10v12M17 2v20M17 2c-3 3-3 8 0 10" /></>,
    wifi: <><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="20" r=".5" fill="currentColor" /></>,
    x: <><path d="M18 6 6 18M6 6l12 12" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const pillars = [
  { icon: "mountain" as IconName, name: "DAYO TANAW", label: "See Tagaytay differently", text: "A dedicated viewing deck for slow mornings, Taal Lake photography, and barako coffee above the mist.", note: "Subject to final site assessment" },
  { icon: "utensils" as IconName, name: "DAYO KUSINA", label: "Taste home", text: "An easygoing dining room serving generous, familiar Filipino comfort food to guests and walk-ins." },
  { icon: "compass" as IconName, name: "DAYO DISCOVERY", label: "Roam like a local", text: "Self-guided itineraries, honest local tips, and optional partner referrals—never packaged tours." },
  { icon: "guests" as IconName, name: "DAYO HUB", label: "Meet your people", text: "A communal lounge made for board games, books, spontaneous plans, and new travel stories." },
  { icon: "coffee" as IconName, name: "DAYO BAON", label: "Leave ready", text: "Pre-ordered breakfast-to-go packs for guests chasing first light and early adventures." },
];

const rooms = [
  { type: "Mixed Dormitory", meta: "2 rooms · 6 beds each", capacity: "12 guests total", price: "₱850", unit: "/ person / night", code: "01" },
  { type: "Female Dormitory", meta: "1 room · 6 beds", capacity: "6 guests total", price: "₱900", unit: "/ person / night", code: "02" },
  { type: "Private Twin / Double", meta: "4 rooms · 2 guests each", capacity: "8 guests total", price: "₱2,400", unit: "/ room / night", code: "03" },
];

const menuData: Record<string, { name: string; description: string; price: string }[]> = {
  "Tagaytay Favorites": [
    { name: "Bulalo", description: "Slow-simmered beef shank, marrow, corn & greens", price: "₱280 / bowl" },
    { name: "Bulalo Sharing Pot", description: "Our house favorite, made for 3–4", price: "₱680" },
  ],
  "Hearty Soups": [
    { name: "Nilagang Baka", description: "Tender beef, potato, pechay & saba", price: "₱230" },
    { name: "Sinigang na Bangus", description: "Milkfish in a bright tamarind broth", price: "₱220" },
    { name: "Sinigang na Baboy", description: "Pork and local vegetables in sour broth", price: "₱220" },
  ],
  "Filipino Classics": [
    { name: "Chicken Adobo", description: "Soy-vinegar braise, garlic rice", price: "₱190" },
    { name: "Pork Adobo", description: "Classic slow-cooked pork, steamed rice", price: "₱200" },
    { name: "Crispy Tawilis", description: "Taal Lake specialty, spiced vinegar", price: "₱210" },
    { name: "Cavite Longganisa Meal", description: "Local longganisa, egg, garlic rice", price: "₱190" },
  ],
  "Fish, Silog & Veggies": [
    { name: "Grilled Bangus", description: "Charred milkfish, tomato-onion relish", price: "₱210" },
    { name: "Bangus Sisig", description: "Sizzling milkfish, calamansi & chili", price: "₱220" },
    { name: "Silog Selection", description: "Tapsilog · Longsilog · Tocilog", price: "₱180–₱210" },
    { name: "Pinakbet with Rice", description: "Local vegetables, bagoong, steamed rice", price: "₱170" },
  ],
  "Merienda & Drinks": [
    { name: "Pancit Bihon", description: "Classic rice noodles, solo or sharing", price: "₱80–₱150" },
    { name: "Turon", description: "Crisp caramelized banana rolls, sharing plate", price: "₱180" },
    { name: "Bilo-bilo", description: "Ginataang halo-halo, warm or chilled", price: "₱75" },
    { name: "Leche Flan / Buko Pandan", description: "Classic Filipino sweets", price: "₱90–₱110" },
    { name: "Kapeng Barako", description: "Bold Batangas-grown coffee", price: "₱100" },
    { name: "Cold Drinks", description: "Iced coffee, juice, or iced tea", price: "₱100" },
  ],
};

const journey = [
  ["1:30 PM", "Arrival", "A warm front desk welcome and booking verification."],
  ["2:00 PM", "Check-in", "House rules, Wi-Fi and locker orientation, then room settlement."],
  ["3:00 PM", "Settle in", "Unwind at DAYO HUB or take in the view at DAYO TANAW."],
  ["4:00 PM", "Explore", "Plan self-guided routes with DAYO DISCOVERY or local referrals."],
  ["6:30 PM", "Dinner", "Gather over Filipino comfort food at DAYO KUSINA."],
  ["8:00 PM", "Connect", "Board games and easy conversation at the HUB."],
  ["7:00 AM", "Early start", "Pick up a pre-ordered DAYO BAON breakfast pack."],
  ["10:00 AM", "Wrap up", "Luggage assistance and account settlement."],
  ["11:00 AM", "Check-out", "Final inspection, quick feedback, and a warm farewell."],
];

const operations = [
  {
    title: "Team & leadership",
    kicker: "People",
    content: (
      <div className="org-chart">
        <div className="org-lead"><b>General Manager</b><span>Planning · Budgeting · Compliance · Suppliers</span></div>
        <div className="org-branches">
          <div><b>Accommodation Supervisor</b><span>Front Office Staff</span><span>Housekeeping Staff</span><span>Maintenance & Safety</span></div>
          <div><b>F&B Supervisor</b><span>Head Cook</span><span>Kitchen Assistant</span><span>Service Crew / Cashier</span></div>
        </div>
        <p className="op-note"><b>Management style:</b> A participative, functional structure supported by shift briefings and open staff feedback.</p>
      </div>
    ),
  },
  {
    title: "Standard operating procedures",
    kicker: "SOPs",
    content: (
      <div className="sop-grid">
        <div><b>Front Office</b><p>Pre-arrival confirmation → 2:00 PM check-in → in-stay support → 11:00 AM check-out & lost-and-found.</p></div>
        <div><b>Housekeeping</b><p>Low-disruption dorm cleaning → high-touch disinfection → linen replacement → waste segregation.</p></div>
        <div><b>Kitchen Daily Cycle</b><p>Stock & hygiene check → portion and service-time monitoring → labeling, sanitizing & waste log.</p></div>
      </div>
    ),
  },
  {
    title: "Food safety & sanitation",
    kicker: "Safety",
    content: (
      <div className="safety-list">
        {["Proper handwashing", "Hair restraints & clean uniforms", "Raw / ready-to-eat separation", "Temperature control", "Date labeling", "Allergen awareness", "Pest control", "Health symptom reporting"].map((x) => <span key={x}><Icon name="check" size={16} />{x}</span>)}
      </div>
    ),
  },
  {
    title: "Service recovery & impact",
    kicker: "Care",
    content: (
      <div className="impact-copy">
        <div><b>Complaint handling</b><p>Listen → Acknowledge → Clarify → Resolve within authority or escalate → Follow up & log.</p></div>
        <div><b>Community impact</b><p>DAYO supports Tagaytay suppliers, encourages responsible tourism, and helps direct guest foot traffic to local attractions.</p></div>
      </div>
    ),
  },
];

function SectionTitle({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Tagaytay Favorites");
  const [activeOperation, setActiveOperation] = useState(0);
  const [bookingSent, setBookingSent] = useState(false);
  const [cateringOpen, setCateringOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <main>
      <nav className="nav">
        <a href="#top" className="brand" aria-label="DAYO Hostel home">
          <span className="brand-mark"><Icon name="mountain" size={23} /></span>
          <span>DAYO<small>HOSTEL</small></span>
        </a>
        <div className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <a href="#stay" onClick={closeMobile}>Stay</a>
          <a href="#dine" onClick={closeMobile}>Dine</a>
          <a href="#experience" onClick={closeMobile}>Experience</a>
          <a href="#operations" onClick={closeMobile}>Operations & Safety</a>
          <a href="#booking" className="nav-cta" onClick={closeMobile}>Book now <Icon name="arrow" size={16} /></a>
        </div>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <Icon name={mobileOpen ? "x" : "menu"} size={24} />
        </button>
      </nav>

      <header className="hero" id="top">
        <img className="hero-image" src="/assets/dayo-taal-hero.png" alt="Sunrise overlooking Taal Lake and Volcano from a Tagaytay terrace" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-kicker">A proposed viewpoint hostel · Tagaytay</div>
          <h1>Stay. Savor.<br /><em>Discover.</em></h1>
          <p>A budget-friendly home along Tagaytay Ridge, where Taal views, Filipino comfort food, and a community of curious travelers meet.</p>
          <a href="#experience" className="text-link">Explore the DAYO experience <Icon name="arrow" size={17} /></a>
        </div>
        <div className="hero-side-note"><span>14.1153° N</span><span>120.9621° E</span></div>
      </header>

      <section className="booking-wrap" id="booking">
        <form className="booking-bar" onSubmit={(e) => { e.preventDefault(); setBookingSent(true); }}>
          <div className="booking-title"><Icon name="calendar" /><span><small>Plan your stay</small>Find your room</span></div>
          <label><span>Check-in <small>from 2 PM</small></span><input type="date" aria-label="Check-in date" required /></label>
          <label><span>Check-out <small>until 11 AM</small></span><input type="date" aria-label="Check-out date" required /></label>
          <label><span>Guests</span><select defaultValue="2" aria-label="Guest count"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="6">5–6 guests</option></select></label>
          <label><span>Room type</span><select aria-label="Room type"><option>Any room</option><option>Mixed Dorm</option><option>Female Dorm</option><option>Private Room</option></select></label>
          <button type="submit">{bookingSent ? "Inquiry noted" : "Check availability"} <Icon name={bookingSent ? "check" : "arrow"} size={17} /></button>
        </form>
        {bookingSent && <p className="booking-message">Thanks! This academic prototype has recorded your sample inquiry.</p>}
      </section>

      <section className="pillars section" id="experience">
        <SectionTitle eyebrow="Five signature pillars" title="More than a place to sleep." body="Every DAYO experience is designed around a simple idea: travel feels richer when you can see, taste, explore, connect, and leave prepared." />
        <div className="pillar-grid">
          {pillars.map((pillar, i) => (
            <article className="pillar-card" key={pillar.name}>
              <div
                className="pillar-image"
                style={{ backgroundPosition: `${i * 25}% center` }}
                aria-hidden="true"
              />
              <div className="pillar-top"><span>0{i + 1}</span><Icon name={pillar.icon} size={25} /></div>
              <div><small>{pillar.label}</small><h3>{pillar.name}</h3><p>{pillar.text}</p>{pillar.note && <i>{pillar.note}</i>}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="stay section" id="stay">
        <div className="stay-intro">
          <SectionTitle eyebrow="Stay your way" title="Simple rooms. Restful nights. Taal mornings." body="Designed for travelers who value comfort, connection, and a little more room in the budget." />
          <div className="audience">
            {["Solo travelers", "Backpackers", "Students", "Young adults", "Barkadas", "Couples", "Small families"].map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <div className="rooms-grid">
          {rooms.map((room, i) => (
            <article className="room-card" key={room.type}>
              <div className="room-visual">
                <div
                  className="room-image"
                  style={{ backgroundPosition: `${i * 50}% center` }}
                  role="img"
                  aria-label={`${room.type} room interior`}
                />
                <span>{room.code}</span>
                <small>{i === 2 ? "Private comfort" : "Shared comfort"}</small>
              </div>
              <div className="room-copy">
                <small>{room.meta}</small><h3>{room.type}</h3>
                <div className="room-meta"><span><Icon name="guests" size={17} />{room.capacity}</span></div>
                <div className="room-price"><b>{room.price}</b><span>{room.unit}</span></div>
                <a href="#booking">Choose this room <Icon name="arrow" size={16} /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="capacity-strip">
          <div><strong>7</strong><span>rooms</span></div><div className="rule" /><div><strong>26</strong><span>guests maximum</span></div>
          <p>Indicative rates are academic estimates and remain subject to validation.</p>
        </div>

        <div className="amenity-layout">
          <div>
            <div className="eyebrow"><span />Built for easy stays</div>
            <h3>Everything you need,<br />right where you need it.</h3>
          </div>
          <div className="amenity-list">
            {[
              ["spark", "Reception & front desk"],
              ["lock", "Shared bathrooms & secure lockers"],
              ["utensils", "Guest pantry & dining area"],
              ["wifi", "High-speed Wi-Fi & charging points"],
              ["bed", "Luggage storage"],
              ["shield", "24/7 safety infrastructure"],
            ].map(([icon, text]) => <div key={text}><span><Icon name={icon as IconName} /></span>{text}</div>)}
          </div>
        </div>
        <div className="bundle-row">
          <span>Stay a little smarter</span>
          {["Stay & Dine Bundle", "Barkada Room Package", "Weekday Off-Peak Offer"].map((x) => <a href="#booking" key={x}>{x}<Icon name="arrow" size={15} /></a>)}
        </div>
      </section>

      <section className="dine section" id="dine">
        <div className="dine-header">
          <SectionTitle eyebrow="DAYO Kusina" title="Comfort food for cool Tagaytay days." body="A warm, casual table built around natural textures, local flavors, and the dishes Filipinos always come home to." light />
          <div className="service-pills">
            {["À la carte", "Takeaway", "Group set meals", "Confirmed buffets", "Breakfast packs"].map((x) => <span key={x}>{x}</span>)}
          </div>
        </div>
        <div className="menu-shell">
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {Object.keys(menuData).map((category) => (
              <button key={category} className={activeMenu === category ? "active" : ""} onClick={() => setActiveMenu(category)} role="tab" aria-selected={activeMenu === category}>
                {category}<span>{String(menuData[category].length).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <div className="menu-panel">
            <div className="menu-panel-head"><span>Selected menu</span><h3>{activeMenu}</h3><p>Indicative prices · Inclusive of steamed rice where stated</p></div>
            <div className="menu-items">
              {menuData[activeMenu].map((item) => <div className="menu-item" key={item.name}><div><b>{item.name}</b><p>{item.description}</p></div><span>{item.price}</span></div>)}
            </div>
          </div>
        </div>
        <div className={`catering ${cateringOpen ? "open" : ""}`}>
          <button className="catering-toggle" onClick={() => setCateringOpen(!cateringOpen)} aria-expanded={cateringOpen}>
            <span><small>Gather at DAYO</small>Group meals & catering</span>
            <span className="round-icon"><Icon name="chevron" /></span>
          </button>
          {cateringOpen && (
            <div className="catering-content">
              <div className="packages">
                {["DAYO BAON Pack", "Tagaytay Comfort Set", "Hapag Sharing Set", "Afternoon Merienda Set"].map((x, i) => <div key={x}><span>0{i + 1}</span><b>{x}</b></div>)}
              </div>
              <div className="booking-flow">
                <p>Our 5-step booking flow</p>
                {["Inquiry", "Capacity & dietary check", "Quotation", "Deposit & confirmation", "Delivery & feedback"].map((x, i) => <div key={x}><span>{i + 1}</span>{x}</div>)}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="journey section">
        <SectionTitle eyebrow="One night at DAYO" title="From check-in to see-you-soon." body="A thoughtful guest journey for two—easy on arrival, full of local flavor, and smooth right through departure." />
        <div className="journey-list">
          {journey.map(([time, title, text], i) => (
            <article className="journey-item" key={`${time}-${title}`}>
              <div className="journey-marker"><span>{String(i + 1).padStart(2, "0")}</span></div>
              <time>{time}</time><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="operations section" id="operations">
        <div className="operations-intro">
          <SectionTitle eyebrow="Behind the welcome" title="Hospitality, run with intention." body="The systems, people, and safeguards that make every relaxed guest experience possible." light />
          <div className="safety-stamp"><Icon name="shield" size={26} /><span>Guest-first<br />standards</span></div>
        </div>
        <div className="ops-layout">
          <div className="ops-tabs" role="tablist">
            {operations.map((op, i) => (
              <button key={op.title} className={activeOperation === i ? "active" : ""} onClick={() => setActiveOperation(i)} role="tab" aria-selected={activeOperation === i}>
                <span>0{i + 1}</span><div><small>{op.kicker}</small>{op.title}</div><Icon name="arrow" size={17} />
              </button>
            ))}
          </div>
          <div className="ops-panel">{operations[activeOperation].content}</div>
        </div>
      </section>

      <section className="final-cta">
        <div className="eyebrow"><span />Your Tagaytay story starts here</div>
        <h2>Come as a guest.<br /><em>Leave as a dayo.</em></h2>
        <p>Wake to the ridge, eat like a local, and discover more together.</p>
        <a href="#booking">Plan your stay <Icon name="arrow" size={18} /></a>
      </section>

      <footer>
        <div className="footer-main">
          <div className="footer-brand"><div className="brand brand-light"><span className="brand-mark"><Icon name="mountain" size={23} /></span><span>DAYO<small>HOSTEL</small></span></div><p>Stay, savor, and discover<br />the heart of Tagaytay.</p></div>
          <div><small>Find us</small><p>Tagaytay Ridge<br />Tagaytay City, Cavite</p><p className="hours">Check-in · 2:00 PM<br />Check-out · 11:00 AM</p></div>
          <div><small>Explore</small><a href="#stay">Stay</a><a href="#dine">DAYO Kusina</a><a href="#experience">Five pillars</a><a href="#operations">Operations & Safety</a></div>
          <div><small>Connect</small><p>Academic hospitality concept<br />National University – Las Piñas</p></div>
        </div>
        <div className="academic-credit">
          <p><b>Submitted by BS Tourism Management students:</b> Allada · De Jesus · Ibahay · Laddaran · Modina · Soba · Tumale</p>
          <p>Micro Perspective of Tourism and Hospitality · Submitted to Ms. Ana Celine G. Esquierdo</p>
        </div>
        <div className="footer-bottom"><span>© 2025 DAYO Hostel · Academic concept only</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
