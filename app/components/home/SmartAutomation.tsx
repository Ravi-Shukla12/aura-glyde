"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SMART_FEATURES } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

export default function SmartAutomation() {
  return (
    <section className="bg-white py-24 md:py-32 border-t border-sand/50 border-b border-sand/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="lg:col-span-1">
            <AnimationWrapper className="mb-10">
              <SectionLabel text="Featured Smart Automation" />
            </AnimationWrapper>
            <AnimationWrapper className="mb-10" delay={0.1}>
              <SectionHeading
                heading="Intelligence Meets Elegance."
                description="Experience effortless control with smart motorized window coverings. Adjust natural light, privacy and ambience with convenient automated solutions."
                textAlign="left"
              />
            </AnimationWrapper>

            <div className="space-y-6">
              {SMART_FEATURES.map((feature, i) => (
                <AnimationWrapper
                  key={feature}
                  delay={0.2 + i * 0.1}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center bg-ivory/50 shrink-0">
                    <span className="text-taupe text-[0.9rem]">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-serif text-lg md:text-xl font-light text-charcoal mb-1 leading-tight">
                      {feature}
                    </h4>
                    <p className="text-taupe/70 text-sm font-inter leading-relaxed">
                      Seamlessly integrated control for a refined living experience.
                    </p>
                  </div>
                </AnimationWrapper>
              ))}
            </div>

            <Link
              href="/products/motorized-blinds"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-charcoal/30 bg-transparent text-charcoal text-sm font-medium tracking-wide hover:bg-charcoal hover:text-white transition-all duration-300 ease-out"
            >
              Discover Smart Living
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] overflow-hidden bg-sand/30 rounded-xl shadow-lg">
              <Image quality={90} 
                src="/images/hd/3.webp"
                alt="Smart motorized blinds in a luxury interior"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1200px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/40 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
