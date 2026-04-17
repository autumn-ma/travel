/* ===================================================
   Western Nepal Travel Guide — Application Logic
   =================================================== */

// ─── Destination Data ───────────────────────────────
const DESTINATIONS = [
  {
    id: 'bhairahawa',
    name: 'Gautam Buddha Intl Airport',
    coords: [27.5046, 83.4162],
    theme: 'origin',
    description: 'Gateway to Western Nepal — your journey begins here.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.4-.1.9.3 1.1L11 12l-2 3H6l-1 1 3 2 2 3 1-1v-3l3-2 3.8 7.2c.2.4.7.5 1.1.3l.5-.3c.4-.2.6-.6.5-1.1z"/></svg>`
  },
  {
    id: 'lumbini',
    name: 'Lumbini Sacred Garden',
    coords: [27.48139, 83.27583],
    theme: 'buddhist',
    distance: '35.8 km',
    roadTime: '~36 min',
    bestSeason: 'Oct — Mar',
    stay: '1–2 days',
    difficulty: 'Easy',
    fees: 'NPR 20 (Nepali) — NPR 700 (Foreign)',
    description: 'Birthplace of Lord Buddha and a UNESCO World Heritage Site. The sacred garden holds the Maya Devi Temple, Marker Stone, Ashokan Pillar, and Puskarini pond, encircled by an international monastic zone with dozens of monasteries.',
    highlights: ['Maya Devi Temple', 'Ashokan Pillar', 'World Peace Pagoda', 'Monastery Circuit', 'Puskarini Pond'],
    accommodation: [
      { tier: 'Budget', name: 'Hotel Lumbini City', price: 'NPR 1,500–2,500' },
      { tier: 'Mid-range', name: 'Hotel Peaceland Lumbini', price: 'from USD 20' },
      { tier: 'Luxury', name: 'Lumbini Zambala Hotel', price: 'Premium rates' }
    ],
    transport: 'Bus/microbus or taxi from Bhairahawa (~36 min). Taxi approx. US $30–40. Entry tickets at the gate.',
    samplePlan: 'Day 1 — Sacred Garden: Maya Devi Temple, Ashokan Pillar, Puskarini, afternoon monastery cycling. Day 2 — Early meditation, museum, Peace Pagoda, optional onward to Ramagrama.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-2.8-7.2l-2.8 2.8m-7.8 7.8l-2.8 2.8m0-13.4l2.8 2.8m7.8 7.8l2.8 2.8"/></svg>`
  },
  {
    id: 'tansen',
    name: 'Tansen & Shreenagar Hill',
    coords: [27.86667, 83.55000],
    theme: 'hill',
    distance: '42 km',
    roadTime: '~52 min',
    bestSeason: 'Oct — May',
    stay: '1–2 days',
    difficulty: 'Easy–Moderate',
    fees: 'No formal entry fee found',
    description: 'A charming hill station with old Newar shophouses, temperate climate, metalwork and dhaka-weaving traditions, and sweeping views of the plains and distant Himalaya from Shreenagar Hill.',
    highlights: ['Newar Bazaar', 'Shreenagar Viewpoint', 'Dhaka Handicrafts', 'Temple Cluster', 'Hill Hiking'],
    accommodation: [
      { tier: 'Budget', name: 'Tansen Hill Cottage', price: 'Budget rates' },
      { tier: 'Mid-range', name: 'Hotel Srinagar', price: 'Tourist standard' },
      { tier: 'Upper-mid', name: 'Barbari Village Resort', price: 'Best available' }
    ],
    transport: 'Buses from Butwal every ~40 min, about 1 hr. Taxi approx. US $26–31. Caution: Siddhababa landslide corridor — pad extra time in monsoon.',
    samplePlan: 'Day 1 — Walking tour of the old bazaar, craft shops, temple cluster, Shreenagar sunset. Day 2 — Sunrise hike, relaxed breakfast, continue to Rani Mahal or return.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 2 15H2L8 3z"/></svg>`
  },
  {
    id: 'ranimahal',
    name: 'Rani Mahal',
    coords: [27.92639, 83.52806],
    theme: 'hill',
    distance: '~55 km',
    roadTime: '~1.5–2 hrs',
    bestSeason: 'Oct — Apr',
    stay: '½–1 day',
    difficulty: 'Moderate',
    fees: 'Carry cash — local collection possible',
    description: 'A Rana-era palace perched above the Kali Gandaki river, reached by a classic downhill hike from Tansen or by motor road. The riverside setting and weathered Mughal-style architecture make it one of the most photogenic spots in western Nepal.',
    highlights: ['Palace Architecture', 'Kali Gandaki River', 'Tansen–Rani Mahal Hike', 'Sunset Photography'],
    accommodation: [
      { tier: 'Closest', name: 'Ranimahal Resort', price: 'NPR 3,000/night' },
      { tier: 'Mid-range', name: 'Hotel Srinagar (Tansen)', price: 'Tourist standard' },
      { tier: 'Upper-mid', name: 'Barbari Village Resort', price: 'Best available' }
    ],
    transport: 'From Tansen: ~30 min by motor road or 2–3 hr hike downhill (4–5 hr return). Older local fares ~NPR 100 bus / ~NPR 140 shared jeep.',
    samplePlan: 'Pair with Tansen — descend to Rani Mahal by vehicle or on foot, sunset by the river, overnight at resort or return uphill.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3" y="10" width="18" height="11" rx="1"/><path d="M3 10l9-7 9 7M7 21v-5h4v5m6-5h-2v3h2"/></svg>`
  },
  {
    id: 'tilaurakot',
    name: 'Tilaurakot–Kapilavastu',
    coords: [27.58, 83.08],
    theme: 'buddhist',
    distance: '55.2 km',
    roadTime: '~1 hr',
    bestSeason: 'Oct — Mar',
    stay: '1–2 days',
    difficulty: 'Easy–Moderate',
    fees: 'Verify locally — none found online',
    description: 'The archaeological remains of the ancient Shakya kingdom, where Siddhartha Gautama spent his princely youth. A network of satellite sites — Kudan, Gotihawa, Sagarhawa, Niglihawa, Araurakot — makes for an immersive cycling or driving circuit.',
    highlights: ['Ancient Citadel', 'Kudan', 'Gotihawa Ashokan Pillar', 'Sagarhawa', 'Museum'],
    accommodation: [
      { tier: 'Budget', name: 'Jagdishpur Tharu Homestay', price: 'NPR 200–400' },
      { tier: 'Mid-range', name: 'Hotel Tilaurakot', price: 'NPR 2,000–2,500' },
      { tier: 'Luxury', name: 'Lumbini Zambala Hotel (commute)', price: 'Premium' }
    ],
    transport: 'Bus/taxi to Taulihawa (52 km, ~47 min), then 3 km local transfer to Tilaurakot. Taxi ~US $40–50. Carry water and shade gear — spread-out open-air site.',
    samplePlan: 'Day 1 — Museum, Tilaurakot ramparts and gates, Samai Mai. Day 2 — Cycling circuit: Kudan, Gotihawa, Sagarhawa, Niglihawa, Araurakot, then return.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 2L2 7h20L12 2zM4 7v10M20 7v10M2 17h20M8 7v10m8-10v10"/></svg>`
  },
  {
    id: 'jagdishpur',
    name: 'Jagdishpur Reservoir',
    coords: [27.58333, 83.08333],
    theme: 'nature',
    distance: '43 km',
    roadTime: '~55 min',
    bestSeason: 'Nov — Feb (birding)',
    stay: '1 day / 1 night',
    difficulty: 'Easy',
    fees: 'No formal entry permit found',
    description: "Nepal's largest man-made reservoir and a Ramsar-designated wetland. The area combines biodiversity with Tharu cultural experiences — birdwatching, eco-walks, village cycling, traditional dance, and foothill hikes into the Churia range.",
    highlights: ['Ramsar Wetland', 'Bird Watching', 'Tharu Culture & Dance', 'Eco-walks', 'Churia Hill Trek'],
    accommodation: [
      { tier: 'Budget', name: 'Tharu Homestay', price: 'NPR 200–400' },
      { tier: 'Mid-range', name: 'Hotel Tilaurakot (Taulihawa)', price: 'NPR 2,000–2,500' },
      { tier: 'Luxury', name: 'Lumbini hotel (day trip)', price: 'Premium' }
    ],
    transport: 'Own vehicle recommended. Basic public transport via Jitpur, Bangai, Taulihawa. Dawn/dusk insect precautions. Extra water essential.',
    samplePlan: 'Day 1 — Arrive before lunch, reservoir path and view tower, dinner & Tharu dance (NPR 2,500). Day 2 — Sunrise birding, village cycling, optional Churia foothill walk, return.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`
  },
  {
    id: 'ramagrama',
    name: 'Ramagrama Stupa',
    coords: [27.49778, 83.68111],
    theme: 'buddhist',
    distance: '~41 km',
    roadTime: '~1 hr',
    bestSeason: 'Oct — Mar',
    stay: '½–1 day',
    difficulty: 'Easy',
    fees: 'Assume local fee — carry cash',
    description: 'One of the most significant Buddhist relic stupas, in a quiet, contemplative setting south of Parasi town. On Nepal\'s UNESCO Tentative List, this is one of western Nepal\'s most important yet least commercialised destinations.',
    highlights: ['Relic Stupa', 'Contemplative Walking', 'Meditation', 'Photography'],
    accommodation: [
      { tier: 'Budget', name: 'Hotel Atlas (Bhumahi)', price: 'NPR 1,200–2,000' },
      { tier: 'Mid-range', name: 'Hotel Reborn (Sunwal)', price: 'NPR 2,500' },
      { tier: 'Luxury', name: 'Hotel Boutique Lacoul Inn', price: 'from USD 180' }
    ],
    transport: 'Hired car or motorbike recommended — thin public transport. About 4 km south of Parasi. Avoid arriving near dusk without onward transport.',
    samplePlan: 'Contemplative circuit of the stupa and grounds, lunch in Parasi/Ramgram area, then continue to Lumbini or return to Bhairahawa.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3c-1 4-6 6-6 10a6 6 0 0012 0c0-4-5-6-6-10z"/></svg>`
  }
];

