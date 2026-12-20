import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { SOLUTIONS_DROPDOWN, INSPIRATION_DROPDOWN } from "@/lib/constants";
export function generateStaticParams() {
 return [...SOLUTIONS_DROPDOWN, ...INSPIRATION_DROPDOWN].map(e=>({section:e.href.slice(1).split("/")}))
 .concat([{section:["solutions"]},{section:["products","vertical-blinds"]}]);
}
type Props = { params: Promise<{ section: string[] }> };
export default async function SectionPage({ params }: Props) {
 const { section } = await params;
 const entries = [...SOLUTIONS_DROPDOWN, ...INSPIRATION_DROPDOWN];
 const entry = entries.find(e=>e.href === "/" + section.join("/"));
 const isSolutions = section.join("/") === "solutions";
 const isVertical = section.join("/") === "products/vertical-blinds";
 if (!entry && !isSolutions && !isVertical) notFound();
 const title = entry?.name ?? (isVertical ? "Vertical Blinds" : "Design Solutions");
 return <main className="bg-ivory px-6 pb-24 pt-36"><div className="mx-auto max-w-5xl">
 <p className="text-xs uppercase tracking-[.25em] text-charcoal/70">Aura Glyde</p>
 <h1 className="mt-4 font-serif text-5xl md:text-7xl">{title}</h1>
 <div className="relative mt-10 aspect-[16/8] overflow-hidden"><Image src="/images/image_2.jpg" alt="Refined interior" fill sizes="100vw" className="object-cover" /></div>
 {isSolutions && <div className="mt-8 grid gap-4 sm:grid-cols-2">{SOLUTIONS_DROPDOWN.map(e=><Link className="border border-sand p-4 hover:bg-sand/30" key={e.href} href={e.href}>{e.name} →</Link>)}</div>}
 <Link href="/consultation" className="hero-action mt-8 bg-charcoal text-white">Book a consultation →</Link>
 </div></main>;
}
