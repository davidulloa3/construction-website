import type { Study } from "./caseStudies";

export const additionalStudies: Study[] = [
  {
    slug: "anaheim-tub-shower",
    approved: true,
    status: "Completed",
    city: "anaheim",
    location: "Anaheim, CA",
    category: "Bathrooms",
    title: "Anaheim bathroom remodel with a tiled tub surround",
    description:
      "See how a high window, a divided shower niche and a handheld shower fit together around a white alcove tub in Anaheim.",
    overview:
      "A narrow band of daylight crosses the full width of the tub. Below it, broad courses of warm tile wrap around the alcove, with storage recessed into the wall opposite the showerhead.",
    cover: {
      file: "anaheim-tiled-tub-and-shower",
      width: 1413,
      height: 2200,
      alt: "White alcove tub with a high window, recessed shelf and handheld shower in Anaheim",
      caption: "The finished tub surround.",
    },
    finishes: [
      {
        file: "wall-tile",
        name: "Wall tile",
        detail: "Warm, finely textured surface",
      },
      {
        file: "niche-trim",
        name: "Niche",
        detail: "Slim trim around the shelf",
      },
      {
        file: "tub-rim",
        name: "Bathtub",
        detail: "Glossy white rim",
      },
      {
        file: "shower-head",
        name: "Hand shower",
        detail: "Warm metallic finish",
      },
    ],
    completed: {
      title: "Three walls around the tub",
      text: "The window, recess and shower fittings each interrupt the tile pattern. The view from the front shows where the horizontal joints meet at the corners. Inside the niche, a low shelf leaves a taller opening above for bottles.",
      images: [
        {
          file: "tub-under-high-window",
          width: 1235,
          height: 1900,
          alt: "Front view of the bathtub and staggered rectangular wall tile",
          caption: "A narrow course of tile runs beneath the window.",
        },
        {
          file: "recessed-shower-shelf",
          width: 1230,
          height: 1900,
          alt: "Close view of the tiled niche with two unequal compartments",
          caption: "The divider sits close to the base of the recess.",
        },
        {
          file: "handheld-shower-fixture",
          width: 1627,
          height: 1900,
          alt: "Handheld shower in a wall bracket with a flexible hose",
          caption: "The hand shower lifts out of its angled bracket.",
        },
      ],
    },
  },
  {
    slug: "waterfall-island-kitchen",
    approved: true,
    status: "Completed",
    city: "anaheim",
    location: "Anaheim, CA",
    category: "Kitchens",
    title: "Anaheim kitchen remodel with a waterfall island",
    description:
      "Compare the original Anaheim kitchen, the island design rendering and the finished space with counter seating, woven lighting and tall pantry cabinets.",
    overview:
      "From the dining area, the first thing in view is the veined end of the island. The counter turns down to the floor here, framing a row of stools on one side and the sink on the other.",
    cover: {
      file: "waterfall-kitchen-island",
      width: 1693,
      height: 2200,
      alt: "Veined waterfall island with a wood-tone base, stools and woven pendant in Anaheim",
      caption: "The island from the dining side.",
    },
    finishes: [
      {
        file: "counter-pattern",
        name: "Countertop",
        detail: "Fine gray veining",
      },
      {
        file: "island-base",
        name: "Island cabinetry",
        detail: "Vertical wood grain",
      },
      {
        file: "pantry-pulls",
        name: "Tall cabinets",
        detail: "Dark bar pulls",
      },
      {
        file: "pendant-shade",
        name: "Pendant",
        detail: "Open woven shade",
      },
    ],
    existing: {
      title: "The original breakfast counter",
      text: "The original counter projected toward the dining table. Both the stools and the dining chairs opened into the same stretch of floor, making clearance behind the seating an important dimension for the new island.",
      images: [
        {
          file: "original-kitchen-and-dining-area",
          width: 1112,
          height: 937,
          alt: "Original kitchen with a speckled counter, dark stools and adjacent dining set",
          caption: "Before the remodel, the stools faced the cooking wall.",
        },
      ],
    },
    design: {
      title: "An island open to the room",
      text: "The rendering places the sink across from the cooking wall and shows a wood-tone end panel. In the finished kitchen, the counter continues down that end of the island.",
      images: [
        {
          file: "proposed-kitchen-island-rendering",
          width: 2100,
          height: 804,
          alt: "Proposed rendering of an island with a wood-tone end and sink facing the dining area",
          caption:
            "Proposed design rendering showing the original island concept.",
        },
      ],
    },
    completed: {
      title: "From the sink to the pantry",
      text: "The faucet and pendant lights mark the work surface. Beyond them, the refrigerator sits within a continuous run of tall white cabinetry. The outlet on the island shows how a small fitting meets the patterned end panel.",
      images: [
        {
          file: "island-sink-and-pendants",
          width: 1563,
          height: 1900,
          alt: "Island sink and high faucet facing open shelving and woven lighting",
          caption: "Open shelves line the wall beyond the sink.",
        },
        {
          file: "refrigerator-and-tall-cabinets",
          width: 1336,
          height: 1815,
          alt: "Stainless refrigerator framed by white cabinets with dark pulls",
          caption: "Short upper doors bridge the refrigerator opening.",
        },
        {
          file: "waterfall-counter-return",
          width: 1290,
          height: 1900,
          alt: "Veining and an electrical outlet on the waterfall end of the island",
          caption:
            "The vertical return meets the floor beside the counter seating.",
        },
      ],
    },
  },
  {
    slug: "double-vanity-remodel",
    approved: true,
    status: "Completed",
    city: "irvine",
    location: "Irvine, CA",
    category: "Bathrooms",
    title: "Irvine bathroom remodel and fitted closet",
    description:
      "Explore an Irvine bathroom before and after remodeling, with a double vanity, glass shower and fitted storage behind sliding closet doors.",
    overview:
      "Two mirrors divide the long vanity into individual stations. A single white counter connects them. In the closet, the same paired arrangement appears in two stacks of drawers behind sliding doors.",
    cover: {
      file: "double-vanity-and-glass-shower",
      width: 1502,
      height: 2200,
      alt: "Irvine double vanity with dark framed mirrors and a glass shower beyond",
      caption: "The finished bathroom from the entry.",
    },
    finishes: [
      {
        file: "vanity-doors",
        name: "Vanity",
        detail: "Wood-grain fronts",
      },
      {
        file: "black-faucet",
        name: "Faucets",
        detail: "Black finish",
      },
      {
        file: "shower-mosaic",
        name: "Shower niche",
        detail: "Small square tile",
      },
      {
        file: "vanity-light",
        name: "Lighting",
        detail: "Paired wall fixtures",
      },
    ],
    existing: {
      title: "The original tub and vanity",
      text: "A curtain separated the tub from the vanity area. The original mirror spanned the counter, reflecting the tub at the far end of the room.",
      images: [
        {
          file: "original-bathroom-tub-and-vanity",
          width: 2100,
          height: 1761,
          alt: "Original bathroom with curtained tub, tiled floor and wide vanity mirror",
          caption: "The view toward the tub before remodeling.",
        },
      ],
    },
    completed: {
      title: "Paired sinks and concealed storage",
      text: "Clear glass keeps the shower window visible from the vanity. At the closet, the position of each drawer stack matters because the sliding panels cover part of the opening even when the doors are open.",
      images: [
        {
          file: "double-sink-vanity",
          width: 1272,
          height: 1900,
          alt: "Two rectangular sinks with black faucets and separate mirrors",
          caption: "Each sink has its own mirror and light.",
        },
        {
          file: "glass-enclosed-tile-shower",
          width: 1337,
          height: 1900,
          alt: "Glass shower with horizontal white tile and a high window",
          caption: "The recessed shelf sits below the shower window.",
        },
        {
          file: "fitted-shelves-and-drawers",
          width: 1221,
          height: 1900,
          alt: "White closet drawers with open shelves and a hanging rail",
          caption:
            "Open shelves above the drawers leave frequently used items in view.",
        },
        {
          file: "open-sliding-wardrobe",
          width: 2100,
          height: 1419,
          alt: "Open closet with two banks of drawers and hanging space on either side",
          caption: "The two accessible drawer stacks flank the center divider.",
        },
        {
          file: "closed-wardrobe-doors",
          width: 2100,
          height: 1491,
          alt: "Closed white sliding closet doors with recessed dark pulls",
          caption: "The panels close across both storage bays.",
        },
      ],
    },
  },
  {
    slug: "rain-shower-remodel",
    approved: true,
    status: "Completed",
    city: "anaheim",
    location: "Anaheim, CA",
    category: "Bathrooms",
    title: "Two bathroom remodels in Anaheim",
    description:
      "Tour two Anaheim bathrooms with different glass enclosures, one with a ceiling-mounted rain shower and the other with sliding glass beneath a high window.",
    overview:
      "The two showers share a light tile palette but open differently. A hinged glass door frames the rain shower in the first bathroom. In the second, the door slides along an exposed rail beside the vanity.",
    cover: {
      file: "brass-trimmed-rain-shower",
      width: 1411,
      height: 2200,
      alt: "Anaheim rain shower with warm metal door hardware and a contrasting recessed shelf",
      caption: "First bathroom with a ceiling-mounted showerhead.",
    },
    finishes: [
      {
        file: "rain-head",
        name: "Rain shower",
        detail: "Square overhead fixture",
      },
      {
        file: "niche-inlay",
        name: "Recessed shelf",
        detail: "Contrasting patterned tile",
      },
      {
        file: "floor-mosaic",
        name: "Shower floor",
        detail: "Small hexagonal mosaic",
      },
      {
        file: "glass-hinge",
        name: "Door hardware",
        detail: "Warm metallic finish",
      },
    ],
    completed: {
      title: "Two ways to open a shower",
      text: "A hinged panel needs a clear path past nearby fixtures. A sliding panel runs parallel to the curb, so the position of the handle and the width of the opening become the key measurements.",
      images: [
        {
          file: "shower-entry-and-vanity",
          width: 1173,
          height: 1900,
          alt: "First bathroom with glass shower hinges beside a sconce and vanity",
          caption: "First bathroom. The hinged door sits beside the vanity.",
        },
        {
          file: "rain-shower-tile-and-drain",
          width: 1362,
          height: 1900,
          alt: "First shower floor with a square drain set into hexagonal mosaic tile",
          caption:
            "First bathroom. Small tiles follow the floor around the drain.",
        },
        {
          file: "sliding-glass-shower",
          width: 1294,
          height: 1900,
          alt: "Second bathroom with a high shower window and sliding glass enclosure",
          caption:
            "Second bathroom. The rail crosses the opening below the high window.",
        },
        {
          file: "vanity-and-wall-paneling",
          width: 1293,
          height: 1900,
          alt: "Second bathroom vanity with a rounded mirror and paneled lower wall",
          caption:
            "Second bathroom. Wall paneling continues behind the vanity.",
        },
      ],
    },
  },
  {
    slug: "white-kitchen-remodel",
    approved: true,
    status: "Completed",
    city: "anaheim",
    location: "Anaheim, CA",
    category: "Kitchens",
    title: "White kitchen remodel in Anaheim",
    description:
      "See the original and completed Anaheim kitchen with white cabinetry, a tiled range wall and a contrasting wood counter by the window.",
    overview:
      "White doors and light counters run along the dining table and turn toward the range. A separate wood worktop beside the window brings a darker band of grain into the room.",
    cover: {
      file: "white-kitchen-dining-area",
      width: 1613,
      height: 2200,
      alt: "White kitchen in Anaheim with a dining table alongside the sink and cabinetry",
      caption: "The finished kitchen and dining area.",
    },
    finishes: [
      {
        file: "upper-doors",
        name: "Cabinetry",
        detail: "White recessed panels",
      },
      {
        file: "range-tile",
        name: "Backsplash",
        detail: "Light rectangular tile",
      },
      {
        file: "counter-grain",
        name: "Window counter",
        detail: "Deep brown wood grain",
      },
      {
        file: "window-shade",
        name: "Shade",
        detail: "Woven texture",
      },
    ],
    existing: {
      title: "The original cooking corner",
      text: "Glass-front uppers flanked the corner above a dark counter. The earlier photograph shows the contrast between the light cabinet doors, the dark backsplash and the square floor tiles.",
      images: [
        {
          file: "original-kitchen-corner",
          width: 1061,
          height: 1900,
          alt: "Original cooking corner with glass-front cabinets and dark countertops",
          caption: "The range and corner cabinets before remodeling.",
        },
      ],
    },
    completed: {
      title: "The range wall and window counter",
      text: "Shorter doors above the range leave a tall field of tile between the surrounding cabinets. At the window, the grain runs along the length of the worktop toward a woven shade.",
      images: [
        {
          file: "white-cabinets-and-range",
          width: 1456,
          height: 1900,
          alt: "Black range below white cabinets with a lit tile backsplash",
          caption: "Light falls across the tile on both sides of the range.",
        },
        {
          file: "wood-counter-by-window",
          width: 1553,
          height: 1900,
          alt: "Wood worktop running beside a window toward a brown woven shade",
          caption: "The window counter viewed along its front edge.",
        },
      ],
    },
  },
  {
    slug: "orange-media-cabinetry",
    approved: true,
    status: "Completed",
    city: "orange",
    location: "Orange, CA",
    category: "Interior renovations",
    title: "Built-in media cabinetry in Orange",
    description:
      "Compare the proposed media wall with finished custom cabinetry in Orange, including illuminated shelves, paneled doors and six central drawers.",
    overview:
      "Two illuminated display bays frame the television. Wood shelves continue the line of the surface beneath the screen, while painted cabinets close off storage above and below.",
    cover: {
      file: "orange-illuminated-media-cabinetry",
      width: 1596,
      height: 2200,
      alt: "Built-in media cabinets in Orange with lit wood shelves and painted drawer fronts",
      caption: "The completed cabinetry seen from one side.",
    },
    finishes: [
      {
        file: "upper-pulls",
        name: "Upper cabinets",
        detail: "Warm metal pulls",
      },
      {
        file: "shelf-lights",
        name: "Lighting",
        detail: "Linear shelf lighting",
      },
      {
        file: "shelf-edge",
        name: "Display shelves",
        detail: "Dark wood edges",
      },
      {
        file: "drawer-front",
        name: "Drawers",
        detail: "Painted panel fronts",
      },
    ],
    design: {
      title: "Setting out the display bays",
      text: "The proposal centers the screen between matching banks of open shelves. It shows light shelves, while the finished installation uses a darker wood finish that outlines each opening.",
      images: [
        {
          file: "proposed-media-wall-rendering",
          width: 2048,
          height: 1184,
          alt: "Proposed rendering of a symmetrical media wall with a central screen and light shelves",
          caption: "Proposed design rendering of the media wall.",
        },
      ],
    },
    completed: {
      title: "Storage below the screen",
      text: "The soundbar sits above two columns of three drawers. On either side, the lights sit just behind the front edges of the shelves and illuminate the back panels.",
      images: [
        {
          file: "custom-media-wall",
          width: 2100,
          height: 1785,
          alt: "Completed media wall with a television, soundbar and two stacks of drawers",
          caption: "The center drawers sit between two lower cupboards.",
        },
        {
          file: "recessed-shelf-lighting",
          width: 1729,
          height: 1900,
          alt: "Linear lights along the underside of wood display shelves",
          caption: "A close view of the light placement behind the shelf edge.",
        },
      ],
    },
  },
];
