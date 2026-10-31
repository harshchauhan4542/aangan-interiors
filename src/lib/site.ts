// All studio copy lives here so the site can be re-branded for any practice from one file.

export const SITE = {
  name: "Aangan Interiors",
  short: "Aangan",
  tagline: "Interior design & turnkey build",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aangan-interiors.example").replace(/\/$/, ""),
  description:
    "Aangan Interiors is a Mumbai interior design and turnkey build studio. Full-home interiors, modular kitchens, wardrobes and workplaces across Mumbai, Pune, Bengaluru and Goa since 2011.",
  founded: 2011,
  cities: ["Mumbai", "Thane", "Navi Mumbai", "Pune", "Bengaluru", "Hyderabad", "Goa", "Alibaug"],
};

export const STATS = [
  { value: 15, suffix: "", label: "Years designing homes" },
  { value: 650, suffix: "+", label: "Homes & offices delivered" },
  { value: 12, suffix: " lakh", label: "Square feet completed" },
  { value: 4.9, suffix: "★", label: "Average of 480 Google reviews", decimals: 1 },
];

export const SERVICES = [
  { slug: "full-home", title: "Full home interiors", image: "walnutLiving", text: "Design and build for the whole home, from civil changes and false ceilings to the last cushion. One team, one quote, one handover." },
  { slug: "modular-kitchens", title: "Modular kitchens", image: "greenKitchen", text: "Factory-finished kitchens in BWP plywood with soft-close hardware, quartz counters and layouts planned around Indian cooking." },
  { slug: "wardrobes", title: "Wardrobes & storage", image: "caneConsole", text: "Sliding and hinged wardrobes, lofts, crockery units and shoe racks that use every inch of a Mumbai floor plan." },
  { slug: "living-dining", title: "Living & dining", image: "archLiving", text: "TV walls, panelling, dining layouts and lighting that make the room where the family gathers feel generous." },
  { slug: "bedrooms", title: "Bedrooms & kids' rooms", image: "chandelierBedroom", text: "Upholstered beds, study corners and quiet colour palettes, with storage built in rather than added on." },
  { slug: "pooja-units", title: "Pooja units & mandirs", image: "litDiya", text: "Vastu-aligned mandirs in teak, marble and brass with jaali backlighting, bells and hidden storage for puja samagri." },
  { slug: "bathrooms", title: "Bathrooms", image: "stoneBath", text: "Waterproofed, re-plumbed and finished in stone or large-format tiles, with wet and dry zones done properly." },
  { slug: "renovation", title: "Renovation & remodelling", image: "sunroom", text: "Breaking walls, re-plumbing, new floors and windows for older homes and bungalows, with structural checks before we start." },
  { slug: "workplaces", title: "Offices & commercial", image: "officeWhite", text: "Workplaces, clinics, cafés and boutique stays, delivered on programme with weekend and night shifts when needed." },
];

export const WHY = [
  { title: "10-year warranty", text: "On all modular kitchens and wardrobes made in our own factory, in writing." },
  { title: "45-day modular delivery", text: "Kitchens and wardrobes installed within 45 days of design sign-off." },
  { title: "Fixed, itemised quote", text: "Every board, fitting and finish listed. The number you approve is the number you pay." },
  { title: "146 quality checks", text: "From board moisture to hinge alignment, checked before anything leaves the factory." },
  { title: "One project manager", text: "A single point of contact, weekly site photos and a WhatsApp group for your home." },
  { title: "Vastu-aware planning", text: "Kitchen, pooja and bedroom placement planned with Vastu in mind, without compromising the design." },
];

export const PROCESS = [
  { title: "Free consultation", text: "Meet a designer at our studio, your site or on a video call. We listen to how your family lives and share a ballpark budget.", time: "Day 1" },
  { title: "Site measurement & concept", text: "Our team measures every wall and service point. You receive a layout and a mood board within a week.", time: "Week 1" },
  { title: "3D design & fixed quote", text: "Photo-real 3D views of every room, with a fixed and itemised quote. Change anything until it feels right.", time: "Weeks 2–4" },
  { title: "Booking & production", text: "Book with 10%. Modular furniture goes into production at our Bhiwandi factory while civil work begins on site.", time: "Weeks 4–8" },
  { title: "Execution on site", text: "A project manager runs the site daily: electrical, ceilings, painting, installation. Weekly progress on WhatsApp.", time: "Weeks 6–14" },
  { title: "Handover & styling", text: "Deep cleaning, styling with art and soft furnishings, a snag walk-through and your warranty file.", time: "Move-in day" },
];

