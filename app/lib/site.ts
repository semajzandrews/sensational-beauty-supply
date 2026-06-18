// Verified recon facts — single source of truth for the build.
export const SITE = {
  name: "Sensational Beauty Supply",
  shortName: "Sensational",
  tagline: "The beauty counter on Main Street.",
  phone: "(973) 673-0708",
  phoneHref: "tel:+19736730708",
  address: "301 Main St",
  cityLine: "City of Orange, NJ 07050",
  addressFull: "301 Main St, City of Orange, NJ 07050",
  rating: "4.1",
  reviews: "156",
  mapsUrl:
    "https://www.google.com/maps?q=301+Main+St,+City+of+Orange,+NJ+07050&z=16&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=301+Main+St+City+of+Orange+NJ+07050",
  // Real opening hours (12-hour, AM/PM only) from Google Places.
  hours: [
    { d: "Mon", t: "9:00 AM – 7:30 PM" },
    { d: "Tue", t: "9:00 AM – 7:30 PM" },
    { d: "Wed", t: "9:00 AM – 7:30 PM" },
    { d: "Thu", t: "9:00 AM – 7:30 PM" },
    { d: "Fri", t: "9:00 AM – 8:00 PM" },
    { d: "Sat", t: "9:00 AM – 8:00 PM" },
    { d: "Sun", t: "10:00 AM – 6:00 PM" },
  ],
};

// Pexels imagery — each ID used ONCE on this site, none shared with siblings.
const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  hero: px(2065195, 1400), // glossy hair, profile — beauty/hair
  curls: px(3065171, 1000), // styled curls — hair & wigs
  flatlay: px(7256120, 1000), // cosmetics flatlay
  liners: px(2693644, 1000), // color eyeliner array
  lipstick: px(2533266, 1000), // lipstick + compact
  gloss: px(2587370, 900), // lip gloss
  skincare: px(3735619, 1000), // skincare shelf
  nails: px(3997379, 1000), // nail color tips
  tools: px(8467960, 1000), // brushes + products
  brushes: px(3373739, 1000), // makeup brushes flatlay
};
