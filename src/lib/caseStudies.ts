import { additionalStudies } from "./additionalStudies";
import type { Category } from "./projectCategories";
export { services, type Category } from "./projectCategories";

export type Plate = {
  file: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};
type Chapter = { title: string; text: string; images: Plate[] };
export type Study = {
  slug: string;
  approved: boolean;
  status: "Completed" | "Ongoing" | "Design concept";
  city: string;
  location: string;
  category: Category;
  title: string;
  description: string;
  cover: Plate;
  overview: string;
  existing?: Chapter;
  design?: Chapter;
  finishes?: { file: string; name: string; detail: string }[];
  construction?: Chapter;
  completed?: Chapter;
  comparison?: { before: Plate; after: Plate };
};

export const studies: Study[] = [
  {
    slug: "mission-viejo-kitchen",
    approved: true,
    status: "Completed",
    city: "mission-viejo",
    location: "Mission Viejo, CA",
    category: "Kitchens",
    title: "A two-tone kitchen remodel in Mission Viejo",
    description:
      "Follow a Mission Viejo kitchen remodel from the original tiled peninsula to a longer cabinet run, with proposed drawings, framing and finished details.",
    cover: {
      file: "mission-viejo-kitchen-entrance",
      width: 1794,
      height: 2400,
      alt: "Square kitchen entrance with a full-height left column, brass wall sconces and a view of the Mission Viejo kitchen",
      caption: "The finished kitchen seen through the square opening.",
    },
    overview:
      "The sink stayed beneath the window. What changed was the counter beside it. A peninsula once turned back into the room. Now the worktop continues along the wall, with drawers below and a clear path through the kitchen.",
    existing: {
      title: "Existing conditions",
      text: "The range and sink met at a tight corner. An overhead microwave occupied the space above the burners, and a tiled counter turned out toward the dining area. The remodel opened that edge of the kitchen while keeping the two work areas close together.",
      images: [
        {
          file: "original-range-and-sink",
          width: 2100,
          height: 2369,
          alt: "Original wood cabinets, overhead microwave and tiled counter around the sink",
          caption:
            "Before the remodel, looking from the peninsula toward the range.",
        },
      ],
    },
    design: {
      title: "Design & planning",
      text: "The cabinet drawing shows the dishwasher just to the right of the sink. Continuing the base cabinets past it creates an uninterrupted prep surface. The early rendering leaves this wall bare above the counter. The finished kitchen adds a row of upper cabinets here.",
      images: [
        {
          file: "proposed-cabinet-layout",
          width: 1320,
          height: 475,
          alt: "Proposed cabinet perspective showing the range return and long sink wall",
          caption: "Proposed design · Cabinet layout",
        },
        {
          file: "proposed-kitchen-rendering",
          width: 1792,
          height: 1296,
          alt: "Proposed rendering with wood-tone base cabinets continuing past the dishwasher",
          caption: "Proposed rendering · Sink wall",
        },
        {
          file: "proposed-pantry-rendering",
          width: 1792,
          height: 2400,
          alt: "Proposed rendering of a refrigerator beside tall storage cabinets",
          caption: "Proposed rendering · Refrigerator surround",
        },
      ],
    },
    finishes: [
      {
        file: "painted-door-detail",
        name: "Upper cabinetry",
        detail: "Warm white recessed panels",
      },
      {
        file: "drawer-pull-detail",
        name: "Base cabinetry",
        detail: "Brown wood grain and long pulls",
      },
      {
        file: "backsplash-tile-detail",
        name: "Range backsplash",
        detail: "Narrow, horizontally laid tile",
      },
      {
        file: "brass-sconce",
        name: "Entrance lighting",
        detail: "Paired brass wall sconces",
      },
    ],
    construction: {
      title: "Construction progress",
      text: "With the wall finishes removed, the studs and the outline of the angled corner are visible. This is the point to check the cabinet drawing against the exposed wall and allow for the thickness of the finishes before fitting the cabinets.",
      images: [
        {
          file: "exposed-wall-framing",
          width: 2100,
          height: 2085,
          alt: "Exposed studs at an angled wall during demolition",
          caption: "Wall framing exposed during demolition.",
        },
      ],
    },
    completed: {
      title: "The completed kitchen",
      text: "At the range, narrow tile courses run up to the hood. Along the adjoining counter, the panel lines repeat the rhythm of the cabinet doors. The tall refrigerator surround picks up the same warm white on the opposite side of the room.",
      images: [
        {
          file: "two-tone-cabinet-elevation",
          width: 1690,
          height: 2100,
          alt: "Straight-on view of white upper cabinets and paneled backsplash above wood-grain drawers",
          caption:
            "The cabinet doors and backsplash panels share the same vertical lines.",
        },
        {
          file: "range-hood-detail",
          width: 1350,
          height: 2100,
          alt: "White hood above a gas range with narrow horizontal tile courses",
          caption: "The tile continues up both sides of the hood.",
        },
        {
          file: "refrigerator-and-pantry",
          width: 1484,
          height: 2100,
          alt: "Stainless refrigerator framed by white cabinetry beside tall pantry doors",
          caption: "An overhead cabinet meets the full-height pantry.",
        },
        {
          file: "kitchen-entrance-brass-sconces",
          width: 1571,
          height: 2100,
          alt: "Alternate view through the kitchen opening beside the illuminated counter and brass wall sconces",
          caption: "The opening frames the counter beyond the sink.",
        },
        {
          file: "kitchen-range-and-pendants",
          width: 1574,
          height: 2100,
          alt: "Wide view of the finished kitchen with the range wall, wood drawers and black pendants",
          caption:
            "From inside the kitchen, the counter turns from the sink toward the range.",
        },
      ],
    },
  },
  ...additionalStudies,
];

export const visibleStudies = studies.filter(
  (study) => study.approved || process.env.VERCEL_ENV !== "production",
);
export const photo = (study: Study, file: string) =>
  `/projects/${study.slug}/${file}.webp`;
