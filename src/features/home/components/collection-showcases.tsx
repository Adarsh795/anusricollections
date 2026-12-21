import ProductShowcase from "@/features/products/components/product-showcase";
import type { ProductCollection } from "@/features/products/products";
import { ShowcaseProducts } from "./showcase-products";

interface Showcase {
  collection: ProductCollection;
  id: string;
  className?: string;
  eyebrow: string;
  title: string;
  description: string;
  viewAll: string;
}

const showcases: Showcase[] = [
  {
    collection: "sarees",
    id: "heritage-sarees",
    eyebrow: "Heritage Weaves",
    title: "Timeless Sarees, Endless Elegance.",
    description: "Explore our beautiful saree collections, thoughtfully selected for every celebration and special occasion.",
    viewAll: "View All Sarees",
  },
  {
    collection: "beads",
    id: "customized-beads",
    className: "bg-[#fcf9f4]",
    eyebrow: "Custom Beadwork",
    title: "Beads for the Finishing Touch.",
    description: "Explore beads and pearl chains for saree borders, necklines, and sleeves.",
    viewAll: "View All Beads",
  },
  {
    collection: "dresses",
    id: "contemporary-dresses",
    className: "bg-[#fcf6f4]",
    eyebrow: "Contemporary Ethnic",
    title: "Designed to Make Every Moment Special.",
    description: "Explore beautiful designs that bring together modern style and traditional elegance.",
    viewAll: "View All Dresses",
  },
  {
    collection: "fabrics",
    id: "textile-atelier",
    className: "bg-[#fcf9f4]",
    eyebrow: "Textile Atelier",
    title: "The Beauty Begins With the Fabric.",
    description: "Discover beautiful fabrics and materials that inspire unique styles and personalized creations.",
    viewAll: "View All Fabrics",
  },
];

export function CollectionShowcases() {
  return showcases.map(({ collection, id, className, eyebrow, title, description, viewAll }) => (
    <ProductShowcase key={collection} id={id} className={className}>
      <ProductShowcase.Header>
        <ProductShowcase.Heading>
          <ProductShowcase.Eyebrow>{eyebrow}</ProductShowcase.Eyebrow>
          <ProductShowcase.Title id={id}>{title}</ProductShowcase.Title>
          <ProductShowcase.Description>{description}</ProductShowcase.Description>
        </ProductShowcase.Heading>
        <ProductShowcase.ViewAll href={`/${collection}`}>{viewAll}</ProductShowcase.ViewAll>
      </ProductShowcase.Header>
      <ShowcaseProducts collection={collection} />
    </ProductShowcase>
  ));
}
