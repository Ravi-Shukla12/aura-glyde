"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

export default function BrandStory() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <AnimationWrapper className="mb-10">
              <SectionLabel text="Brand Story" />
            </AnimationWrapper>
            <AnimationWrapper className="mb-10" delay={0.1}>
              <SectionHeading
                heading="A Vision of Timeless Interiors."
                description="Aura Glyde brings together refined aesthetics, thoughtful functionality and modern window solutions to create spaces that feel more comfortable, elegant and personal."
                textAlign="left"
              />
            </AnimationWrapper>

            <Link
              href="/about"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-charcoal/30 bg-transparent text-charcoal text-sm font-medium tracking-wide hover:bg-charcoal hover:text-white transition-all duration-300 ease-out"
            >
              Discover Our Story
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="hidden lg:block relative">
            <div className="aspect-[4/5] overflow-hidden bg-sand/30 rounded-xl shadow-lg">
              <Image quality={90} 
                src="/images/hd/2.webp"
                alt="Architectural interior photography for brand story"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1200px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal/40 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
