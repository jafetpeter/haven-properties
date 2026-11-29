import type { Property } from "@/types/property";

/**
 * Structured V1 demonstration catalog for Haven Properties (Philippines).
 * All residences, enclaves, addresses, pricing, and advisors are 100% fictional
 * concept data created for product design and frontend engineering demonstration.
 */
export const PROPERTIES: Property[] = [
  {
    id: "hvn-001",
    slug: "narra-courtyard-residence",
    title: "The Narra Courtyard Residence",
    mode: "buy",
    category: "residence",
    enclave: "Veranda Grove",
    region: "South Metro",
    pricePhp: 64000000,
    featured: true,
    heroSpotlight: true,
    specs: {
      bedrooms: 4,
      bathrooms: 4.5,
      floorAreaSqm: 480,
      lotAreaSqm: 620,
      parkingSlots: 4,
      yearCompleted: 2025,
      furnishing: "Semi-Furnished",
    },
    story: {
      editorialHeadline:
        "Quiet Light: a four-bedroom timber and travertine residence in Veranda Grove",
      excerpt:
        "Organized around a planted tropical inner courtyard, this two-level residence pairs slatted cedar louvers with honed limestone walls for effortless passive cooling.",
      theSpace: [
        "Approached along a shallow stone threshold, The Narra Courtyard Residence unfolds around a central planted atrium rather than closing itself off from the Philippine climate. Floor-to-ceiling black-framed glass doors retract completely into recessed pockets, allowing the living pavilion to breathe directly into the garden.",
        "Inside, material restraint carries the atmosphere: hand-selected honed travertine slabs line the main gallery wall, balanced by custom slatted cedar louvers that filter harsh afternoon sun into gentle linear shadows across wide-plank oak floors.",
      ],
      theSetting: [
        "Situated within the fictional tree-lined enclave of Veranda Grove in South Metro, the residence sits on a generous 620 sqm corner lot buffered by mature canopy foliage and quiet cul-de-sac streets.",
        "Daily convenience remains discreetly close—international schools, private wellness clubs, and dining districts sit within a calm fifteen-minute drive, while home feels wholly removed from urban noise.",
      ],
      pullQuote:
        "Designed to let morning breezes and filtered courtyard light replace mechanical excess.",
    },
    amenities: [
      "Central Planted Courtyard Atrium",
      "Custom Slatted Cedar Sun Louvers",
      "Monolithic Travertine Show Kitchen",
      "Dedicated Dirty Kitchen & Service Wing",
      "Four-Car Covered Carport with EV Conduit",
      "Full Backup Power Generator Ready",
      "Rainwater Harvesting Cistern",
      "24/7 Gated Enclave Security",
    ],
    images: [
      {
        src: "/images/properties/narra-courtyard-hero.jpg",
        alt: "Double-height modern tropical living room with vertical slatted timber walls, sheer ivory drapery, and tall glass doors opening onto a lush palm courtyard deck",
        caption:
          "Architectural Photography (Photo by Alef Morais on Unsplash) — Double-height timber and travertine living salon opening directly onto the tropical palm courtyard.",
      },
      {
        src: "/images/properties/travertine-kitchen.jpg",
        alt: "Honed travertine kitchen island and solid oak dining gallery overlooking tropical foliage",
        caption:
          "Concept Visual — Monolithic travertine show kitchen and morning dining gallery.",
      },
      {
        src: "/images/properties/bedroom-warm.jpg",
        alt: "Sunlit warm timber and beige linen primary bedroom suite with en-suite sightline",
        caption:
          "Architectural Stock Visual (Photo by Clay Banks on Unsplash) — Upper-level primary suite dressed in warm timber and linen.",
      },
      {
        src: "/images/properties/bath-spa-tub.jpg",
        alt: "Spa-inspired soaking bathtub framed by river pebbles, tropical palm, and warm wood accents",
        caption:
          "Architectural Stock Visual (Photo by Jared Rice on Unsplash) — Primary bath sanctuary with freestanding soaking tub and tropical greenery.",
      },
    ],
    advisor: {
      name: "Camille Soriano",
      role: "Principal Residential Advisor (Fictional)",
      email: "advisory@havenproperties.example",
      phone: "+63 (2) 8550 0194",
    },
  },
  {
    id: "hvn-002",
    slug: "solstice-ridge-pavilion",
    title: "Solstice Ridge Pavilion",
    mode: "buy",
    category: "villa",
    enclave: "Solstice Highlands",
    region: "Southern Ridge",
    pricePhp: 88000000,
    featured: true,
    specs: {
      bedrooms: 5,
      bathrooms: 5.5,
      floorAreaSqm: 560,
      lotAreaSqm: 950,
      parkingSlots: 4,
      yearCompleted: 2024,
      furnishing: "Fully Furnished (Curated)",
    },
    story: {
      editorialHeadline:
        "Above the Canopy: a cantilevered limestone sanctuary framed by highland mist",
      excerpt:
        "Resting lightly on a 950 sqm ridge parcel, Solstice Ridge Pavilion pairs deep timber overhangs and a twilight reflecting court with panoramic valley views.",
      theSpace: [
        "Conceived as a serene private retreat for extended gatherings and quiet weekends alike, Solstice Ridge Pavilion stretches horizontally across a single primary living plane crowned by deep cantilevered timber eaves.",
        "A sunken hearth lounge anchors the center of the home, linking the glass-wrapped main salon to five private bedroom suites—each oriented toward cool highland breezes and mature olive and native foliage.",
      ],
      theSetting: [
        "Perched within the elevated fictional community of Solstice Highlands, temperatures remain naturally crisp from early morning mist through twilight.",
        "Stepping stones traverse a still reflecting basin at arrival, setting an unmistakable cadence of stillness the moment guests step out of the city.",
      ],
      pullQuote:
        "Horizontal planes of cedar and pale stone calibrated to frame the shifting highland horizon.",
    },
    amenities: [
      "Twilight Reflecting Courtyard & Stepping-Stone Entry",
      "Cantilevered Cedar Roof Overhangs",
      "Wood-Burning Stone Hearth Lounge",
      "Five En-Suite Garden & Ridge Bedrooms",
      "Curated Bespoke Furniture Package Included",
      "Private Study & Wine Cellar Room",
      "Staff Quarters for Three with Separate Access",
      "Solar-Ready Roof Array & Deep Well Filtration",
    ],
    images: [
      {
        src: "/images/properties/twilight-pavilion.jpg",
        alt: "Cantilevered cedar and limestone residence glowing at dusk across a shallow reflecting pool",
        caption:
          "Concept Visual — Twilight approach across the basalt stepping stones and reflecting court.",
      },
      {
        src: "/images/properties/lounge-sculptural.jpg",
        alt: "Minimalist architectural hearth lounge with sculptural tan leather chairs and solid wood table",
        caption:
          "Architectural Stock Visual (Photo by Clay Banks on Unsplash) — Sunken hearth salon framed in quiet neutral textures.",
      },
      {
        src: "/images/properties/highland-master-suite.jpg",
        alt: "Master bedroom suite overlooking misty tropical highland canopy",
        caption:
          "Concept Visual — Primary ridge suite opening to elevated mist and morning light.",
      },
      {
        src: "/images/properties/bath-walnut-stone.jpg",
        alt: "Modern stone-tile master bathroom with floating walnut vanity and walk-in glass shower",
        caption:
          "Architectural Stock Visual (Photo by Mohammad Najjar on Unsplash) — Stone-clad primary bath with floating walnut vanity.",
      },
    ],
    advisor: {
      name: "Lorenzo Delgado",
      role: "Director of Private Estates (Fictional)",
      email: "estates@havenproperties.example",
      phone: "+63 (2) 8550 0198",
    },
  },
  {
    id: "hvn-003",
    slug: "aurelia-sky-penthouse",
    title: "The Aurelia Sky Penthouse",
    mode: "buy",
    category: "penthouse",
    enclave: "Aurelia Skyline",
    region: "Metro Core",
    pricePhp: 72500000,
    featured: true,
    specs: {
      bedrooms: 3,
      bathrooms: 3.5,
      floorAreaSqm: 310,
      parkingSlots: 3,
      yearCompleted: 2025,
      furnishing: "Semi-Furnished",
    },
    story: {
      editorialHeadline:
        "Framed Horizon: a corner three-bedroom penthouse sculpted in travertine above the skyline",
      excerpt:
        "Occupying a private high-floor corner in Aurelia Skyline, this 310 sqm penthouse balances dramatic twilight panoramas with warm, residential quietude.",
      theSpace: [
        "Private elevator access opens directly into a travertine foyer that immediately softens the transition from vertical city living to serene domestic calm. Full-height acoustic glazing wraps two exposures, turning the evening skyline into a living mural.",
        "A monolithic travertine fireplace partition subtly separates the main reception salon from the dining gallery, while wide-plank European oak flooring and concealed cove lighting maintain an understated warmth after dusk.",
      ],
      theSetting: [
        "Located in the fictional central district of Aurelia Skyline, residents enjoy direct walkable access to cultural galleries, private dining rooms, and financial headquarters.",
        "Three deeded basement parking slots and dedicated concierge service ensure effortless arrivals whether hosting at home or departing for the airport.",
      ],
      pullQuote:
        "High-altitude composure where architectural stone grounds the sweep of the city lights.",
    },
    amenities: [
      "Private Key-Card Elevator Lobby",
      "270-Degree Acoustic Floor-to-Ceiling Glazing",
      "Wrap-Around Viewing Balcony",
      "Monolithic Travertine Feature Hearth",
      "Integrated Concealed Architectural Lighting",
      "Three Deeded Basement Parking Slots",
      "Residents-Only Lap Pool & Private Concierge",
      "Smart Climate & Motorized Drapery System",
    ],
    images: [
      {
        src: "/images/properties/skyline-penthouse.jpg",
        alt: "Luxury corner penthouse living room with travertine fireplace and twilight skyline windows",
        caption:
          "Concept Visual — Corner reception salon overlooking the twilight metropolis.",
      },
      {
        src: "/images/properties/kitchen-stone.jpg",
        alt: "Contemporary penthouse kitchen with light wood cabinetry and monolithic dark marble island",
        caption:
          "Architectural Stock Visual (Photo by WE DO Interior Design & Fit Out on Unsplash) — Open-plan stone and timber entertaining kitchen.",
      },
      {
        src: "/images/properties/bedroom-minimal.jpg",
        alt: "Minimalist wood and stone primary bedroom with floor-to-ceiling sheer drapery",
        caption:
          "Architectural Stock Visual (Photo by Le Quan on Unsplash) — Quiet high-floor primary suite softened by sheer linen.",
      },
      {
        src: "/images/properties/bath-walnut-stone.jpg",
        alt: "Stone-tiled penthouse bathroom with floating walnut vanity and frameless glass enclosure",
        caption:
          "Architectural Stock Visual (Photo by Mohammad Najjar on Unsplash) — En-suite stone bathroom with tailored walnut joinery.",
      },
    ],
    advisor: {
      name: "Beatrice Navarro",
      role: "Senior Urban Advisory Lead (Fictional)",
      email: "skyline@havenproperties.example",
      phone: "+63 (2) 8550 0195",
    },
  },
  {
    id: "hvn-004",
    slug: "cove-limestone-villa",
    title: "Cove Limestone Villa",
    mode: "buy",
    category: "villa",
    enclave: "Solstice Highlands",
    region: "Coastal South",
    pricePhp: 112000000,
    featured: true,
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      floorAreaSqm: 640,
      lotAreaSqm: 1180,
      parkingSlots: 4,
      yearCompleted: 2025,
      furnishing: "Fully Furnished (Curated)",
    },
    story: {
      editorialHeadline:
        "Still Water: a pale limestone and teak coastal sanctuary poised above the sea",
      excerpt:
        "Crafted from hand-dressed limestone and weathered teak, this five-bedroom coastal villa pairs billowing shaded pergolas with a horizon-edge infinity pool.",
      theSpace: [
        "Cove Limestone Villa celebrates outdoor living in its purest Mediterranean-tropical expression. A heavy-timber pergola frames the primary poolside terrace, where ivory linen drapery softens the late-afternoon sea breeze.",
        "Inside, cool honed stone underfoot and generous ceiling volumes create an immediate drop in temperature, leading naturally from the open dining pavilion into five tranquil guest and family suites.",
      ],
      theSetting: [
        "Positioned along a quiet fictional coastal promontory south of Metro Manila, the 1,180 sqm parcel commands uninterrupted sunset exposures over calm open water.",
        "Native coastal flora, olive trees, and low-maintenance stone terracing knit the architecture organically into the cliffside landscape.",
      ],
      pullQuote:
        "Where honed limestone, timber shadow, and horizon water meet in effortless stillness.",
    },
    amenities: [
      "Horizon-Edge Saltwater Infinity Pool",
      "Solid Teak Poolside Living Pergola",
      "Hand-Dressed Natural Limestone Masonry",
      "Five En-Suite Ocean & Garden Suites",
      "Outdoor Dining Terrace & Summer Kitchen",
      "Marine-Grade Architectural Glazing",
      "Dedicated Boat & Equipment Storage Room",
      "Private Gated Driveway with Four Parking Bays",
    ],
    images: [
      {
        src: "/images/properties/coastal-villa.jpg",
        alt: "Minimalist pale limestone and timber coastal villa with infinity pool overlooking the sea at golden hour",
        caption:
          "Concept Visual — Sunset terrace, teak pergola, and infinity pool overlooking open water.",
      },
      {
        src: "/images/properties/villa-pool-terrace.jpg",
        alt: "Modern concrete and warm timber villa elevation beside a sunlit swimming pool",
        caption:
          "Architectural Stock Visual (Photo by Avi Werde on Unsplash) — Poolside architectural terrace sheltered by warm wood soffits.",
      },
      {
        src: "/images/properties/bedroom-warm.jpg",
        alt: "Sun-drenched timber and neutral linen coastal villa suite",
        caption:
          "Architectural Stock Visual (Photo by Clay Banks on Unsplash) — Serene coastal primary bedroom opening to sea air.",
      },
      {
        src: "/images/properties/bath-spa-tub.jpg",
        alt: "Spa soaking tub with stone pebbles and tropical palm foliage",
        caption:
          "Architectural Stock Visual (Photo by Jared Rice on Unsplash) — Resort-caliber garden soaking bath.",
      },
    ],
    advisor: {
      name: "Lorenzo Delgado",
      role: "Director of Private Estates (Fictional)",
      email: "estates@havenproperties.example",
      phone: "+63 (2) 8550 0198",
    },
  },
  {
    id: "hvn-005",
    slug: "linden-garden-house",
    title: "Linden Garden House",
    mode: "buy",
    category: "residence",
    enclave: "Veranda Grove",
    region: "South Metro",
    pricePhp: 46500000,
    featured: false,
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      floorAreaSqm: 365,
      lotAreaSqm: 450,
      parkingSlots: 3,
      yearCompleted: 2024,
      furnishing: "Unfurnished",
    },
    story: {
      editorialHeadline:
        "Morning Gallery: a light-filled four-bedroom garden residence built for family rhythm",
      excerpt:
        "Centered on an expansive oak-and-travertine kitchen gallery, Linden Garden House offers timeless proportion and calm indoor-outdoor flow on a 450 sqm lot.",
      theSpace: [
        "Linden Garden House replaces formal, rarely used rooms with one generous, sun-washed heart: a long kitchen and dining gallery framed by fluted timber cabinetry and uninterrupted garden glass.",
        "Upstairs, four well-proportioned bedrooms wrap a quiet family den, with generous cross-ventilation windows and deep window seats overlooking the enclave's tree canopy.",
      ],
      theSetting: [
        "Tucked along a peaceful inner lane of Veranda Grove, the home sits steps from the enclave's pocket park and morning walking trails.",
        "Offered unfurnished as a crisp architectural canvas ready for a family's own art, books, and heirloom furniture.",
      ],
      pullQuote:
        "Honest materials and generous morning light elevate everyday family rituals.",
    },
    amenities: [
      "Expansive Travertine & Oak Kitchen Gallery",
      "Covered Rear Lanai & Lawn Garden",
      "Ground-Floor Guest / Senior Suite",
      "Three-Car Shaded Garage",
      "Separate Utility, Laundry & Staff Quarters",
      "Acoustic Double-Glazed Windows",
      "Pre-Wired Fiber Mesh & Solar Inverter Ready",
    ],
    images: [
      {
        src: "/images/properties/villa-pool-terrace.jpg",
        alt: "Modern white architectural house with warm cedar roof soffits, sliding glass doors, palms, and lap pool terrace",
        caption:
          "Architectural Stock Visual (Photo by Avi Werde on Unsplash) — Sunlit rear facade with warm cedar overhangs opening onto the pool terrace.",
      },
      {
        src: "/images/properties/travertine-kitchen.jpg",
        alt: "Bright travertine island and solid oak dining room facing lush greenery",
        caption:
          "Concept Visual — The sunlit kitchen and dining gallery forming the heart of the residence.",
      },
      {
        src: "/images/properties/bedroom-minimal.jpg",
        alt: "Calm neutral bedroom with sheer curtains and natural timber finishes",
        caption:
          "Architectural Stock Visual (Photo by Le Quan on Unsplash) — Peaceful upper-level bedroom bathed in soft daylight.",
      },
      {
        src: "/images/properties/bath-spa-tub.jpg",
        alt: "Spa-inspired soaking tub with river pebbles and tropical palm foliage",
        caption:
          "Architectural Stock Visual (Photo by Jared Rice on Unsplash) — Calm stone soaking bath framed in natural greenery.",
      },
    ],
    advisor: {
      name: "Camille Soriano",
      role: "Principal Residential Advisor (Fictional)",
      email: "advisory@havenproperties.example",
      phone: "+63 (2) 8550 0194",
    },
  },
  {
    id: "hvn-006",
    slug: "meridian-executive-suite",
    title: "Meridian Executive Suite",
    mode: "rent",
    category: "penthouse",
    enclave: "Aurelia Skyline",
    region: "Metro Core",
    pricePhp: 210000,
    featured: true,
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      floorAreaSqm: 265,
      parkingSlots: 2,
      yearCompleted: 2025,
      furnishing: "Fully Furnished (Curated)",
      minimumLeaseMonths: 12,
    },
    story: {
      editorialHeadline:
        "Composed Living: a turnkey three-bedroom executive residence above Aurelia Skyline",
      excerpt:
        "Curated down to the linen drapery and sculptural ceramics, Meridian Executive Suite delivers immediate architectural calm for relocating principals and diplomats.",
      theSpace: [
        "Tailored specifically for discerning long-term tenants who refuse standard corporate condo interiors, Meridian Executive Suite pairs tailored neutral upholstery with travertine surfaces and warm oak floors.",
        "A quiet acoustic study sits adjacent to the corner living room, making early-morning international calls effortless while maintaining clean separation between work and rest.",
      ],
      theSetting: [
        "Set within the prime towers of Aurelia Skyline, tenants enjoy walking proximity to embassies, multinational offices, and specialty coffee and dining rooms.",
        "Association dues and preventive HVAC maintenance are seamlessly coordinated through Haven's Executive Relocation desk.",
      ],
      pullQuote:
        "A turnkey urban sanctuary with the quiet polish of a private residence.",
    },
    amenities: [
      "Curated Designer Furnishings & Custom Linens",
      "Dedicated Acoustic Home Office Alcove",
      "Corner Skyline Views with Motorized Blinds",
      "Fully Equipped European Appliance Kitchen",
      "Two Tandem Basement Parking Slots",
      "24/7 Concierge & Diplomatic-Grade Security",
      "Direct Access to Fitness Pavilion & Lap Pool",
    ],
    images: [
      {
        src: "/images/properties/meridian-suite.jpg",
        alt: "Minimalist furnished executive residence lounge with walnut cabinetry, sculptural shelving, and low-profile neutral seating",
        caption:
          "Architectural Stock Visual (Photo by Prydumano Design on Unsplash) — Turnkey reception lounge dressed in calm warm neutrals and walnut millwork.",
      },
      {
        src: "/images/properties/kitchen-walnut.jpg",
        alt: "Modern walnut wood kitchen island with tailored beige bar stools",
        caption:
          "Architectural Stock Visual (Photo by Alina Tramontana on Unsplash) — Turnkey walnut entertaining kitchen with upholstered island seating.",
      },
      {
        src: "/images/properties/bedroom-minimal.jpg",
        alt: "Minimalist executive primary bedroom dressed in warm neutral linen",
        caption:
          "Architectural Stock Visual (Photo by Le Quan on Unsplash) — Quiet primary suite engineered for restorative rest.",
      },
      {
        src: "/images/properties/bath-walnut-stone.jpg",
        alt: "Contemporary stone and floating walnut bathroom",
        caption:
          "Architectural Stock Visual (Photo by Mohammad Najjar on Unsplash) — En-suite stone bath with frameless glass shower.",
      },
    ],
    advisor: {
      name: "Beatrice Navarro",
      role: "Senior Urban Advisory Lead (Fictional)",
      email: "leasing@havenproperties.example",
      phone: "+63 (2) 8550 0195",
    },
  },
  {
    id: "hvn-007",
    slug: "acacia-terrace-residence",
    title: "Acacia Terrace Residence",
    mode: "rent",
    category: "residence",
    enclave: "Veranda Grove",
    region: "South Metro",
    pricePhp: 165000,
    featured: false,
    specs: {
      bedrooms: 3,
      bathrooms: 3.5,
      floorAreaSqm: 290,
      lotAreaSqm: 240,
      parkingSlots: 2,
      yearCompleted: 2024,
      furnishing: "Semi-Furnished",
      minimumLeaseMonths: 12,
    },
    story: {
      editorialHeadline:
        "Shaded Timber: an architectural three-bedroom garden lease in Veranda Grove",
      excerpt:
        "Rarely offered for long-term lease, Acacia Terrace Residence gives relocating families private garden space, shaded timber lounges, and gated village calm.",
      theSpace: [
        "Designed for tenants seeking the spaciousness of a landed house without the maintenance burden of an oversized estate, Acacia Terrace Residence flows effortlessly across 290 sqm of airy living space.",
        "Warm slatted timber screens shield the ground-level living area from afternoon glare while opening completely onto a landscaped pocket courtyard.",
      ],
      theSetting: [
        "Positioned inside Veranda Grove, families benefit from quiet tree-shaded streets, proximity to leading international schools, and attentive neighborhood security.",
        "Offered semi-furnished with full kitchen appliances, inverter air-conditioning throughout, and custom window treatments.",
      ],
      pullQuote:
        "Landed garden privacy paired with effortless turnkey leasing clarity.",
    },
    amenities: [
      "Private Landscaped Pocket Courtyard",
      "Inverter Multi-Split Air Conditioning Throughout",
      "Full Kitchen Appliances & Utility Laundry Room",
      "Covered Two-Car Carport",
      "Dedicated Staff Room with Private Bath",
      "Gated Enclave with 24/7 Roving Security",
    ],
    images: [
      {
        src: "/images/properties/acacia-terrace.jpg",
        alt: "Modern tropical residence exterior featuring deep cantilevered timber roof eaves, wood-framed sliding glass doors, natural stone cladding, and manicured garden lawn",
        caption:
          "Architectural Stock Visual (Photo by Alef Morais on Unsplash) — Deep timber eaves, stone masonry, and sliding glass opening onto a private lawn.",
      },
      {
        src: "/images/properties/kitchen-walnut.jpg",
        alt: "Warm walnut wood kitchen island and neutral dining counter",
        caption:
          "Architectural Stock Visual (Photo by Alina Tramontana on Unsplash) — Semi-furnished walnut kitchen island and casual breakfast bar.",
      },
      {
        src: "/images/properties/bedroom-warm.jpg",
        alt: "Warm timber and neutral linen master bedroom suite",
        caption:
          "Architectural Stock Visual (Photo by Clay Banks on Unsplash) — Primary bedroom suite overlooking village tree canopies.",
      },
      {
        src: "/images/properties/bath-spa-tub.jpg",
        alt: "Spa-inspired ceramic soaking tub with natural wood accents and tropical foliage",
        caption:
          "Architectural Stock Visual (Photo by Jared Rice on Unsplash) — Serene garden-inspired soaking bath.",
      },
    ],
    advisor: {
      name: "Camille Soriano",
      role: "Principal Residential Advisor (Fictional)",
      email: "leasing@havenproperties.example",
      phone: "+63 (2) 8550 0194",
    },
  },
  {
    id: "hvn-008",
    slug: "verbena-sky-loft",
    title: "Verbena Sky Loft",
    mode: "rent",
    category: "penthouse",
    enclave: "Aurelia Skyline",
    region: "Metro Core",
    pricePhp: 135000,
    featured: false,
    specs: {
      bedrooms: 2,
      bathrooms: 2.5,
      floorAreaSqm: 185,
      parkingSlots: 2,
      yearCompleted: 2025,
      furnishing: "Fully Furnished (Curated)",
      minimumLeaseMonths: 12,
    },
    story: {
      editorialHeadline:
        "Morning Travertine: a light-washed two-bedroom sky loft tailored for long stays",
      excerpt:
        "An understated 185 sqm loft residence pairing pale oak floors, calm limewash tones, and sweeping morning light for design-conscious executives.",
      theSpace: [
        "Verbena Sky Loft strips away visual noise in favor of tactile calm. Natural daylight pours across wide-plank flooring into an open living and dining volume anchored by a sculpted travertine island.",
        "Two generous bedrooms sit at opposite ends of the floor plate for maximum privacy—ideal for couples, solo principals with frequent guests, or an executive studio-residence lifestyle.",
      ],
      theSetting: [
        "Set high above Aurelia Skyline with eastern morning orientation, the loft stays naturally cool through the afternoon while capturing soft sunrise light over the horizon.",
        "Available for twelve- or twenty-four-month executive leases with two dedicated parking slots included.",
      ],
      pullQuote:
        "Measured simplicity and morning light in the center of the city.",
    },
    amenities: [
      "Fully Curated Minimalist Furniture Package",
      "Split-Wing Two-Bedroom Layout for Privacy",
      "East-Facing Morning Sun Orientation",
      "Two Dedicated Parking Slots Included",
      "High-Speed Fiber Ready & Smart Lock Entry",
      "Access to Sky Lounge & Wellness Studio",
    ],
    images: [
      {
        src: "/images/properties/lounge-sculptural.jpg",
        alt: "Sunlit minimalist loft living room with sculptural caramel leather seating, walnut coffee table, and black-framed windows",
        caption:
          "Architectural Stock Visual (Photo by Clay Banks on Unsplash) — Sun-washed main living salon dressed in sculptural leather and warm walnut.",
      },
      {
        src: "/images/properties/kitchen-stone.jpg",
        alt: "Minimalist loft kitchen with pale oak cabinetry and veined dark stone backsplash",
        caption:
          "Architectural Stock Visual (Photo by WE DO Interior Design & Fit Out on Unsplash) — Open architectural loft kitchen finished in pale oak and marble.",
      },
      {
        src: "/images/properties/highland-master-suite.jpg",
        alt: "Light-filled minimalist primary suite with warm neutral tones and expansive glass",
        caption:
          "Concept Visual — Calm, sunlit primary suite dressed in natural linen and timber.",
      },
      {
        src: "/images/properties/bath-walnut-stone.jpg",
        alt: "Minimalist stone-tile bathroom with floating walnut vanity",
        caption:
          "Architectural Stock Visual (Photo by Mohammad Najjar on Unsplash) — Stone-clad loft bathroom with walk-in glass enclosure.",
      },
    ],
    advisor: {
      name: "Beatrice Navarro",
      role: "Senior Urban Advisory Lead (Fictional)",
      email: "leasing@havenproperties.example",
      phone: "+63 (2) 8550 0195",
    },
  },
];
