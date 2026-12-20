import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";
import { GALLERY_ITEMS } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Inspiration — Aura Glyde",
  description: "Premium interior inspiration and project gallery by Aura Glyde.",
};

export default function InspirationPage() {
  return (
    <div className="flex flex-col h-full bg-ivory">
      
      <main className="flex-1">
        <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
          <div className="absolute inset-0">
            <Image
              src="/images/image_3.jpg"
              alt="Luxury interior inspiration"
              fill
              className="object-cover object-center opacity-50"
              sizes="100vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-charcoal/60" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <AnimationWrapper className="mb-8">
              <SectionLabel text="Inspiration Gallery" />
            </AnimationWrapper>
            <AnimationWrapper className="mb-12" delay={0.1}>
              <SectionHeading
                heading="Spaces That Inspire"
                description="Explore beautiful interiors and discover new possibilities for your windows."
                textAlign="center"
              />
            </AnimationWrapper>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, i) => (
              <AnimationWrapper key={item} delay={i * 0.06} className="group relative block overflow-hidden rounded-xl">
                <Link href="/inspiration" className="block">
                  <div className="aspect-[4/5] relative overflow-hidden bg-sand/30">
                    <Image
                      src={"/images/image_" + (i + 1) + ".jpg"}
                      alt={item}
                      fill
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
      </main>
      
    </div>
  );
}