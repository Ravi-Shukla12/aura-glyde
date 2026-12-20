"use client";
import ExpandingGallery from "@/components/ui/ExpandingGallery";
import { DESIGN_SPACES } from "@/lib/constants";
import { SectionHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { AnimationWrapper } from "@/components/ui/AnimationWrapper";
export default function DesignSolutions() {
 return <section className="bg-ivory py-24 md:py-32"><div className="mx-auto max-w-7xl px-6">
 <AnimationWrapper className="mb-12"><SectionLabel text="Design Your Perfect Space" />
 <SectionHeading heading="Designed Around Your Lifestyle." description="Explore window solutions tailored to your interior, lighting preferences and lifestyle." textAlign="left" /></AnimationWrapper>
 <ExpandingGallery items={DESIGN_SPACES} />
 </div></section>;
}
