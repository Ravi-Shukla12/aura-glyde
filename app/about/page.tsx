import Link from "next/link";
export const metadata = {
  title: "About Us — Aura Glyde",
  description: "Premium brand story and craftsmanship by Aura Glyde.",
};
export default function Page() {
 return <main className="min-h-screen bg-ivory px-6 pb-24 pt-36"><article className="mx-auto max-w-3xl space-y-6 [&_h1]:font-serif [&_h1]:text-5xl [&_h1]:md:text-7xl [&_h2]:font-serif [&_h2]:text-3xl [&_p]:leading-relaxed [&_p]:text-charcoal/80 [&_a]:block [&_a]:text-charcoal [&_a]:underline"><h1>A Vision of Timeless Interiors</h1><p>Aura Glyde brings together refined aesthetics, thoughtful functionality and modern window solutions.</p><h2>Our craftsmanship</h2><p>We create tailored window coverings for comfort, privacy and beautiful natural light.</p><Link href="/consultation">Book a consultation →</Link></article></main>;
}
