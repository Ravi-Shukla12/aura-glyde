"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { GALLERY_ITEMS } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

const GALLERY_IMAGES = [
  "/images/image_2.jpg",
  "/images/image_3.jpg",
  "/images/image_1 banner.jpg",
  "/images/image_2.jpg",
  "/images/image_3.jpg",
  "/images/image_1 banner.jpg",
];

export default function InspirationGallery() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <AnimationWrapper className="mb-20">
          <SectionLabel text="Inspiration Gallery" />
          <SectionHeading
            heading="Spaces That Inspire."
            description="Explore beautiful interiors and discover new possibilities for your windows."
            textAlign="left"
          />
        </AnimationWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, i) => (
            <AnimationWrapper
              key={item}
              delay={i * 0.06}
              className="group relative block overflow-hidden rounded-xl"
            >
              <Link href="/inspiration" className="block">
                <div className="aspect-[4/5] relative overflow-hidden bg-sand/30">
                  <Image
                    src={GALLERY_IMAGES[i % GALLERY_IMAGES.length]}
                    alt={item}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="mt-4">
                  <h3 className="font-serif text-xl md:text-2xl font-light text-charcoal mb-1 leading-tight group-hover:text-champagne transition-colors duration-300">
                    {item}
                  </h3>
                  <div className="flex items-center gap-2 text-taupe text-xs font-medium tracking-wide uppercase group-hover:text-champagne transition-colors">
                    Explore
                    <ArrowRightIcon className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </AnimationWrapper>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link
            href="/inspiration"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-charcoal/30 bg-transparent text-charcoal text-sm font-medium tracking-wide hover:bg-charcoal hover:text-white transition-all duration-300 ease-out"
          >
            Explore Our Gallery
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