export const PACKAGES = [
  {
    name: "Essential",
    rate: 1500,
    for: "First homes and rentals",
    items: ["Modular kitchen & wardrobes", "BWP plywood with laminate finish", "Branded soft-close hardware", "Painting & basic false ceiling", "5-year warranty"],
  },
  {
    name: "Signature",
    rate: 2600,
    for: "Most families choose this",
    featured: true,
    items: ["Everything in Essential", "Acrylic, PU or veneer finishes", "Feature walls, panelling & lighting design", "Pooja unit & TV unit", "Loose furniture sourcing", "10-year warranty"],
  },
  {
    name: "Luxe",
    rate: 4500,
    for: "Villas, penthouses, bungalows",
    items: ["Everything in Signature", "Imported stone, veneers & fittings", "Custom furniture made in-house", "Home automation & lighting scenes", "Art curation & styling", "Dedicated design principal"],
  },
];

export const HOME_TYPES = [
  { label: "1 BHK", area: 550 },
  { label: "2 BHK", area: 900 },
  { label: "3 BHK", area: 1400 },
  { label: "4 BHK", area: 2200 },
  { label: "Villa", area: 3800 },
];

export const SCOPES = [
  { label: "Full home", factor: 1 },
  { label: "Kitchen & wardrobes", factor: 0.45 },
  { label: "Renovation refresh", factor: 0.6 },
];

export const TESTIMONIALS = [
  { name: "Priya & Rohan Mehta", place: "3 BHK, Koregaon Park, Pune", quote: "They delivered exactly what the 3D showed, down to the handle colour. The WhatsApp updates meant we never had to chase anyone, even while we were in Dubai." },
  { name: "Sharda Gupta", place: "4 BHK, Malabar Hill, Mumbai", quote: "Excellent team with ideas we would never have thought of. The pooja room with the jaali backlight is the first thing every guest asks about." },
  { name: "Anil Shetty", place: "Fintech office, BKC", quote: "Twelve thousand square feet delivered in ten weeks with night shifts so our old floor kept running. On time and on the quoted number." },
  { name: "Neha Kapoor", place: "2 BHK, Powai, Mumbai", quote: "A small flat that now feels twice the size. The storage planning in the kitchen and wardrobes is genuinely clever." },
  { name: "Vikram & Ananya Rao", place: "Villa, Whitefield, Bengaluru", quote: "Managing a villa build from Mumbai sounded risky. Their project manager made it calm. Ten out of ten for the finishing." },
];

export const FAQS = [
  { q: "How much do interiors cost for a 2 BHK or 3 BHK in Mumbai?", a: "Most 2 BHK homes with us fall between ₹12 and ₹22 lakh, and 3 BHK homes between ₹20 and ₹40 lakh, depending on finishes and how much civil work is involved. Use the estimator above for a quick range; your designer gives a fixed, itemised quote after measuring the site." },
  { q: "Do you handle civil work, electrical and plumbing as well?", a: "Yes. We are a turnkey studio, so demolition, masonry, waterproofing, electrical, plumbing, false ceilings, flooring and painting are all done by our own supervised teams under one contract." },
  { q: "How long does a full home take?", a: "A typical 3 BHK takes 10 to 14 weeks from design sign-off. Modular kitchens and wardrobes are installed within 45 days. Villas and bungalows usually take four to six months." },
  { q: "Do you make your own furniture?", a: "Modular kitchens, wardrobes and most built-in furniture are made at our factory in Bhiwandi, which is how we control quality and offer a 10-year warranty. Loose furniture is custom-made or sourced from trusted makers." },
  { q: "Can you work on homes outside Mumbai?", a: "We work regularly in Thane, Navi Mumbai, Pune, Bengaluru, Hyderabad, Goa and Alibaug. For projects elsewhere in India we take on villas and larger homes." },
  { q: "Do you follow Vastu?", a: "If it matters to you, yes. We plan kitchen, pooja, entrance and bedroom positions with Vastu in mind, and suggest design remedies where the layout cannot change." },
  { q: "How do payments work?", a: "10% to book, 50% when production starts, 35% on installation and 5% at handover. Every payment is tied to a visible milestone on site." },
];

