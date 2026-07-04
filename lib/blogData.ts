export interface BlogPost {
  category: string;
  date: string;
  title: string;
  description: string;
  slug: string;
  image: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    category: "Garment Care",
    date: "June 25, 2026",
    title: "Emergency guide to removing red wine spots from white shirts",
    description: "Spills occur, but red wine blemishes don't have to ruin your garments. Learn our rapid action plan.",
    slug: "remove-wine-stains",
    image: "/service1.png",
    content: [
      "Spilling a glass of red wine on a clean white shirt can feel like a disaster. The dark pigments in red wine quickly latch onto organic fibers such as cotton and linen. However, if you act immediately and follow the correct procedures, you can dissolve and lift even the toughest stains.",
      "The most important rule in stain removal: never scrub the spot! Scrubbing embeds the pigment deeper into the fabric weaves, making extraction extremely difficult. Instead, blot the liquid gently with a dry, clean paper towel. Sprinkle a liberal amount of salt or baking soda onto the damp area to absorb the moisture.",
      "After blotting, apply a solution of hydrogen peroxide and gentle dish soap. Let it set on the stain for about 10 minutes, then rinse thoroughly with cool water. Keep hot water away from the spot, as heat permanently locks in the stain. Clean as usual, checking that the stain has completely disappeared before machine drying."
    ]
  },
  {
    category: "Appliance Care",
    date: "June 21, 2026",
    title: "Five quick routines to prolong your washer's operational life",
    description: "Prevent high repair costs and maintain appliance performance with simple monthly checks.",
    slug: "extend-washing-machine-lifespan",
    image: "/service2.png",
    content: [
      "Your washer works hard to keep your laundry fresh, but it requires regular upkeep to operate at peak efficiency. Mildew, lint, and hard water minerals can collect over time, leading to foul odors and eventual mechanical failures.",
      "Here are five basic routines to keep your appliance running smoothly: first, leave the loader door open after each cycle to dry out the drum. Second, clean the rubber door seal to wipe away soap residue. Third, run a hot cleaning cycle with vinegar or commercial washer cleaner once a month.",
      "Fourth, avoid packing the drum too tightly, which strains the drum motor. Fifth, inspect water hookup hoses for cracks and replace them every few years to avoid home flooding."
    ]
  },
  {
    category: "Green Wash",
    date: "June 18, 2026",
    title: "How cold wash cycles can lower your utility bills and protect fabrics",
    description: "Cold cycles protect delicate fibers, halt color bleeding, and reduce power bills. Read the benefits here.",
    slug: "cold-water-washing-budget",
    image: "/service3.png",
    content: [
      "While washing with hot water was once standard, modern detergents and washers work exceptionally well at lower temperatures. Making the switch to cold water washes is a simple and effective way to save money on energy.",
      "Nearly 90% of the energy consumed during a laundry cycle goes solely toward heating the water. By opting for cold wash cycles, you significantly lower your utility bills and carbon footprint at home.",
      "Additionally, cold water is far gentler on delicate textiles. It keeps garments from shrinking, prevents color running, and protects synthetic elastic fibers from breaking down, ensuring your wardrobe lasts longer."
    ]
  }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}
