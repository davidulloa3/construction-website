import type { CitySlug } from "./locations";
import type { CityServiceSlug } from "./cityServices";

// Questions for a site visit, not claims about particular addresses or past work.
// Columns correspond to kitchen, bathroom and smart-home scopes.
const prompts: Record<CitySlug, [string, string, string]> = {
  anaheim: [
    "In a closed galley, mark the route from the garage before placing an island.",
    "Check whether an upstairs shower drain crosses a ceiling you want to keep intact.",
    "List the lights you want to control from both the entry and garage.",
  ],
  fullerton: [
    "Measure the depth of bungalow built-ins you want to retain beside new cabinets.",
    "In a compact hall bath, compare vanity depth with the door swing.",
    "Flag plaster walls where opening a route for new controls would disturb original trim.",
  ],
  orange: [
    "Around Old Towne, photograph original casings before changing the kitchen openings.",
    "Identify original tile borders to protect when moving the vanity.",
    "Compare concealed controls with switches that fit existing trim.",
  ],
  irvine: [
    "Check association guidelines for hood vents that would change an exterior wall.",
    "For an upper-floor bath, ask about floor assemblies and sound requirements.",
    "Check exterior fixture guidelines before selecting a doorbell camera.",
  ],
  "huntington-beach": [
    "Near the water, compare hardware finishes for salt exposure.",
    "Plan the exhaust route and check the finish specifications for exposed metal.",
    "Check exposure ratings for cameras facing salt spray.",
  ],
  "santa-ana": [
    "In older kitchens, inventory the appliances that need dedicated power before ordering.",
    "Flag older wall finishes for assessment before opening a shower surround.",
    "Ask which existing switch boxes can accommodate the proposed controls.",
  ],
  "mission-viejo": [
    "If opening a tract-home kitchen, compare beam placement with the proposed lighting plan.",
    "Check how much usable shower space the tub footprint leaves after adding a bench.",
    "Map the route between the garage and kitchen for arrival lighting.",
  ],
  "laguna-niguel": [
    "For a hillside home, measure deliveries along the narrowest part of the access route.",
    "Check the path for removing a large upstairs tub.",
    "Test coverage on each level before choosing a single network hub.",
  ],
  "san-clemente": [
    "In a coastal cottage, check window sill height against new counters.",
    "Compare moisture-resistant trim where a shower meets a low window.",
    "Check exterior camera sightlines against strong afternoon glare.",
  ],
  "dana-point": [
    "Consider whether a tall pantry would interrupt a view from the dining area.",
    "Compare closed vanity storage with open shelving for damp towels.",
    "Check covered and exposed entry locations separately for outdoor controls.",
  ],
  "san-juan-capistrano": [
    "Document beams and arches you want to keep before laying out upper cabinets.",
    "Check clearances where a shower enclosure meets sloped ceilings.",
    "Identify original masonry that should remain undisturbed during cable routing.",
  ],
  "aliso-viejo": [
    "For an attached home, check shared-wall constraints before relocating the sink.",
    "Ask whether a building water shutoff needs to be reserved.",
    "Confirm which entry fixtures are maintained by the association.",
  ],
  brea: [
    "Test the island location with chairs pulled out toward the family room.",
    "Check whether a linen closet can add storage without moving the drain.",
    "Plan separate controls for task lights and the adjoining family room.",
  ],
  "buena-park": [
    "For a ranch kitchen, compare the width of a peninsula with a freestanding island.",
    "Measure the clear opening at the hall bath before choosing a vanity.",
    "Include older detached garage walls when testing wireless coverage.",
  ],
  "costa-mesa": [
    "In a Mesa Verde ranch, mark the patio route before moving the cooktop.",
    "Check the wall depth available for a recessed niche.",
    "Plan lighting zones for transitions from the living space to the patio.",
  ],
  cypress: [
    "Mark the refrigerator swing where the kitchen meets a narrow service entry.",
    "Compare a pocket door with a hinged door before planning wall storage.",
    "List the rooms that need physical controls even when a phone is unavailable.",
  ],
  "fountain-valley": [
    "For a single-story layout, compare the hood route with the roof framing.",
    "Check the distance from the shower to an available exhaust route.",
    "Assess attic access before planning wired cameras at opposite corners.",
  ],
  "garden-grove": [
    "Leave a clear route between dining chairs and new pantry doors.",
    "Check vanity placement against the path to an adjoining laundry area.",
    "Decide which entry points need independent motion lighting.",
  ],
  "la-habra": [
    "For a sloped driveway, confirm how large stone pieces can reach the kitchen.",
    "Check the step between the hall and bath before choosing new tile thickness.",
    "Check coverage between the main floor and a lower garage.",
  ],
  "la-palma": [
    "Compare appliance depths with existing cabinet runs before keeping the old layout.",
    "Measure the space between opposing fixtures with drawers extended.",
    "Inventory multi-location switches before choosing dimmers.",
  ],
  "laguna-beach": [
    "Check tight street access and stairs before specifying a single slab.",
    "Plan how to bring glass panels through a hillside entry.",
    "Test wireless coverage across staggered floors and exterior stairs.",
  ],
  "laguna-hills": [
    "Decide if removing a soffit would require relocating ductwork.",
    "Check how much storage is lost when replacing a deck-mounted tub.",
    "Compare thermostat placement with the rooms that warm up first.",
  ],
  "laguna-woods": [
    "Confirm delivery hours and appliance access with building management.",
    "Ask about common shutoffs and accessible shower entry options.",
    "Choose controls with legible labels and simple manual operation.",
  ],
  "lake-forest": [
    "Check whether a kitchen window limits the height of a new faucet.",
    "Mark where towel storage fits after changing the shower entrance.",
    "Check whether a patio door sensor can sit clear of the sliding track.",
  ],
  "los-alamitos": [
    "Check circulation where a breakfast counter would meet the hallway.",
    "Compare a single wider basin with two sinks in a narrow vanity.",
    "Identify a ventilated equipment location away from bedroom walls.",
  ],
  "newport-beach": [
    "For a narrow coastal lot, measure access from the alley to the kitchen.",
    "Check how a skylight affects mirror placement and task lighting.",
    "Consider reflection off water when aiming exterior cameras.",
  ],
  placentia: [
    "Check how new cabinets will meet an existing dining room floor.",
    "Mark the shower glass swing against the toilet and vanity.",
    "Group dimmers by work area before closing up the kitchen walls.",
  ],
  "rancho-santa-margarita": [
    "Collect exterior vent specifications before submitting an association request.",
    "Confirm which plumbing changes need documentation for your association.",
    "Check common-area boundaries before placing exterior devices.",
  ],
  "seal-beach": [
    "In a cottage kitchen, compare compact appliances with the storage gained.",
    "Choose a shower screen that leaves room for a towel rail.",
    "Check coastal exposure on outdoor doorbell and light fixtures.",
  ],
  stanton: [
    "Compare a pull-out pantry with a deeper fixed cabinet in a small footprint.",
    "Check if a shallow vanity improves circulation without sacrificing storage.",
    "Map outlets and charging points before adding connected devices.",
  ],
  tustin: [
    "For an older home, record original built-in dimensions before changing trim.",
    "Decide whether a period window can stay outside the shower splash zone.",
    "Check switch placement beside existing wood casings.",
  ],
  "villa-park": [
    "Check the distance from the prep sink to both ovens in a large kitchen.",
    "Compare hot-water travel distances to the proposed shower and tub.",
    "Test the signal between the main house and detached spaces.",
  ],
  westminster: [
    "Discuss hood capacity and the available duct path alongside range selection.",
    "Compare easy-clean surfaces where the vanity meets the shower.",
    "Check circuit capacity before combining new appliances with connected lighting.",
  ],
  "yorba-linda": [
    "Check island seating against the sightline to the family room.",
    "Plan separate mirror and shower lighting for a large primary suite.",
    "Mark screen height and cable paths before installing a feature wall.",
  ],
};
export function sitePrompt(city: CitySlug, service: CityServiceSlug) {
  return prompts[city][
    service === "kitchen-remodeling"
      ? 0
      : service === "bathroom-remodeling"
        ? 1
        : 2
  ];
}