export const CRAFT = [
  { title: "Jaali & carving", image: "carvedDoor", text: "Teak doors, jaali screens and mandir backs carved by craftsmen from Saharanpur and Chettinad." },
  { title: "Terrazzo & stone", image: "terrazzo", text: "Cast-in-situ terrazzo, Kota and Jaisalmer stone, laid the old way and polished on site." },
  { title: "Block print & textile", image: "blockPrint", text: "Upholstery, curtains and cushions in hand block-printed cotton and silk from Jaipur and Bagru." },
  { title: "Mirror work & brass", image: "mirrorWork", text: "Thikri mirror inlay, hand-beaten brass and bell-metal accents for mandirs, bars and entrances." },
];

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const KITCHEN_COLLECTIONS = [
  {
    name: "Heritage Shaker",
    image: "greenKitchen",
    layout: "U-shaped or parallel",
    features: ["Forest-green shaker shutters", "Brass cup pulls & knobs", "Open teak shelves", "White subway tile backsplash"],
  },
  {
    name: "Warm Minimal",
    image: "oakKitchen",
    layout: "Island or L-shaped",
    features: ["Oak veneer tall units", "Quartz waterfall island", "Handle-less push-to-open drawers", "Black pendant lighting"],
  },
  {
    name: "Urban Compact",
    image: "whiteKitchen",
    layout: "L-shaped or galley",
    features: ["Matte white acrylic shutters", "Tall pantry with pull-outs", "Breakfast counter", "Corner carousel storage"],
  },
  {
    name: "The Cook's Kitchen",
    image: "lifestyleKitchen",
    layout: "Wet & dry kitchen split",
    features: ["Granite or marble counters", "Chimney sized for tadka and frying", "Separate wet kitchen for heavy cooking", "Masala drawers within arm's reach"],
  },
];

/** What each service includes, shown on the services page. */
export const SERVICE_DETAILS: Record<string, { includes: string[]; from: string }> = {
  "full-home": { from: "₹8 lakh for a 1 BHK", includes: ["Space planning & 3D design of every room", "Civil, electrical & plumbing changes", "False ceilings, lighting & painting", "All modular & custom furniture", "Soft furnishings, décor & styling"] },
  "modular-kitchens": { from: "₹2.4 lakh", includes: ["L, U, parallel, island or galley layouts", "BWP plywood carcass, 10-year warranty", "Quartz, granite or marble counters", "Tall units, pull-outs & corner solutions", "Chimney, hob & sink integration"] },
  wardrobes: { from: "₹1,450 per sq ft", includes: ["Sliding, hinged or walk-in wardrobes", "Lofts and overhead storage", "Internal drawers, trouser racks & lighting", "Laminate, acrylic, glass or veneer shutters", "Crockery units & shoe racks"] },
  "living-dining": { from: "₹3.5 lakh", includes: ["TV and media walls", "Wall panelling & feature walls", "Dining layouts & crockery displays", "Lighting design & dimming scenes", "Sofa, rug & art sourcing"] },
  bedrooms: { from: "₹2.8 lakh", includes: ["Upholstered beds with storage", "Wardrobes & dressers", "Study and work-from-home corners", "Kids' rooms that grow with them", "Blackout curtains & bedside lighting"] },
  "pooja-units": { from: "₹75,000", includes: ["Vastu-aligned placement", "Teak, marble or Corian mandirs", "Backlit CNC or hand-carved jaali", "Bells, diya shelves & hidden storage", "Wall-mounted units for compact homes"] },
  bathrooms: { from: "₹1.8 lakh", includes: ["Full waterproofing & re-plumbing", "Wet and dry zone separation", "Stone, large-format tile or microcement", "Vanities, mirrors & niches", "Concealed cisterns & premium fittings"] },
  renovation: { from: "₹1,200 per sq ft", includes: ["Structural survey before work begins", "Wall removal & new layouts", "Re-wiring and re-plumbing", "New flooring, windows & doors", "Society permissions & debris removal"] },
  workplaces: { from: "₹2,200 per sq ft", includes: ["Workplace strategy & space planning", "Meeting rooms, cabins & pantries", "Acoustics, data & HVAC coordination", "Night and weekend execution", "Brand graphics & signage"] },
};
