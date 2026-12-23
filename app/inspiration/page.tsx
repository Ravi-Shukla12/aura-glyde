import Image from "next/image";
import Link from "next/link";
import { inspirations, editorialImage } from "@/lib/editorialContent";
export const metadata={title:"Inspiration — Aura Glyde",description:"Explore window furnishing ideas for living rooms, bedrooms and modern workplaces."};
export default function InspirationPage() {
 return <main className="editorial-interior"><p className="editorial-label">Interior journal</p><h1>Spaces That Inspire.</h1>
 <p className="interior-lead">Explore how texture, proportion and daylight come together in different interiors.</p>
 <div className="interior-card-grid">{inspirations.map(s=><Link className="interior-card" key={s.slug} href={"/inspiration/"+s.slug}>
 <div className="interior-card-photo"><Image src={editorialImage(s.image)} alt="" fill quality={90} sizes="(max-width: 767px) 100vw, 33vw" /></div>
 <h2>{s.title} <span aria-hidden>↗</span></h2><p>{s.intro}</p></Link>)}</div>
 </main>;
}
