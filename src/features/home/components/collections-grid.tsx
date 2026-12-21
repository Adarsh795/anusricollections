import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { collections } from "@/features/products/collections";
import * as CollectionCard from "./collection-card";

export default function CollectionsCarousel() {
  return (
    <Carousel
      aria-labelledby="home-collections-title"
      opts={{ align: "start", containScroll: "trimSnaps" }}
      className="@container mx-auto w-full"
    >
      <CarouselContent className="ml-0 gap-[16px] [touch-action:pan-y_pinch-zoom]">
        {collections.map(
          ({ title, eyebrow, description, image, objectPosition, href }) => (
            <CarouselItem
              key={href}
              aria-label={title}
              className="min-w-[min(350px,100%)] pl-0 @min-[716px]:basis-[calc((100%-16px)/2)] @min-[1082px]:basis-[calc((100%-32px)/3)] @min-[1448px]:basis-[calc((100%-48px)/4)]"
            >
              <CollectionCard.Root>
                <CollectionCard.Image
                  image={image}
                  objectPosition={objectPosition}
                />
                <CollectionCard.Overlay />
                <CollectionCard.Content>
                  <CollectionCard.Eyebrow>{eyebrow}</CollectionCard.Eyebrow>
                  <CollectionCard.Title>{title}</CollectionCard.Title>
                  <CollectionCard.Description>
                    {description}
                  </CollectionCard.Description>
                  <CollectionCard.Link href={href}>
                    Explore Collection
                    <span className="sr-only"> for {title}</span>
                  </CollectionCard.Link>
                </CollectionCard.Content>
              </CollectionCard.Root>
            </CarouselItem>
          ),
        )}
      </CarouselContent>
      <div className="mt-4 flex justify-center gap-3 @min-[1448px]:hidden">
        <CarouselPrevious className="static size-11" />
        <CarouselNext className="static size-11" />
      </div>
    </Carousel>
  );
}