// ─── Route Definitions ──────────────────────────────
const ROUTES = {
  '2day': {
    name: '2-Day Buddhist Circuit',
    stops: ['bhairahawa', 'lumbini', 'ramagrama', 'bhairahawa'],
    color: '#B85C38',
    weight: 3,
    dash: '12 8'
  },
  '4day': {
    name: '4-Day Heritage & Nature',
    stops: ['bhairahawa', 'tansen', 'ranimahal', 'tilaurakot', 'jagdishpur', 'bhairahawa'],
    color: '#3A6B4C',
    weight: 3,
    dash: '8 6'
  },
  '7day': {
    name: '7-Day Complete Ring',
    stops: ['bhairahawa', 'tansen', 'ranimahal', 'bhairahawa', 'lumbini', 'tilaurakot', 'jagdishpur', 'ramagrama', 'bhairahawa'],
    color: '#C49B3C',
    weight: 3,
    dash: '4 6'
  }
};

// ─── State ──────────────────────────────────────────
let map, markers = {}, routeLayers = {}, activeRoute = null;

// ─── Map Initialization ─────────────────────────────
function initMap() {
  map = L.map('map-container', {
    center: [27.68, 83.38],
    zoom: 10,
    zoomControl: false,
    scrollWheelZoom: true
  });

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 17
  }).addTo(map);

  // Add markers
  DESTINATIONS.forEach(dest => {
    const pinClass = `pin-${dest.theme}`;
    const icon = L.divIcon({
      className: '',
      html: `<div class="map-pin ${pinClass}" data-dest="${dest.id}">${dest.icon}</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -40]
    });

    const marker = L.marker(dest.coords, { icon }).addTo(map);

    if (dest.theme !== 'origin') {
      marker.bindPopup(createPopup(dest), { maxWidth: 280, closeButton: true });
    } else {
      marker.bindPopup(`
        <div style="padding:16px;">
          <p style="font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:600;margin:0 0 4px;">Bhairahawa Airport</p>
          <p style="font-size:13px;color:#7A6B5D;margin:0;">Your starting point — Gautam Buddha International Airport</p>
        </div>
      `, { maxWidth: 240 });
    }

    markers[dest.id] = marker;
  });

  // Pre-create route polylines (hidden)
  Object.entries(ROUTES).forEach(([key, route]) => {
    const coords = route.stops.map(id => {
      const d = DESTINATIONS.find(x => x.id === id);
      return d.coords;
    });
    routeLayers[key] = L.polyline(coords, {
      color: route.color,
      weight: route.weight,
      dashArray: route.dash,
      opacity: 0.85,
      lineJoin: 'round'
    });
  });
}

function createPopup(dest) {
  const themeColors = {
    buddhist: { bg: '#FEF3C7', text: '#92400E', label: 'Buddhist Heritage' },
    hill:     { bg: '#D1FAE5', text: '#065F46', label: 'Hill Culture' },
    nature:   { bg: '#CCFBF1', text: '#115E59', label: 'Nature & Adventure' }
  };
  const t = themeColors[dest.theme];
  return `
    <div style="font-family:'Outfit',sans-serif;">
      <div style="padding:16px 16px 12px;">
        <span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:10px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;background:${t.bg};color:${t.text};margin-bottom:8px;">${t.label}</span>
        <p style="font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;margin:0 0 6px;color:#2C1810;">${dest.name}</p>
        <div style="display:flex;gap:12px;font-size:12px;color:#7A6B5D;margin-bottom:10px;">
          <span>${dest.distance}</span>
          <span>·</span>
          <span>${dest.roadTime}</span>
        </div>
        <p style="font-size:13px;color:#5C4F42;line-height:1.5;margin:0 0 12px;">${dest.description.substring(0, 120)}…</p>
        <button onclick="scrollToCard('${dest.id}')" style="width:100%;padding:8px;border:none;border-radius:8px;background:#B85C38;color:#fff;font-size:13px;font-weight:500;cursor:pointer;font-family:'Outfit',sans-serif;">View Details ↓</button>
      </div>
    </div>
  `;
}

// ─── Route Toggle ───────────────────────────────────
function toggleRoute(routeId) {
  const btns = document.querySelectorAll('.route-btn');
  btns.forEach(b => b.classList.remove('active'));

  if (activeRoute === routeId) {
    routeLayers[activeRoute].remove();
    activeRoute = null;
    return;
  }

  if (activeRoute) routeLayers[activeRoute].remove();

  routeLayers[routeId].addTo(map);
  activeRoute = routeId;

  document.querySelector(`.route-btn[data-route="${routeId}"]`).classList.add('active');

  // Fit bounds to route
  const coords = ROUTES[routeId].stops.map(id => DESTINATIONS.find(d => d.id === id).coords);
  map.fitBounds(L.latLngBounds(coords).pad(0.15), { duration: 0.6 });
}

// ─── Destination Card Interaction ───────────────────
function toggleDetails(destId) {
  const details = document.querySelector(`.dest-details[data-dest="${destId}"]`);
  const btn = document.querySelector(`.dest-toggle[data-dest="${destId}"]`);
  if (!details || !btn) return;

  const isOpen = details.classList.contains('open');
  // Close all others
  document.querySelectorAll('.dest-details.open').forEach(d => d.classList.remove('open'));
  document.querySelectorAll('.dest-toggle.open').forEach(b => b.classList.remove('open'));

  if (!isOpen) {
    details.classList.add('open');
    btn.classList.add('open');
  }
}

function scrollToCard(destId) {
  const card = document.querySelector(`.dest-card[data-dest="${destId}"]`);
  if (!card) return;
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Open details
  setTimeout(() => toggleDetails(destId), 500);

  // Flash highlight
  card.style.boxShadow = '0 0 0 3px rgba(184,92,56,.4), 0 12px 36px rgba(44,24,16,.12)';
  setTimeout(() => { card.style.boxShadow = ''; }, 2000);
}

function locateOnMap(destId) {
  const dest = DESTINATIONS.find(d => d.id === destId);
  if (!dest || !map) return;

  document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });

  setTimeout(() => {
    map.flyTo(dest.coords, 13, { duration: 1 });
    setTimeout(() => markers[destId].openPopup(), 800);
  }, 600);
}

// ─── Itinerary Tabs ─────────────────────────────────
function initTabs() {
  document.querySelectorAll('.itin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const days = tab.dataset.days;

      document.querySelectorAll('.itin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.itin-panel').forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      document.querySelector(`.itin-panel[data-days="${days}"]`).classList.add('active');

      // Also show route on map
      toggleRoute(days === '2' ? '2day' : days === '4' ? '4day' : '7day');
    });
  });
}

// ─── Scroll Effects ─────────────────────────────────
function initScrollEffects() {
  // Nav
  const nav = document.getElementById('main-nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── Mobile Menu ────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    const isOpen = menu.classList.contains('open');
    btn.setAttribute('aria-expanded', isOpen);
    // Toggle icon
    btn.innerHTML = isOpen
      ? '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>'
      : '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });
  });
}

// ─── Initialize ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initMap();
  initTabs();
  initScrollEffects();
  initMobileMenu();

  // Route buttons
  document.querySelectorAll('.route-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleRoute(btn.dataset.route));
  });

  // Destination toggle buttons
  document.querySelectorAll('.dest-toggle').forEach(btn => {
    btn.addEventListener('click', () => toggleDetails(btn.dataset.dest));
  });

  // Locate on map buttons
  document.querySelectorAll('.locate-on-map').forEach(btn => {
    btn.addEventListener('click', () => locateOnMap(btn.dataset.dest));
  });
});
