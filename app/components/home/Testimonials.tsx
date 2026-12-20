"use client";


import { StarIcon } from "@/components/ui/icons";
import { TESTIMONIALS } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

export default function Testimonials() {
  return (
    <section className="bg-white py-24 md:py-32 border-t border-sand/50 border-b border-sand/50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimationWrapper className="mb-20">
          <SectionLabel text="Testimonials" />
          <SectionHeading
            heading="Experiences That Speak for Themselves."
            description="Hear from those who have transformed their spaces with Aura Glyde."
            textAlign="left"
          />
        </AnimationWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((testimonial, i) => (
            <AnimationWrapper
              key={testimonial.name}
              delay={i * 0.1}
              className="flex flex-col gap-5 p-10 rounded-xl bg-ivory/30 border border-sand/50"
            >
              <div className="flex items-start gap-3">
                <StarIcon className="h-5 w-5 text-champagne" />
                <span className="text-[0.8rem] text-champagne font-medium">{testimonial.rating}</span>
              </div>
              <p className="font-serif text-lg md:text-xl font-light text-charcoal leading-relaxed">
                “{testimonial.feedback}”
              </p>
              <div className="mt-auto pt-4 border-t border-sand/40">
                <p className="font-serif text-sm md:text-base font-light text-charcoal">{testimonial.name}</p>
                <p className="text-taupe/60 text-xs font-inter tracking-wide uppercase">
                  {testimonial.project}
                </p>
              </div>
            </AnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
