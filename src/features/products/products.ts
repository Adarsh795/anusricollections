export const collectionCategories = {
  sarees: "Saree",
  dresses: "Dress",
  fabrics: "Fabric",
  beads: "Bead",
} as const;

export type ProductCollection = keyof typeof collectionCategories;

export const catalogTitles = {
  sarees: "Sarees",
  dresses: "Dresses",
  fabrics: "Fabrics",
  beads: "Customized Beads",
} satisfies Record<ProductCollection, string>;
