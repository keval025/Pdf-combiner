// Shown only when Supabase isn't configured yet or can't be reached, so the site still
// looks complete while you set things up. Mirrors supabase/seed.sql.
import { IMG } from "./images";
import type { Project, Service, Testimonial } from "./types";

const now = "2024-01-01T00:00:00.000Z";

export const FALLBACK_SERVICES: Service[] = [
  ["Custom Cabinetry & Kitchens", "custom-cabinetry-kitchens", "Hand-built kitchen cabinets, islands and vanities designed around how you live. Solid hardwoods, dovetail joinery and finishes that last for decades.", IMG.kitchen],
  ["Custom Furniture", "custom-furniture", "Dining tables, desks, beds and benches made one at a time from carefully selected lumber. Heirloom pieces sized exactly for your space.", IMG.furniture],
  ["Decks & Outdoor Structures", "decks-outdoor-structures", "Decks, pergolas and porches built for the Texas sun. Quality materials, solid framing and clean finishing details.", IMG.deck],
  ["Built-ins & Shelving", "built-ins-shelving", "Bookcases, entertainment centers, mudroom benches and window seats that fit your walls perfectly and make every inch useful.", IMG.builtins],
  ["Trim, Doors & Finish Carpentry", "trim-doors-finish-carpentry", "Crown molding, wainscoting, custom doors, stair parts and baseboards installed with tight joints and a flawless finish.", IMG.trim],
  ["Remodeling & Repairs", "remodeling-repairs", "Framing, rot repair, door and window installs and small remodels. Friendly, reliable help from a registered and insured general contractor.", IMG.hero],
].map(([title, slug, description, image_url], i) => ({
  id: `fallback-service-${i + 1}`,
  title,
  slug,
  description,
  image_url,
  sort_order: i + 1,
  is_active: true,
  created_at: now,
}));

export const FALLBACK_PROJECTS: Project[] = [
  ["Walnut Kitchen Remodel", "Full custom kitchen with walnut cabinetry, an oak-topped island and concealed appliance storage.", "Kitchens", IMG.kitchen2, [IMG.kitchen2, IMG.kitchen], true],
  ["Live-Edge Dining Table", "A seven-foot dining table with a hand-finished oil surface and tapered legs, built to seat eight.", "Furniture", IMG.furniture, [IMG.furniture], true],
  ["Backyard Cedar Deck", "A 400 sq ft cedar deck with built-in bench seating and a clean stair detail, ready for Texas summers.", "Decks", IMG.deck, [IMG.deck], true],
  ["Living Room Built-ins", "Floor-to-ceiling shelving with a closed-door base and integrated lighting around the fireplace.", "Built-ins", IMG.builtins, [IMG.builtins], false],
  ["Craftsman Trim & Wainscoting", "Board-and-batten wainscoting, new casings and crown molding throughout the main floor.", "Finish Carpentry", IMG.trim, [IMG.trim], false],
  ["Oak Accent Chair & Bench Set", "A matched set of white oak seating with mortise-and-tenon joinery and a soft satin finish.", "Furniture", IMG.furniture2, [IMG.furniture2], false],
].map(([title, description, category, cover, images, featured], i) => ({
  id: `fallback-project-${i + 1}`,
  title: title as string,
  description: description as string,
  category: category as string,
  cover_image_url: cover as string,
  images: images as string[],
  is_featured: featured as boolean,
  created_at: now,
}));

export const FALLBACK_TESTIMONIALS: Testimonial[] = [
  ["Sample Customer A", "Austin, TX", "SAMPLE: Replace with a real review. Friendly, on time and the cabinets look incredible."],
  ["Sample Customer B", "Round Rock, TX", "SAMPLE: Replace with a real review. Communication was great from the first call to the final walkthrough."],
  ["Sample Customer C", "Cedar Park, TX", "SAMPLE: Replace with a real review. The craftsmanship is a cut above anything else we got quotes for."],
].map(([customer_name, location, message], i) => ({
  id: `fallback-testimonial-${i + 1}`,
  customer_name,
  location,
  rating: 5,
  message,
  is_approved: true,
  created_at: now,
}));
