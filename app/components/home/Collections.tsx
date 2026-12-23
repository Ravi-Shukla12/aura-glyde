"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { COLLECTIONS } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

export default function Collections() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <AnimationWrapper className="mb-20">
        <SectionLabel text="Explore Our Collection" />
        <SectionHeading
          heading="Window Solutions for Every Space"
          description="Discover thoughtfully designed window coverings that balance beauty, privacy, light and comfort."
          textAlign="left"
        />
      </AnimationWrapper>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COLLECTIONS.map((collection: { name: string; href: string; description: string; image: string }) => (
            <Link
              key={collection.name}
              href={collection.href || `/products/${collection.name.toLowerCase().replace(" ", "-").replace("&", "").replace(",", "")}`}
              className="group relative block overflow-hidden"
            >
              <div className="aspect-[4/5] relative overflow-hidden bg-sand/30 mb-4">
                <Image quality={90} 
                  src={collection.image}
                  alt={collection.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="px-2">
                <h3 className="font-serif text-2xl md:text-3xl font-light text-charcoal mb-1 leading-tight group-hover:text-champagne transition-colors duration-300">
                  {collection.name}
                </h3>
                <p className="text-taupe/70 text-sm leading-relaxed font-inter mb-4">
                  {collection.description}
                </p>
                <div className="flex items-center gap-2 text-taupe text-xs font-medium tracking-wide uppercase">
                  Explore Collection
                  <ArrowRightIcon className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
