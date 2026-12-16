export const PHONE = "(888) 387-0791";
export const TEL = "tel:8883870791";
export const EMAIL = "info@sanctuarymh.com";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanctuary-mh.vercel.app";
/* The current site is still live with the same copy, so search engines stay out until launch */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const locations = [
  {
    name: "Seymour, Tennessee",
    lines: ["11612 Chapman Hwy Unit B", "Seymour, TN 37865"],
    map: "https://maps.google.com/maps?q=11612+Chapman+Hwy+Unit+B,+Seymour,+TN+37865&output=embed",
    directions: "https://www.google.com/maps/dir//11612+Chapman+Hwy+Unit+B,+Seymour,+TN+37865",
  },
  {
    name: "Fort Lauderdale, Florida",
    lines: ["1759 Andrews Square", "Ft Lauderdale, FL 33316"],
    map: "https://maps.google.com/maps?q=1759+Andrews+Square,+Ft+Lauderdale,+FL+33316&output=embed",
    directions: "https://www.google.com/maps/dir//1759+Andrews+Square,+Ft+Lauderdale,+FL+33316",
  },
  {
    name: "Southwest Ranches, Florida",
    lines: ["14320 Mustang Trail", "Southwest Ranches, FL 33330"],
    map: "https://maps.google.com/maps?q=14320+Mustang+Trail,+Southwest+Ranches,+FL+33330&output=embed",
    directions: "https://www.google.com/maps/dir//14320+Mustang+Trail,+Southwest+Ranches,+FL+33330",
  },
];
