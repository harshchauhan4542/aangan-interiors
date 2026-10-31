export type ProjectType = "Apartments" | "Villas & Bungalows" | "Offices" | "Hospitality";

export type Project = {
  slug: string;
  title: string;
  type: ProjectType;
  city: string;
  locality: string;
  config: string;
  area: string;
  duration: string;
  budget: string;
  year: number;
  hero: string;
  gallery: string[];
  summary: string;
  story: string[];
  brief: string;
  highlights: string[];
  materials: string[];
  review?: { name: string; quote: string };
};

export const PROJECT_TYPES: ProjectType[] = ["Apartments", "Villas & Bungalows", "Offices", "Hospitality"];

export const projects: Project[] = [
  {
    slug: "malabar-hill-sea-view-residence",
    title: "Sea View Residence",
    type: "Apartments",
    city: "Mumbai",
    locality: "Malabar Hill",
    config: "4 BHK",
    area: "3,200 sq ft",
    duration: "5 months",
    budget: "₹1.1 Cr",
    year: 2025,
    hero: "archLiving",
    gallery: ["velvetDining", "chandelierBedroom", "oakKitchen", "stoneBath"],
    summary: "A sea-facing family home of tall arches, emerald velvet and soft brass.",
    brief: "Three generations under one roof: grandparents who wanted a proper mandir, parents who entertain every weekend, and two teenagers who wanted doors that close.",
    story: [
      "We opened two small rooms into one double-height living space and framed the Arabian Sea with arched windows, so the view is the first thing you see from the front door.",
      "The dining room seats ten around Statuario marble under a globe chandelier. Behind a fluted teak wall sits a Vastu-aligned mandir with a backlit jaali and brass bells.",
    ],
    highlights: ["Double-height arched living room", "Ten-seater marble dining", "Backlit teak jaali mandir", "Three ensuite bedrooms"],
    materials: ["Statuario marble", "Fluted teak veneer", "Emerald cotton velvet", "Antique brass hardware"],
    review: { name: "Sharda Gupta", quote: "The pooja room with the jaali backlight is the first thing every guest asks about." },
  },
  {
    slug: "whitefield-lakeside-villa",
    title: "Lakeside Villa",
    type: "Villas & Bungalows",
    city: "Bengaluru",
    locality: "Whitefield",
    config: "5 BHK villa",
    area: "6,500 sq ft",
    duration: "7 months",
    budget: "₹2.4 Cr",
    year: 2024,
    hero: "villaDusk",
    gallery: ["walnutLiving", "stairHall", "poolStair", "tuftedBedroom"],
    summary: "Timber, glass and a floating stair, designed for evenings on the lake.",
    brief: "A couple relocating from Singapore wanted a villa that felt calm and modern, with space for parents to visit for months at a time.",
    story: [
      "The ground floor is one long room: living, dining and kitchen open to the garden through full-height glazing, held together by a single wall of walnut panelling.",
      "A floating timber stair rises beside the pool deck. Upstairs, each bedroom has its own balcony and the parents' suite is on the ground floor for easy access.",
    ],
    highlights: ["Walnut feature wall across 14 metres", "Floating stair beside the pool", "Ground-floor parents' suite", "Home automation throughout"],
    materials: ["American walnut", "Kota stone", "Fluted glass", "Microcement"],
    review: { name: "Vikram & Ananya Rao", quote: "Their project manager made a villa build from another city feel calm." },
  },
  {
    slug: "bandra-gallery-penthouse",
    title: "Gallery Penthouse",
    type: "Apartments",
    city: "Mumbai",
    locality: "Bandra West",
    config: "3 BHK penthouse",
    area: "2,400 sq ft",
    duration: "4 months",
    budget: "₹78 L",
    year: 2025,
    hero: "artLiving",
    gallery: ["caneConsole", "greenKitchen", "greyBath"],
    summary: "Deep olive walls and a working art collection for a film producer.",
    brief: "A collector's home where the walls had to work as a gallery and the kitchen as a set for weekend cooking with friends.",
    story: [
      "We painted the living room deep olive so ink drawings and photographs read clearly, and lit every wall with adjustable track spots.",
      "The kitchen is in forest-green shaker cabinets with brass pulls. Cane-fronted consoles in the hallway hide the bar and the record collection.",
    ],
    highlights: ["Gallery lighting on every wall", "Forest-green shaker kitchen", "Hidden bar in cane consoles", "Terrace with outdoor kitchen"],
    materials: ["Lime-wash paint", "Cane and oak", "Green shaker shutters", "Grey Kota stone"],
  },
  {
    slug: "koregaon-park-family-home",
    title: "Koregaon Park Family Home",
    type: "Apartments",
    city: "Pune",
    locality: "Koregaon Park",
    config: "3 BHK",
    area: "1,850 sq ft",
    duration: "12 weeks",
    budget: "₹38 L",
    year: 2025,
    hero: "mirrorLiving",
    gallery: ["orangeBedroom", "whiteKitchen", "brightLiving"],
    summary: "Curves, cream boucle and a kitchen built for two cooks.",
    brief: "A young family with a toddler wanted soft edges, washable fabrics and a kitchen where both parents could cook at once.",
    story: [
      "Every corner in the living room is rounded, from the boucle sofa to the marble coffee table, and the rugs are washable.",
      "The parallel kitchen gives each cook a full run of counter, with a breakfast ledge for the morning rush.",
    ],
    highlights: ["Rounded, child-safe furniture", "Parallel kitchen with breakfast ledge", "Kids' room that grows to age 12", "Delivered in 12 weeks"],
    materials: ["Performance boucle", "Acrylic shutters", "Engineered oak", "Quartz counters"],
    review: { name: "Priya & Rohan Mehta", quote: "They delivered exactly what the 3D showed, down to the handle colour." },
  },
  {
    slug: "juhu-poolside-bungalow",
    title: "Poolside Bungalow",
    type: "Villas & Bungalows",
    city: "Mumbai",
    locality: "Juhu",
    config: "6 BHK bungalow",
    area: "8,000 sq ft",
    duration: "9 months",
    budget: "₹3.6 Cr",
    year: 2024,
    hero: "poolVilla",
    gallery: ["clerestoryLiving", "greySofa", "whiteBath", "sunroom"],
    summary: "A 1970s bungalow rebuilt around light, a pool and a garden.",
    brief: "Rebuild a family bungalow without losing the mango tree, the garden, or the feeling of the house the owners grew up in.",
    story: [
      "We kept the original plinth and the mango tree, and rebuilt the house around a long pool with a timber-lined overhang for shade.",
      "Inside, a ribbon window runs the length of the family room. A glazed sunroom opens onto the garden for morning tea.",
    ],
    highlights: ["Original mango tree preserved", "25-metre lap pool", "Glazed garden sunroom", "Six ensuite bedrooms"],
    materials: ["Teak overhang", "White lime plaster", "Jaisalmer stone", "Oak floors"],
  },
  {
    slug: "powai-compact-2bhk",
    title: "Compact 2 BHK",
    type: "Apartments",
    city: "Mumbai",
    locality: "Powai",
    config: "2 BHK",
    area: "950 sq ft",
    duration: "10 weeks",
    budget: "₹16 L",
    year: 2025,
    hero: "leatherLiving",
    gallery: ["greyBedroom", "lifestyleKitchen", "roundTableLiving"],
    summary: "A first home that feels twice its size, on a sensible budget.",
    brief: "A working couple's first home: maximum storage, a proper work-from-home corner and nothing that looks cheap.",
    story: [
      "Floor-to-ceiling wardrobes with lofts take care of storage, and a fold-down desk in the second bedroom becomes the office on weekdays.",
      "A cognac leather sofa and a gallery wall of family photographs give the living room character without stretching the budget.",
    ],
    highlights: ["40% more storage than the builder plan", "Fold-down home office", "L-shaped kitchen with tall pantry", "Delivered in 10 weeks"],
    materials: ["BWP plywood", "Matte laminate", "Quartz counters", "Brushed steel hardware"],
    review: { name: "Neha Kapoor", quote: "A small flat that now feels twice the size." },
  },
  {
    slug: "bkc-fintech-office",
    title: "Fintech Headquarters",
    type: "Offices",
    city: "Mumbai",
    locality: "Bandra Kurla Complex",
    config: "180 seats",
    area: "12,000 sq ft",
    duration: "10 weeks",
    budget: "₹2.2 Cr",
    year: 2024,
    hero: "officeWhite",
    gallery: ["officeLounge", "officeCorridor", "officeDesk"],
    summary: "A bright, flexible workplace delivered in ten weeks with night shifts.",
    brief: "Consolidate two floors into one, keep the old office running during the build, and make people want to come in on Mondays.",
    story: [
      "Meeting rooms line the core so every desk gets daylight. A lounge with sculptural chairs doubles as the town-hall space on Fridays.",
      "We built in night shifts and weekend crews so the team moved in on a Monday without losing a working day.",
    ],
    highlights: ["180 workstations, 14 meeting rooms", "Town-hall lounge", "Night-shift execution", "Handed over in 10 weeks"],
    materials: ["Acoustic panelling", "Polished concrete", "Carpet tile", "Powder-coated steel"],
    review: { name: "Anil Shetty", quote: "On time and on the quoted number." },
  },
  {
    slug: "assagao-boutique-stay",
    title: "Casa Moro Boutique Stay",
    type: "Hospitality",
    city: "Goa",
    locality: "Assagao",
    config: "12 keys",
    area: "9,500 sq ft",
    duration: "6 months",
    budget: "₹2.8 Cr",
    year: 2023,
    hero: "resortCourt",
    gallery: ["hotelRoom", "warmDining", "poolDeck"],
    summary: "A twelve-room stay around a whitewashed courtyard and pool.",
    brief: "Turn an old Portuguese family house into a boutique stay that photographs beautifully and survives the monsoon.",
    story: [
      "The rooms surround a whitewashed courtyard with palms and a reflecting pool. Each has a low timber bench, sheer curtains and a view of the trees.",
      "The restaurant is lit low and warm for long dinners, and every finish was chosen to handle salt air and four months of rain.",
    ],
    highlights: ["12 guest rooms", "Courtyard pool & deck", "Restaurant & bar", "Monsoon-proof detailing"],
    materials: ["Lime plaster", "Laterite stone", "Teak", "Handmade Goan tiles"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
