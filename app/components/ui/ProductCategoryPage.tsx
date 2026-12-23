"use client";

import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";

import Image from "next/image";
import { COLLECTIONS } from "@/lib/constants";
import Link from "next/link";


export interface ProductCategoryPageProps {
  category: { name: string; description: string; image: string; heroImage: string };
  features: Array<{ title: string; description: string }>;
  styles: Array<{ name: string; desc: string }>;
  related: Array<{ name: string; href: string }>;
}

export default function ProductCategoryPage({
  category,
  features,
  styles,
  related,
}: ProductCategoryPageProps) {
  return (
    <div className="flex flex-col h-full bg-ivory">
      
      <main className="flex-1">
        <section className="image-hero relative overflow-hidden bg-charcoal py-24 md:py-32">
          <div className="absolute inset-0">
            <Image quality={90} 
              src={category.heroImage}
              alt={category.name}
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-charcoal/75" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
            <AnimationWrapper className="mb-8">
              <SectionLabel text={category.name} />
            </AnimationWrapper>
            <AnimationWrapper className="mb-12" delay={0.1}>
              <SectionHeading
                heading={category.description}
                description={`Discover our collection of ${category.name.toLowerCase()}, crafted for premium interiors.`}
                textAlign="center"
              />
            </AnimationWrapper>
          </div>
        </section>
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <AnimationWrapper className="mb-10">
                <h3 className="font-serif text-3xl md:text-4xl font-light text-charcoal mb-4 leading-tight">
                  Features &amp; Benefits
                </h3>
              </AnimationWrapper>
              <div className="space-y-8">
                {features.map((feature, i) => (
                  <AnimationWrapper
                    key={feature.title}
                    delay={0.1 + i * 0.1}
                    className="flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-full border border-sand/50 flex items-center justify-center bg-ivory/50 shrink-0">
                      <span className="text-taupe text-xs font-medium">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-light text-charcoal mb-1">{feature.title}</h4>
                      <p className="text-taupe/70 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </AnimationWrapper>
                ))}
              </div>
            </div>

            <div className="lg:order-1 relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand/30 rounded-xl shadow-lg">
                <Image quality={90} 
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1200px) 50vw, 25vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>

        <section className="bg-white py-24 md:py-32 border-t border-sand/50 border-b border-sand/50">
          <div className="max-w-7xl mx-auto px-6">
            <AnimationWrapper className="mb-16">
              <SectionHeading
                heading="Available Styles &amp; Materials."
                description="Choose from a curated range of options to match your interior."
                textAlign="left"
              />
            </AnimationWrapper>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {styles.map((item, i) => (
                <AnimationWrapper key={item.name} delay={i * 0.08} className="p-8 rounded-xl bg-ivory/30 border border-sand/50">
                  <h4 className="font-serif text-xl font-light text-charcoal mb-2">{item.name}</h4>
                  <p className="text-taupe/70 text-sm leading-relaxed">{item.desc}</p>
                </AnimationWrapper>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ivory py-24 md:py-32 border-t border-sand/50">
          <div className="max-w-7xl mx-auto px-6">
            <AnimationWrapper className="mb-16">
              <SectionHeading
                heading="Related Collections."
                description="Explore complementary window covering styles for your home."
                textAlign="left"
              />
            </AnimationWrapper>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <AnimationWrapper key={item.name} className="group block">
                  <Link href={item.href} className="block">
                    <div className="aspect-[4/5] relative overflow-hidden bg-sand/30 mb-4 rounded-xl">
                      <Image quality={90} 
                        src={COLLECTIONS.find(c=>c.href===item.href)?.image ?? category.image}
                        alt={item.name}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-light text-charcoal mb-1 group-hover:text-champagne transition-colors">
                      {item.name}
                    </h3>
                  </Link>
                </AnimationWrapper>
              ))}
            </div>
          </div>
        </section>

        <section className="relative bg-charcoal py-20 md:py-28 text-center overflow-hidden">
          <div className="absolute inset-0">
            <Image quality={90} 
              src={category.heroImage}
              alt="Interior background"
              fill
              className="object-cover object-center opacity-30"
              sizes="100vw"
              priority={false}
            />
          </div>
          <div className="image-hero relative z-10 max-w-2xl mx-auto px-6">
            <AnimationWrapper className="mb-8">
              <SectionLabel text="Ready to Begin?" />
            </AnimationWrapper>
            <AnimationWrapper className="mb-12" delay={0.1}>
              <SectionHeading
                heading="Book Your Consultation."
                description={`Speak with our design team about ${category.name.toLowerCase()} for your space.`}
                textAlign="center"
              />
            </AnimationWrapper>
            <Link
              href="/consultation"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/40 bg-transparent text-white font-medium tracking-wide hover:bg-white hover:text-charcoal hover:-translate-y-0.5 transition-all duration-300 ease-out"
            >
              Book a Consultation
            </Link>
          </div>
        </section>
      </main>
      
    </div>
  );
}