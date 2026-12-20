import Link from "next/link";
export const metadata = { title: "Privacy enquiries | Aura Glyde" };
export default function Page() {
 return <main className="min-h-screen bg-ivory px-6 pb-24 pt-36"><article className="mx-auto max-w-3xl"><h1 className="font-serif text-5xl">Privacy enquiries</h1><p className="my-6 text-charcoal/80">For information about our privacy practices, please contact our team.</p><Link href="/contact" className="hero-action bg-charcoal text-white">Contact our team →</Link></article></main>;
}
