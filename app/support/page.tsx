import Link from "next/link";
export const metadata = {
  title: "Support — Aura Glyde",
  description: "Customer support by Aura Glyde.",
};
export default function Page() {
 return <main className="min-h-screen bg-ivory px-6 pb-24 pt-36"><article className="mx-auto max-w-3xl space-y-6 [&_h1]:font-serif [&_h1]:text-5xl [&_h1]:md:text-7xl [&_h2]:font-serif [&_h2]:text-3xl [&_p]:leading-relaxed [&_p]:text-charcoal/80 [&_a]:block [&_a]:text-charcoal [&_a]:underline"><h1>Customer Support</h1><p>Get assistance with measurements, installation and maintenance.</p><h2 id="faqs">FAQs</h2><p>Our team can help you choose the right window covering for your space.</p><h2 id="installation">Installation &amp; Measurement</h2><p>Arrange a professional measurement and installation consultation.</p><h2 id="maintenance">Maintenance &amp; Care</h2><p>Contact our team for care guidance specific to your materials.</p><h2 id="service">Service Support</h2><Link href="/contact">Contact our team →</Link></article></main>;
}
