export type Article = {
  slug: string;
  title: string;
  category: string;
  minutes: number;
  date: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "false-ceilings-when-they-help",
    title: "False ceilings: when they help, and when to skip them",
    category: "Planning",
    minutes: 5,
    date: "2026-09-18",
    image: "clerestoryLiving",
    excerpt: "Almost every new home in Mumbai gets a false ceiling. Here is how to decide whether yours needs one, and how much of it.",
    sections: [
      {
        heading: "What a false ceiling actually does",
        body: [
          "A gypsum false ceiling hides beams, AC piping and wiring, and gives you a place to recess lights. In a builder flat with exposed beams and surface conduits, it is often the cheapest way to make a room look finished.",
          "It also costs height. A typical ceiling drops 4 to 6 inches, and in a Mumbai apartment with a 9-foot slab that can make a room feel lower than it is.",
        ],
      },
      {
        heading: "Our rule of thumb",
        body: [
          "We use a peripheral or cove ceiling around the edge of the living room to carry lights and hide the AC, and keep the centre at full height. Bedrooms often need only a small drop above the wardrobe and bed.",
          "Bathrooms and kitchens get moisture-resistant boards or a grid ceiling so you can reach plumbing and the chimney duct later.",
        ],
      },
      {
        heading: "When to skip it",
        body: [
          "If your slab is already clean and the AC is ducted, skip it. Track lights and surface spots can give the same effect with no loss of height and a lower bill.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-chimney-for-indian-cooking",
    title: "Choosing a kitchen chimney for Indian cooking",
    category: "Kitchens",
    minutes: 6,
    date: "2026-08-30",
    image: "lifestyleKitchen",
    excerpt: "Tadka, deep frying and long simmering produce far more oil and smoke than most chimneys are rated for. Here is what to look for.",
    sections: [
      {
        heading: "Suction comes first",
        body: [
          "For a typical Indian kitchen we recommend at least 1,200 m³/hr of suction, and 1,400 or more if you fry often or the hob is a 4-burner. Undersized chimneys are the most common complaint we hear about kitchens done elsewhere.",
        ],
      },
      {
        heading: "Filterless or baffle?",
        body: [
          "Filterless chimneys with auto-clean are easy to live with and quieter. Baffle filters are cheaper and handle heavy oil well, but need washing every two to three weeks.",
        ],
      },
      {
        heading: "Plan the duct before the cabinets",
        body: [
          "The duct should be as short and straight as possible, with no more than two bends, and exit through an outer wall. We fix the chimney position at the layout stage so the wall cabinets are built around it, not cut to fit later.",
        ],
      },
    ],
  },
  {
    slug: "wardrobe-lighting-led-strips",
    title: "Wardrobe lighting: where LED strips actually belong",
    category: "Bedrooms",
    minutes: 4,
    date: "2026-08-02",
    image: "tuftedBedroom",
    excerpt: "Good wardrobe lighting makes clothes easier to find and a room feel more expensive. Bad lighting just shows dust.",
    sections: [
      {
        heading: "Light the front edge, not the back",
        body: [
          "Profile LEDs along the inside front edge of each shelf throw light onto the clothes. Strips on the back panel mostly light the wall and create glare.",
        ],
      },
      {
        heading: "Use sensors",
        body: [
          "Door-activated or motion sensors mean the lights only run when the shutter is open, which protects fabrics and saves power. Choose a warm 3000K colour so clothes look true.",
        ],
      },
      {
        heading: "Glass shutters need care",
        body: [
          "If you choose tinted glass shutters, keep inside lighting dimmable. A brightly lit wardrobe behind glass can dominate a bedroom at night.",
        ],
      },
    ],
  },
  {
    slug: "vastu-basics-for-apartments",
    title: "Vastu basics for apartment interiors",
    category: "Vastu",
    minutes: 5,
    date: "2026-07-14",
    image: "litDiya",
    excerpt: "You cannot move the walls in a high-rise, but you can still plan the kitchen, pooja and bedrooms with Vastu in mind.",
    sections: [
      {
        heading: "Pooja unit",
        body: [
          "The north-east corner is preferred for the mandir. Where that is not possible, we place it on an east or north wall so that you face east or north while praying.",
        ],
      },
      {
        heading: "Kitchen",
        body: [
          "If the kitchen is already in the south-east, plan the hob on that side so the cook faces east. In other positions, we adjust the hob and sink placement rather than the room.",
        ],
      },
      {
        heading: "Bedrooms and remedies",
        body: [
          "The master bed is usually best with the head to the south or west. Where layouts are fixed, colour, lighting and mirror placement can help, and we always discuss these with you before the design is final.",
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
