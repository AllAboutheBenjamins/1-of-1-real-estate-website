/**
 * 1 OF 1 PROPERTY — Curated Portfolio & Media Data
 * Incorporates the losslessly trimmed animated Hero WebP (702x396, 2,324 frames, 77.544s, outro removed)
 * and all 14 interior photographs for distinct, non-repetitive Property Details galleries.
 */

export const HERO_MEDIA = {
  showcaseWebp: './assets/video/hero-section-trimmed.webp',
  courtyardLiving: './assets/images/hero-courtyard-living.jpg',
  sunsetVilla: './assets/images/hero-sunset-villa.jpg',
  bookingsBg: './assets/images/bookings-inspection-bg.jpg'
};

export const AUTH_MEDIA = {
  loginPanel: './assets/images/auth-login-residence.jpg',
  registerPanel: './assets/images/auth-register-villa.jpg',
  advisorTour: './assets/images/details-advisor-tour.jpg'
};

const INT = {
  mediaLounge: './assets/images/interiors/interior-media-lounge.jpg',
  openKitchen: './assets/images/interiors/interior-open-kitchen.jpg',
  marbleAtrium: './assets/images/interiors/interior-marble-atrium.jpg',
  spaBath: './assets/images/interiors/interior-spa-bath.jpg',
  gardenWalkway: './assets/images/interiors/interior-garden-walkway.jpg',
  coveredLoggia: './assets/images/interiors/interior-covered-loggia.jpg',
  formalSalon: './assets/images/interiors/interior-formal-salon.jpg',
  coveLounge: './assets/images/interiors/interior-cove-lounge.jpg',
  floatingStair: './assets/images/interiors/interior-floating-stair.jpg',
  curvedStair: './assets/images/interiors/interior-curved-stair.jpg',
  marbleHallway: './assets/images/interiors/interior-marble-hallway.jpg',
  draperyGallery: './assets/images/interiors/interior-drapery-gallery.jpg',
  receptionLounge: './assets/images/interiors/interior-reception-lounge.jpg',
  penthouseGallery: './assets/images/interiors/interior-penthouse-gallery.jpg',
  marinaLiving: './assets/images/details-interior-marina.jpg',
  walkthroughWebp: './assets/video/property-details-walkthrough.webp'
};

export const REVIEWS = [
  {
    id: 'review-1',
    rating: 4.5,
    quote:
      '“Our agent caught hidden maintenance issues during inspections and kept us updated daily when bank paperwork delayed closing by a few days. We found a great three-bedroom home right on budget!” 🔑',
    author: 'Tariq A.',
    role: 'Home Buyer'
  },
  {
    id: 'review-2',
    rating: 5,
    quote:
      '“Getting our villa ready took some prep, but viewings ran smoothly and we got honest feedback after every visit. We accepted a fair offer in just over three weeks without any pressure. 🤝”',
    author: 'Nadia M.',
    role: 'Rental'
  },
  {
    id: 'review-3',
    rating: 5,
    quote:
      '“With only two days to house-hunt, our agent lined up six realistic apartments and warned us about street noise at our first pick. We secured a much quieter place the very next day! 🏢”',
    author: 'Salim H.',
    role: 'Tenant'
  }
];

