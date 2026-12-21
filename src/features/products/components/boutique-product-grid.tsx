import { BoutiqueProductCard, type BoutiqueProduct, type BoutiqueCardVariant } from "./boutique-product-card";
import { ProductGrid } from "./product-grid";

interface BoutiqueProductGridProps {
  products: readonly BoutiqueProduct[];
  cardVariant?: BoutiqueCardVariant;
}

export function BoutiqueProductGrid({
  products,
  cardVariant,
}: BoutiqueProductGridProps) {
  return (
    <ProductGrid>
      {products.map((product) => (
        <BoutiqueProductCard
          key={product.id}
          product={product}
          imageClassName="object-contain"
          variant={cardVariant}
        />
      ))}
    </ProductGrid>
  );
}
