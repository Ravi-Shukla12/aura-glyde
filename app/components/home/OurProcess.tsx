"use client";


import { PROCESS_STEPS } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

export default function OurProcess() {
  return (
    <section className="bg-white py-24 md:py-32 border-t border-sand/50 border-b border-sand/50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimationWrapper className="mb-20">
          <SectionLabel text="Our Process" />
          <SectionHeading
            heading="From Inspiration to Installation."
            description="A seamless journey from your first consultation to the final installation."
            textAlign="left"
          />
        </AnimationWrapper>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-sand/40 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <AnimationWrapper
                key={step.step}
                delay={i * 0.1}
                className="flex flex-col items-center gap-4 relative"
              >
                <div className="relative z-10 w-12 h-12 rounded-full border border-charcoal bg-white flex items-center justify-center">
                  <span className="font-serif text-lg font-light text-charcoal">{step.step}</span>
                </div>
                <div className="text-center max-w-xs">
                  <h4 className="font-serif text-xl md:text-2xl font-light text-charcoal mb-2 leading-tight">
                    {step.title}
                  </h4>
                  <p className="text-taupe/70 text-sm leading-relaxed font-inter">
                    {step.description}
                  </p>
                </div>
              </AnimationWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
