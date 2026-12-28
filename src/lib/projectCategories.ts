export const services = {
  Kitchens: "kitchen-remodeling",
  Bathrooms: "bathroom-remodeling",
  "Full-home remodeling": "interior-remodeling",
  "Interior renovations": "interior-remodeling",
  ADUs: "adu-construction",
} as const;

export type Category = keyof typeof services;
