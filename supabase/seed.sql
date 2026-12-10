-- Sample data for Bass Carpentry. Safe to run once on a fresh database.
-- Images are Unsplash placeholders: replace them with real photos (see README).
-- The three testimonials below are SAMPLES for design purposes only. Delete them and use
-- real customer reviews before you launch.

insert into public.services (title, slug, description, image_url, sort_order, is_active) values
('Custom Cabinetry & Kitchens', 'custom-cabinetry-kitchens',
 'Hand-built kitchen cabinets, islands and vanities designed around how you live. Solid hardwoods, dovetail joinery and finishes that last for decades.',
 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=80', 1, true),
('Custom Furniture', 'custom-furniture',
 'Dining tables, desks, beds and benches made one at a time from carefully selected lumber. Heirloom pieces sized exactly for your space.',
 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1400&q=80', 2, true),
('Decks & Outdoor Structures', 'decks-outdoor-structures',
 'Decks, pergolas and porches built for the Texas sun. Quality materials, solid framing and clean finishing details.',
 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80', 3, true),
('Built-ins & Shelving', 'built-ins-shelving',
 'Bookcases, entertainment centers, mudroom benches and window seats that fit your walls perfectly and make every inch useful.',
 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80', 4, true),
('Trim, Doors & Finish Carpentry', 'trim-doors-finish-carpentry',
 'Crown molding, wainscoting, custom doors, stair parts and baseboards installed with tight joints and a flawless finish.',
 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80', 5, true),
('Remodeling & Repairs', 'remodeling-repairs',
 'Framing, rot repair, door and window installs and small remodels. Friendly, reliable help from a registered and insured general contractor.',
 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1400&q=80', 6, true)
on conflict (slug) do nothing;

insert into public.projects (title, description, category, cover_image_url, images, is_featured) values
('Walnut Kitchen Remodel',
 'Full custom kitchen with walnut cabinetry, an oak-topped island and concealed appliance storage.',
 'Kitchens',
 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1800&q=80',
       'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1800&q=80'],
 true),
('Live-Edge Dining Table',
 'A seven-foot dining table with a hand-finished oil surface and tapered legs, built to seat eight.',
 'Furniture',
 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1800&q=80'],
 true),
('Backyard Cedar Deck',
 'A 400 sq ft cedar deck with built-in bench seating and a clean stair detail, ready for Texas summers.',
 'Decks',
 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80'],
 true),
('Living Room Built-ins',
 'Floor-to-ceiling shelving with a closed-door base and integrated lighting around the fireplace.',
 'Built-ins',
 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1800&q=80'],
 false),
('Craftsman Trim & Wainscoting',
 'Board-and-batten wainscoting, new casings and crown molding throughout the main floor.',
 'Finish Carpentry',
 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80'],
 false),
('Oak Accent Chair & Bench Set',
 'A matched set of white oak seating with mortise-and-tenon joinery and a soft satin finish.',
 'Furniture',
 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1800&q=80'],
 false);

insert into public.testimonials (customer_name, location, rating, message, is_approved) values
('Sample Customer A', 'Austin, TX', 5,
 'SAMPLE: Replace with a real review. Friendly, on time and the cabinets look incredible.', true),
('Sample Customer B', 'Round Rock, TX', 5,
 'SAMPLE: Replace with a real review. Communication was great from the first call to the final walkthrough.', true),
('Sample Customer C', 'Cedar Park, TX', 5,
 'SAMPLE: Replace with a real review. The craftsmanship is a cut above anything else we got quotes for.', true);
