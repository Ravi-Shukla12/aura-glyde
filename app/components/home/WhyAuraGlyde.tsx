"use client";

import { WHY_FEATURES } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";
import { ShieldIcon, LeafIcon, LightbulbIcon, UsersIcon } from "@/components/ui/icons";

const FEATURE_ICONS = [ShieldIcon, LeafIcon, LightbulbIcon, UsersIcon];

export default function WhyAuraGlyde() {
  return (
    <section className="bg-white py-24 md:py-32 border-t border-sand/50 border-b border-sand/50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimationWrapper className="mb-20">
          <SectionLabel text="Why Aura Glyde" />
          <SectionHeading
            heading="The Art of Beautiful Living."
            description="At Aura Glyde, we believe window coverings are more than functional additions. They define the atmosphere, comfort and character of your space."
            textAlign="left"
          />
        </AnimationWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {WHY_FEATURES.map((feature, i) => {
            const Icon = FEATURE_ICONS[i];
            return (
              <AnimationWrapper
                key={feature.title}
                delay={i * 0.08}
                className="flex flex-col items-start gap-4 p-8 rounded-xl bg-ivory/30 border border-sand/50"
              >
                <div className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center bg-white">
                  <Icon className="h-5 w-5 text-taupe" />
                </div>
                <h4 className="font-serif text-xl md:text-2xl font-light text-charcoal mb-1 leading-tight">
                  {feature.title}
                </h4>
                <p className="text-taupe/70 text-sm leading-relaxed font-inter">
                  {feature.description}
                </p>
              </AnimationWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
