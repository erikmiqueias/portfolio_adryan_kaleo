import { memo, useCallback, useEffect, useState } from "react";
import Container from "@/layout/container";
import SectionLabel from "./section-label";
import { images } from "@/constants/gallery-images";
import GalleryImage from "@/components/gallery-image";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const GalleryGrid = memo(
  ({ onSelect }: { onSelect: (index: number) => void }) => {
    return (
      <div className="grid grid-flow-dense auto-rows-45 grid-cols-2 gap-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Ampliar foto ${index + 1}`}
            className={`group cursor-target relative cursor-pointer overflow-hidden rounded-2xl transition-opacity duration-500 hover:opacity-100 focus:outline-none lg:opacity-75 ${image.span}`}
          >
            <picture className="block h-full w-full">
              <GalleryImage
                src={image.url}
                alt={`Registro fotográfico ${index + 1}`}
                loading="lazy"
                decoding="async"
                skeletonClassName="rounded-2xl"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </picture>
          </button>
        ))}
      </div>
    );
  },
);

GalleryGrid.displayName = "GalleryGrid";

const GallerySection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  const handleSelect = useCallback((index: number) => {
    setCurrentSlide(index);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrentSlide(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const shouldRenderSlide = (index: number) => {
    const total = images.length;
    const prev = (currentSlide - 1 + total) % total;
    const next = (currentSlide + 1) % total;
    return index === currentSlide || index === prev || index === next;
  };

  return (
    <section className="bg-primary py-20">
      <Container>
        <SectionLabel
          sectionName="Galeria Autoral"
          sectionNumber="02"
          id="gallery"
        />

        <GalleryGrid onSelect={handleSelect} />
      </Container>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
      >
        <DialogContent className="bg-accent-foreground/90 flex h-[90vh] w-[95vw] flex-col justify-center rounded-2xl border border-white/10 p-4 text-white sm:max-w-5xl">
          <DialogTitle className="sr-only">Galeria Autoral</DialogTitle>

          {activeIndex !== null && (
            <Carousel
              setApi={setApi}
              opts={{
                startIndex: activeIndex,
                loop: true,
              }}
              className="mx-auto w-full max-w-4xl"
            >
              <CarouselContent>
                {images.map((image, index) => (
                  <CarouselItem
                    key={image.id}
                    className="flex min-h-[75vh] flex-col items-center justify-center"
                  >
                    {shouldRenderSlide(index) ? (
                      <GalleryImage
                        src={image.url}
                        alt={`Registro fotográfico ${index + 1}`}
                        decoding="async"
                        wrapperClassName="flex h-[75vh] w-full items-center justify-center"
                        skeletonClassName="mx-auto h-[60vh] w-full max-w-2xl rounded-xl"
                        className="max-h-[75vh] w-auto object-contain select-none"
                      />
                    ) : (
                      <div className="h-[75vh] w-full" />
                    )}

                    <div className="mt-4 text-center">
                      <span className="text-secondary/60 text-xs tracking-widest uppercase">
                        {index + 1} / {images.length}
                      </span>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="cursor-target left-2 hidden rounded-none border-white/20 bg-black/70 text-white hover:bg-white/10 hover:text-white md:flex" />
              <CarouselNext className="cursor-target right-2 hidden rounded-none border-white/20 bg-black/70 text-white hover:bg-white/10 hover:text-white md:flex" />
            </Carousel>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GallerySection;
