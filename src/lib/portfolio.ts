export const projects = [
  {
    title: "Modern Kitchen Renovation",
    location: "Anaheim Hills, CA",
    city: "anaheim",
    tip: "Check the refrigerator door swing against the island before fixing cabinet widths.",
    category: "Kitchen",
    image: "/images/gallery-2.jpg",
    description:
      "Open racks and glass doors keep stemware within reach. Under-cabinet lighting picks out the diamond backsplash and illuminates the counter beside the refrigerator.",
  },
  {
    title: "Custom Living Room & Accent Wall",
    location: "Yorba Linda, CA",
    city: "yorba-linda",
    tip: "Mark the screen edges and cable locations before laying out the trim so the diagonal lines meet cleanly around the screen.",
    category: "Interior",
    image: "/images/gallery-10.jpg",
    description:
      "Diagonal wood trim frames the television. A single paint color across the wall and molding keeps the pattern subtle under the recessed lights.",
  },
  {
    title: "Stone and wood bathroom",
    location: "Irvine, CA",
    city: "irvine",
    tip: "Choose the sink and faucet together. The spout needs to clear the rim and reach into the basin.",
    category: "Bathroom",
    image: "/images/gallery-3.jpg",
    description:
      "Two vessel sinks share a long wood vanity. Wall-mounted fixtures free up space on the dark counter and leave the textured wall visible between the mirrors.",
  },
  {
    title: "Custom Built-In & LED Shelving",
    location: "Anaheim, CA",
    city: "anaheim",
    tip: "Plan where to conceal wiring and how to reach the lighting driver for service.",
    category: "Interior",
    image: "/images/gallery-6.jpg",
    description:
      "A tall, narrow recess became a series of display shelves. Integrated lights follow the edges of the opening, so objects on the lower shelves stay visible.",
  },
  {
    title: "Bath and shower remodel",
    location: "Fullerton, CA",
    city: "fullerton",
    tip: "Allow room to clean behind a freestanding tub and check the reach of the filler.",
    category: "Bathroom",
    image: "/images/gallery-4.jpg",
    description:
      "A freestanding tub sits beside the tiled shower. A niche holds bath products within reach, keeping the rim of the tub clear.",
  },
  {
    title: "Open Concept Kitchen Remodel",
    location: "Garden Grove, CA",
    city: "garden-grove",
    tip: "Test the walking route with the chairs pulled out before settling on a table size.",
    category: "Kitchen",
    image: "/images/gallery-8.jpg",
    description:
      "Matching white cabinets extend into the dining area. The chandelier centers the table while leaving an open route to the front door.",
  },
];

export function projectId(p: (typeof projects)[number]) {
  return p.city + "-" + p.category.toLowerCase();
}
