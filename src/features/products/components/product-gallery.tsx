import Image from "@/components/image";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "@/components/ui/carousel";

export interface GalleryImage {
  id: string;
  src: string; srcSet?:string;
  alt?: string;
}

interface GalleryProps {
  images: readonly GalleryImage[];
  title: string;
}

function GalleryThumbnails({ images, title }: GalleryProps) {
  const { api } = useCarousel();
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (!api) return;
    const syncSelection = () => setSelected(api.selectedScrollSnap());
    syncSelection();
    api.on("select", syncSelection);
    api.on("reInit", syncSelection);
    return () => {
      api.off("select", syncSelection);
      api.off("reInit", syncSelection);
    };
  }, [api]);

  return (
    <div
      role="group"
      aria-label="Product images"
      className="order-2 flex gap-3 sm:order-first sm:flex-col"
    >
      {images.map(({ id, srcSet, src }, index) => (
        <button
          key={id}
          type="button"
          aria-label={`Show image ${index + 1} of ${title}`}
          aria-pressed={selected === index}
          onClick={() => api?.scrollTo(index)}
          className="relative aspect-4/5 w-14 cursor-pointer overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 aria-pressed:ring-2 aria-pressed:ring-burgundy lg:w-18"
        >
          <Image src={src} srcSet={srcSet} alt="" fill sizes="auto" className="object-contain" />
        </button>
      ))}
    </div>
  );
}

export function ProductGallery({ images, title }: GalleryProps) {
  if (!images.length) return null;
  return (
    <Carousel
      aria-label={`${title} photo gallery`}
      className="grid min-w-0 content-start gap-3 sm:grid-cols-[auto_minmax(0,1fr)]"
    >
      <GalleryThumbnails images={images} title={title} />
      <div className="relative min-w-0 overflow-hidden rounded-xl bg-muted">
        <CarouselContent className="ml-0">
          {images.map(({ id, srcSet, src, alt }, index) => (
            <CarouselItem
              key={id}
              aria-label={`${index + 1} of ${images.length}`}
              className="relative aspect-4/5 pl-0"
            >
              <Image
                src={src} srcSet={srcSet}
                alt={alt || `${title}, image ${index + 1}`}
                fill
                sizes="(min-width: 96rem) 38rem, (min-width: 64rem) calc(50vw - clamp(1rem, 4vw, 3rem) - 7rem), (min-width: 48rem) calc(46vw - 5.25rem), (min-width: 40rem) calc(92vw - 4.25rem), calc(100vw - max(2rem, 8vw))"
                preload={index===0} loading={index === 0 ? "eager" : "lazy"}
                className="object-contain"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </>
        )}
      </div>
    </Carousel>
  );
}
