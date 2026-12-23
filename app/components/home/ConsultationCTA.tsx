"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

export default function ConsultationCTA() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32 border-t border-sand/50">
      <div className="absolute inset-0">
        <Image quality={90} 
          src="/images/hd/3.webp"
          alt="Luxury interior background for consultation CTA"
          fill
          className="object-cover object-center opacity-40"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <AnimationWrapper className="mb-8">
          <SectionLabel text="Let's Transform Your Windows" />
        </AnimationWrapper>
        <AnimationWrapper className="mb-12" delay={0.1}>
          <SectionHeading
            heading="Let's Transform Your Windows."
            description="Bring your vision to life with beautifully designed window coverings tailored to your space."
            textAlign="center"
          />
        </AnimationWrapper>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/consultation"
            className="group h-12 px-8 items-center justify-center gap-2 bg-white text-charcoal font-medium tracking-wide hover:bg-charcoal hover:text-white hover:-translate-y-0.5 transition-all duration-300 ease-out"
          >
            Book a Consultation
            <ArrowRightIcon className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="group h-12 px-8 items-center justify-center gap-2 rounded-full border border-white/40 bg-transparent text-white font-medium tracking-wide hover:bg-white hover:text-charcoal hover:-translate-y-0.5 transition-all duration-300 ease-out"
          >
            Contact Our Team
            <ArrowRightIcon className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