export const PROPERTIES = [
  {
    id: 'solstice-pavilion',
    code: '01 / 24',
    title: 'Solstice Pavilion',
    subtitle: 'Arched Stone & Glass Architectural Estate',
    location: 'MONTECITO, CA',
    region: 'California',
    type: 'VILLA',
    filterType: 'Villa',
    status: 'EXCLUSIVE',
    badgeColor: 'blue',
    featured: true,
    price: 6850000,
    priceFormatted: '$6,850,000',
    pricePerSqFt: '$1,090 / sq.ft',
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 6280,
    areaFormatted: '6,280 sq. ft',
    lotSize: '0.92 Acres',
    yearBuilt: 2026,
    architect: 'Studio Kengo',
    orientation: 'South-West Solar Axis',
    primaryImage: './assets/images/card-1-solstice-pavilion.jpg',
    description:
      'Solstice Pavilion pairs monumental arched travertine portals with expansive low-iron glass to create an effortlessly calm sanctuary. Designed for both private family living and refined entertaining, the main level opens seamlessly from a double-height marble atrium to shaded garden loggias and a heated lap pool.',
    lifestyleNote:
      'Morning light pours across the chef’s island and dining gallery while recessed 2700K architectural coves transform the evening lounge into a quiet cinema retreat—delivering rare privacy within minutes of coastal dining and private schools.',
    buyerReasons: [
      { title: 'Architectural Permanence', text: 'Split-face Roman travertine, structural masonry, and honed marble finishes engineered to age with minimal upkeep.' },
      { title: 'Effortless Entertaining', text: 'Seamless transition between the formal salon, monolith kitchen, and covered outdoor terrace.' },
      { title: 'Turnkey Privacy', text: 'Gated limestone motor court, mature privacy hedging, and quiet acoustic glazing throughout.' }
    ],
    highlights: [
      'Double-height marble staircase & sunlit pool atrium',
      'Chef’s monolith quartzite kitchen & formal garden dining',
      'Warm cove-lit media lounge with custom stone feature wall',
      'Spa primary bath with freestanding tub & walnut vanity',
      '600-bottle climate-controlled wine vault & 3-car garage',
      'Smart Lutron lighting, acoustic glazing & perimeter security'
    ],
    materials: [
      { label: 'Structure', value: 'Reinforced Masonry & Architectural Concrete' },
      { label: 'Facade', value: 'Split-Face Roman Travertine & Smooth Stucco' },
      { label: 'Glazing', value: 'Thermally Broken Blackened Steel' },
      { label: 'Flooring', value: 'Honed Limestone & Bookmatched Marble' }
    ],
    dimensions: [
      { space: 'Great Room & Open Kitchen', size: '42\' × 26\'', level: 'Main' },
      { space: 'Double-Height Entry Atrium', size: '24\' × 22\'', level: 'Main' },
      { space: 'Primary Suite & Spa Bath', size: '30\' × 24\'', level: 'Upper' },
      { space: 'Media Lounge & Wine Vault', size: '28\' × 18\'', level: 'Lower' }
    ],
    gallery: [
      { src: './assets/images/card-1-solstice-pavilion.jpg', caption: 'Arched Travertine Arrival Facade', isMotion: false },
      { src: INT.marbleAtrium, caption: 'Double-Height Marble Staircase & Pool Atrium', isMotion: false },
      { src: INT.openKitchen, caption: 'Open-Plan Kitchen & Garden Great Room', isMotion: false },
      { src: INT.mediaLounge, caption: 'Warm Evening Media Lounge', isMotion: false },
      { src: INT.spaBath, caption: 'Travertine & Walnut Spa Bath', isMotion: false },
      { src: INT.walkthroughWebp, caption: 'Motion Walkthrough Preview', isMotion: true }
    ],
    agent: {
      name: 'Elena Rostova',
      role: 'Founding Partner · Private Advisory',
      phone: '+(968) 7288-1259',
      email: '1of1property@gmail.com',
      license: 'LIC #1OF1-0198',
      responseTime: 'Typically responds within 2 hours'
    }
  },
  {
    id: 'olive-courtyard-house',
    code: '02 / 24',
    title: 'Casa Ulivo',
    subtitle: 'Cantilevered Daylight & Courtyard Residence',
    location: 'BEVERLY HILLS, CA',
    region: 'Los Angeles',
    type: 'MODERN RESIDENCE',
    filterType: 'Modern Residence',
    status: 'NEW RELEASE',
    badgeColor: 'crimson',
    featured: true,
    price: 5400000,
    priceFormatted: '$5,400,000',
    pricePerSqFt: '$1,125 / sq.ft',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4800,
    areaFormatted: '4,800 sq. ft',
    lotSize: '0.58 Acres',
    yearBuilt: 2026,
    architect: 'Atelier Vance',
    orientation: 'South Courtyard Axis',
    primaryImage: './assets/images/card-2-casa-ulivo.jpg',
    description:
      'Casa Ulivo elevates contemporary indoor-outdoor living with deep cantilevered roofs, warm cedar soffits, and floor-to-ceiling pocketing glass. A sculptural floating walnut staircase anchors the main level, linking the sunlit formal salon to tranquil landscaped walkways and a covered twilight loggia.',
    lifestyleNote:
      'Thoughtfully proportioned for everyday comfort, every living zone enjoys cross-ventilation, soft indirect cove illumination, and uninterrupted views onto private greenery—creating a serene refuge moments from city amenities.',
    buyerReasons: [
      { title: 'Sculptural Craftsmanship', text: 'Custom floating solid-walnut staircase and hand-troweled lime plaster walls.' },
      { title: 'Year-Round Outdoor Living', text: 'Deep recessed loggia with integrated linear lighting overlooking manicured lawns.' },
      { title: 'Passive Solar Comfort', text: 'Engineered overhangs temper midday heat while preserving crisp natural daylight.' }
    ],
    highlights: [
      'Cantilevered floating walnut staircase with indoor greenery',
      'Covered outdoor loggia with recessed architectural soffit lighting',
      'Landscaped stepping-stone private garden walkway',
      'Cove-lit contemporary family lounge with custom millwork',
      'Integrated Lutron circadian lighting & concealed HVAC',
      'Private gated driveway with EV-ready 2-car garage'
    ],
    materials: [
      { label: 'Exterior', value: 'Architectural Stucco & Clear Cedar Soffits' },
      { label: 'Staircase', value: 'Solid Architectural American Walnut' },
      { label: 'Flooring', value: 'Large-Format Honed Porcelain & White Oak' },
      { label: 'Balustrades', value: 'Frameless Laminated Low-Iron Glass' }
    ],
    dimensions: [
      { space: 'Main Living & Stair Atrium', size: '38\' × 25\'', level: 'Main' },
      { space: 'Covered Garden Loggia', size: '34\' × 14\'', level: 'Main' },
      { space: 'Primary Suite Sanctuary', size: '26\' × 20\'', level: 'Upper' },
      { space: 'Private Study & Lounge', size: '20\' × 16\'', level: 'Upper' }
    ],
    gallery: [
      { src: './assets/images/card-2-casa-ulivo.jpg', caption: 'Cantilevered South Elevation', isMotion: false },
      { src: INT.floatingStair, caption: 'Floating Walnut Staircase & Atrium', isMotion: false },
      { src: INT.coveredLoggia, caption: 'Covered Outdoor Loggia & Garden', isMotion: false },
      { src: INT.coveLounge, caption: 'Cove-Lit Family Lounge', isMotion: false },
      { src: INT.gardenWalkway, caption: 'Stepping-Stone Garden Walkway', isMotion: false }
    ],
    agent: {
      name: 'Marcus Vance',
      role: 'Director of Private Client Advisory',
      phone: '+(968) 7288-1259',
      email: '1of1property@gmail.com',
      license: 'LIC #1OF1-0214',
      responseTime: 'Typically responds within 1 hour'
    }
  },
  {
    id: 'alba-cliffside-villa',
    code: '03 / 24',
    title: 'Villa Alba',
    subtitle: 'Palm-Lined Travertine & Light Estate',
    location: 'MALIBU, CA',
    region: 'California',
    type: 'VILLA',
    filterType: 'Villa',
    status: 'PRIVATE',
    badgeColor: 'blue',
    featured: true,
    price: 7950000,
    priceFormatted: '$7,950,000',
    pricePerSqFt: '$1,394 / sq.ft',
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 5700,
    areaFormatted: '5,700 sq. ft',
    lotSize: '1.15 Acres',
    yearBuilt: 2026,
    architect: 'Studio Forma',
    orientation: 'Southern Horizon',
    primaryImage: './assets/images/card-3-villa-alba.jpg',
    description:
      'Set behind towering specimen palms on over an acre of private coastal grounds, Villa Alba pairs monumental travertine entry piers with luminous, gallery-scaled interiors. Inside, a sweeping curved glass staircase and formal French-door reception rooms create an unmistakable sense of arrival.',
    lifestyleNote:
      'Ideal for collectors and families seeking generous volume without pretension, Villa Alba offers seamless flow between formal dining, quiet bedroom suites, and expansive landscaped terraces.',
    buyerReasons: [
      { title: '1.15-Acre Coastal Privacy', text: 'Expansive gated grounds with sweeping limestone drive and mature specimen landscaping.' },
      { title: 'Statement Interior Architecture', text: 'Curved glass staircase beneath a cascading sculptural chandelier and illuminated marble gallery.' },
      { title: 'Enduring Coastal Build', text: 'Impact-rated acoustic glazing, solar microgrid readiness, and natural stone masonry.' }
    ],
    highlights: [
      'Monumental split-stone entry portico & sweeping motor court',
      'Curved glass staircase with cascading pendant chandelier',
      'Formal living & dining salon framed by blackened French doors',
      'Illuminated veined-marble private suite corridor',
      'Spa-grade primary bathroom & custom walk-in dressing room',
      '1.15 acres of landscaped privacy & collector garage'
    ],
    materials: [
      { label: 'Facade', value: 'Honed Travertine Piers & Matte Silicate' },
      { label: 'Staircase', value: 'Curved Structural Glass & Honed Stone' },
      { label: 'Flooring', value: 'Wide-Plank Ebonized Oak & Veined Marble' },
      { label: 'Glazing', value: 'Acoustic Impact-Rated Blackened Frames' }
    ],
    dimensions: [
      { space: 'Formal Living & Dining Salon', size: '40\' × 24\'', level: 'Main' },
      { space: 'Curved Stair Foyer', size: '24\' × 20\'', level: 'Main' },
      { space: 'Primary Suite Wing', size: '28\' × 22\'', level: 'Upper' },
      { space: 'Wellness Spa & Terrace', size: '26\' × 16\'', level: 'Lower' }
    ],
    gallery: [
      { src: './assets/images/card-3-villa-alba.jpg', caption: 'Palm-Lined Travertine Arrival', isMotion: false },
      { src: INT.curvedStair, caption: 'Curved Glass Staircase & Chandelier', isMotion: false },
      { src: INT.formalSalon, caption: 'Formal Living & Dining Salon', isMotion: false },
      { src: INT.marbleHallway, caption: 'Illuminated Marble Suite Corridor', isMotion: false },
      { src: INT.spaBath, caption: 'Primary Stone Spa Bathroom', isMotion: false }
    ],
    agent: {
      name: 'Elena Rostova',
      role: 'Founding Partner · Private Advisory',
      phone: '+(968) 7288-1259',
      email: '1of1property@gmail.com',
      license: 'LIC #1OF1-0198',
      responseTime: 'Typically responds within 2 hours'
    }
  },
  {
    id: 'dorado-coastal-residences',
    code: '04 / 24',
    title: 'Bahía Terraces',
    subtitle: 'Modernist Coastal Sanctuary Residence',
    location: 'DORADO BEACH, PR',
    region: 'Caribbean',
    type: 'COASTAL ESTATE',
    filterType: 'Coastal Estate',
    status: 'LIMITED',
    badgeColor: 'blue',
    featured: true,
    price: 3650000,
    priceFormatted: '$3,650,000',
    pricePerSqFt: '$986 / sq.ft',
    bedrooms: 3,
    bathrooms: 4,
    areaSqFt: 3700,
    areaFormatted: '3,700 sq. ft',
    lotSize: 'Private Enclave',
    yearBuilt: 2026,
    architect: 'Soler & Toro',
    orientation: 'Tradewind Axis',
    primaryImage: './assets/images/card-4-bahia-terraces.jpg',
    description:
      'Bahía Terraces reimagines coastal living with bold charcoal cantilevers, warm hardwood soffits, and breezy floor-to-ceiling glazing. Light-filled interiors open onto generous upper verandas and manicured tropical grounds designed for low-maintenance lock-and-leave ownership.',
    lifestyleNote:
      'Engineered to harness ocean tradewinds and golden afternoon light, Bahía Terraces delivers resort-caliber calm with direct access to beach trails, wellness facilities, and private security.',
    buyerReasons: [
      { title: 'Coastal Resilience', text: 'Reinforced concrete architecture and marine-grade hurricane-rated acoustic glazing.' },
      { title: 'Bright Open Interiors', text: 'Panoramic living gallery with floor-to-ceiling drapery and seamless indoor-outdoor flow.' },
      { title: 'Turnkey Sanctuary', text: 'Managed botanical enclave ideal as a primary residence or seasonal coastal retreat.' }
    ],
    highlights: [
      'Deep shaded wraparound coastal glass balconies',
      'Panoramic skyline & ocean-breeze living gallery',
      'Floor-to-ceiling acoustic drapery & veined marble floors',
      'Covered garden terrace with architectural soffit lighting',
      'Custom geometric travertine arrival motor court',
      '24/7 enclave security & private coastal club access'
    ],
    materials: [
      { label: 'Structure', value: 'Architectural Concrete in Charcoal Slate' },
      { label: 'Ceilings', value: 'Tropical Hardwood Exterior Soffits' },
      { label: 'Floors', value: 'Large-Format Honed Marble & Travertine' },
      { label: 'Railings', value: 'Marine-Grade Laminated Glass' }
    ],
    dimensions: [
      { space: 'Open Great Room Gallery', size: '34\' × 24\'', level: 'Main' },
      { space: 'Corner Glass Veranda', size: '48\' × 12\'', level: 'Upper' },
      { space: 'Primary Ocean Suite', size: '24\' × 18\'', level: 'Upper' },
      { space: 'Guest Suites', size: '18\' × 15\'', level: 'Main' }
    ],
    gallery: [
      { src: './assets/images/card-4-bahia-terraces.jpg', caption: 'Coastal Modernist Facade', isMotion: false },
      { src: INT.marinaLiving, caption: 'Bright Contemporary Living Room', isMotion: false },
      { src: INT.penthouseGallery, caption: 'Panoramic Living Gallery', isMotion: false },
      { src: INT.draperyGallery, caption: 'Floor-to-Ceiling Acoustic Drapery', isMotion: false },
      { src: INT.coveredLoggia, caption: 'Shaded Outdoor Garden Terrace', isMotion: false }
    ],
    agent: {
      name: 'Mateo Soler',
      role: 'Partner · Coastal Developments',
      phone: '+(968) 7288-1259',
      email: '1of1property@gmail.com',
      license: 'LIC #1OF1-0309',
      responseTime: 'Typically responds within 1 hour'
    }
  },
  {
    id: 'aurelia-sunset-estate',
    code: '05 / 24',
    title: 'Aurelia Estate',
    subtitle: 'Obsidian Stone & Warm Timber Manor',
    location: 'SAGAPONACK, NY',
    region: 'Hamptons',
    type: 'MODERN RESIDENCE',
    filterType: 'Modern Residence',
    status: 'EXCLUSIVE',
    badgeColor: 'crimson',
    featured: true,
    price: 4950000,
    priceFormatted: '$4,950,000',
    pricePerSqFt: '$970 / sq.ft',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 5100,
    areaFormatted: '5,100 sq. ft',
    lotSize: '1.40 Acres',
    yearBuilt: 2025,
    architect: 'Hollis & Thorne',
    orientation: 'Western Sunset Axis',
    primaryImage: './assets/images/card-5-aurelia-estate.jpg',
    description:
      'Aurelia Estate makes an unforgettable nocturnal statement with monolithic basalt columns, matte black cantilevered rooflines, and illuminated vertical timber louvers. Inside, warm architectural lighting and tactile natural materials soften the bold exterior into an inviting modern manor.',
    lifestyleNote:
      'Spanning 1.4 private acres, the home balances dramatic arrival aesthetics with deeply livable family zones—from the intimate evening reception lounge to the sunlit open kitchen overlooking manicured greenery.',
    buyerReasons: [
      { title: 'Iconic Street Presence', text: 'Hand-laid obsidian basalt masonry and glowing vertical cedar screens set this home apart.' },
      { title: 'Generous 1.4-Acre Grounds', text: 'Heated cobblestone forecourt, landscaped walkways, and mature privacy borders.' },
      { title: 'Warm Evening Atmosphere', text: '2700K indirect cove lighting throughout the lounges, kitchen, and private suites.' }
    ],
    highlights: [
      'Illuminated vertical cedar louver architectural screen',
      'Hand-laid dark basalt columns & heated cobblestone court',
      'Warm evening media lounge with illuminated marble wall',
      'Private reception lounge with full-height sheer drapery',
      'Open-plan chef’s kitchen & sunlit garden dining room',
      'Spa primary suite with custom walnut & stone finishes'
    ],
    materials: [
      { label: 'Stonework', value: 'Split-Face Obsidian Basalt' },
      { label: 'Screens', value: 'Thermally Modified Vertical Cedar' },
      { label: 'Structure', value: 'Matte Blackened Structural Steel' },
      { label: 'Driveway', value: 'Honed Basalt Cobblestone Pavers' }
    ],
    dimensions: [
      { space: 'Main Living & Kitchen', size: '36\' × 24\'', level: 'Main' },
      { space: 'Evening Reception Lounge', size: '28\' × 20\'', level: 'Main' },
      { space: 'Primary Suite & Spa', size: '26\' × 20\'', level: 'Upper' },
      { space: 'Private Study Wing', size: '18\' × 15\'', level: 'Upper' }
    ],
    gallery: [
      { src: './assets/images/card-5-aurelia-estate.jpg', caption: 'Obsidian & Cedar Facade', isMotion: false },
      { src: INT.mediaLounge, caption: 'Evening Media & Entertainment Lounge', isMotion: false },
      { src: INT.receptionLounge, caption: 'Private Evening Reception Lounge', isMotion: false },
      { src: INT.openKitchen, caption: 'Open-Plan Kitchen & Dining Salon', isMotion: false },
      { src: INT.gardenWalkway, caption: 'Landscaped Private Garden Path', isMotion: false }
    ],
    agent: {
      name: 'Marcus Vance',
      role: 'Director of Private Client Advisory',
      phone: '+(968) 7288-1259',
      email: '1of1property@gmail.com',
      license: 'LIC #1OF1-0214',
      responseTime: 'Typically responds within 1 hour'
    }
  },
  {
    id: 'kuro-nocturne-villa',
    code: '06 / 24',
    title: 'Villa Nocturne',
    subtitle: 'Cantilevered Poolside Collector Pavilion',
    location: 'PARADISE VALLEY, AZ',
    region: 'Southwest',
    type: 'VILLA',
    filterType: 'Villa',
    status: 'COLLECTOR',
    badgeColor: 'blue',
    featured: false,
    price: 6200000,
    priceFormatted: '$6,200,000',
    pricePerSqFt: '$1,042 / sq.ft',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 5950,
    areaFormatted: '5,950 sq. ft',
    lotSize: '1.05 Acres',
    yearBuilt: 2026,
    architect: 'Studio Kengo',
    orientation: 'Mountain Axis',
    primaryImage: './assets/images/card-6-villa-nocturne.jpg',
    description:
      'Villa Nocturne dissolves the boundary between interior gallery and turquoise reflection pool through pocketing glass walls that vanish into board-formed concrete. Every space is calibrated for calm proportion, museum-quality lighting, and effortless desert-modern living.',
    lifestyleNote:
      'Whether hosting twilight gatherings beside the sunken outdoor hearth or retreating to the double-height marble atrium, Villa Nocturne offers rare spatial clarity and collector-grade build quality.',
    buyerReasons: [
      { title: 'Zero-Threshold Pool Living', text: 'Full-width retractable glazing merges the main living pavilion directly with the lap pool deck.' },
      { title: 'Gallery-Grade Interiors', text: 'Linear recessed ceiling slots, wide marble slabs, and refined acoustic drapery.' },
      { title: 'Architect-Designed Value', text: 'Signature Studio Kengo commission on over an acre with unobstructed mountain sightlines.' }
    ],
    highlights: [
      'Full-width pocketing poolside glass walls & lap basin',
      'Penthouse-scale living gallery with linear ceiling lighting',
      'Sculptural floating walnut staircase & sunlit atrium',
      'Warm cove-lit lounge & illuminated marble suite corridor',
      'Cantilevered steel-and-concrete sun-shading overhangs',
      'Private wellness spa bath & collector garage'
    ],
    materials: [
      { label: 'Structure', value: 'Poured-in-Place Concrete & Matte Steel' },
      { label: 'Accents', value: 'Vertical Timber Slats & Honed Basalt' },
      { label: 'Pool Deck', value: 'Large-Format Slip-Resistant Stone' },
      { label: 'Interior', value: 'Bookmatched Marble & Warm Walnut' }
    ],
    dimensions: [
      { space: 'Poolside Great Room', size: '40\' × 24\'', level: 'Main' },
      { space: 'Outdoor Lap Deck', size: '48\' × 22\'', level: 'Main' },
      { space: 'Primary Suite & Spa', size: '28\' × 20\'', level: 'Upper' },
      { space: 'Upper Sky Deck', size: '36\' × 14\'', level: 'Upper' }
    ],
    gallery: [
      { src: './assets/images/card-6-villa-nocturne.jpg', caption: 'Poolside Pavilion Elevation', isMotion: false },
      { src: INT.penthouseGallery, caption: 'Linear-Lit Living Gallery', isMotion: false },
      { src: INT.coveLounge, caption: 'Cove-Lit Contemporary Lounge', isMotion: false },
      { src: INT.floatingStair, caption: 'Floating Timber Staircase', isMotion: false },
      { src: INT.marbleHallway, caption: 'Illuminated Marble Gallery Hall', isMotion: false },
      { src: INT.walkthroughWebp, caption: 'Motion Walkthrough Preview', isMotion: true }
    ],
    agent: {
      name: 'Elena Rostova',
      role: 'Founding Partner · Private Advisory',
      phone: '+(968) 7288-1259',
      email: '1of1property@gmail.com',
      license: 'LIC #1OF1-0198',
      responseTime: 'Typically responds within 2 hours'
    }
  }
];
