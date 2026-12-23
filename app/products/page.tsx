import Link from "next/link";
import Image from "next/image";
import { COLLECTIONS } from "@/lib/constants";
export const metadata = { title: "Window Collections | Aura Glyde" };
export default function Products() {
 return <main className="bg-ivory px-6 pb-24 pt-36"><div className="mx-auto max-w-7xl">
 <h1 className="font-serif text-5xl md:text-7xl">Window Collections</h1>
 <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{COLLECTIONS.map(c=><Link key={c.href} href={c.href} className="group"><div className="relative aspect-[4/5] overflow-hidden"><Image quality={90} src={c.image} alt={c.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div><h2 className="mt-4 font-serif text-2xl">{c.name}</h2><p className="mt-2 text-sm text-charcoal/75">{c.description}</p></Link>)}</div>
 </div></main>;
}
