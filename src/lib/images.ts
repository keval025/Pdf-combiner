// Unsplash placeholder photos. Replace them by uploading real photos to Supabase Storage
// and pasting the URL into the matching table row (see README).

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero: u("photo-1504148455328-c376907d081c", 2000),
  workshop: u("photo-1513467535987-fd81bc7d62f8"),
  workshopDetail: u("photo-1530018607912-eff2daa1bac4"),
  kitchen: u("photo-1556909114-f6e7ad7d3136"),
  kitchen2: u("photo-1556911220-bff31c812dba"),
  furniture: u("photo-1565538810643-b5bdb714032a"),
  furniture2: u("photo-1618220179428-22790b461013"),
  deck: u("photo-1600585154340-be6161a56a0c"),
  builtins: u("photo-1586023492125-27b2c045efd7"),
  trim: u("photo-1600607687939-ce8a6c25118c"),
  cabinets: u("photo-1600566753190-17f0baa2a6c3"),
} as const;
