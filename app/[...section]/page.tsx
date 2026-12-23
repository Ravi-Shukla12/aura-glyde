import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { solutions, inspirations, editorialImage } from "@/lib/editorialContent";

type Props = { params: Promise<{ section: string[] }> };
export function generateStaticParams() {
 return [...solutions.map(s=>({section:["solutions",s.slug]})),
  ...inspirations.map(s=>({section:["inspiration",s.slug]})),
  {section:["solutions"]},{section:["products","vertical-blinds"]}];
}
async function Content({params}:Props) {
 const {section}=await params;
 const [group,slug]=section;
 if(section.length>2) notFound();
 if(group==="solutions" && !slug) return <main className="editorial-interior"><p className="editorial-label">Aura Glyde</p><h1>Design Solutions.</h1><p className="interior-lead">Window furnishings shaped around the way you live and work.</p>
 <div className="interior-card-grid">{solutions.map(s=><Link className="interior-card" key={s.slug} href={"/solutions/"+s.slug}><div className="interior-card-photo"><Image src={editorialImage(s.image)} alt="" fill quality={90} sizes="(max-width: 767px) 100vw, 33vw" /></div><h2>{s.title} <span aria-hidden>↗</span></h2><p>{s.intro}</p></Link>)}</div></main>;
 const entry=group==="solutions"?solutions.find(s=>s.slug===slug):group==="inspiration"?inspirations.find(s=>s.slug===slug):undefined;
 if(!entry) {
  if(group==="products" && slug==="vertical-blinds") return <main className="editorial-interior"><p className="editorial-label">Collections</p><h1>Vertical Blinds.</h1><p className="interior-lead">Adjustable vertical panels offer flexible light and privacy control for wide windows and sliding doors.</p><div className="interior-detail-photo"><Image src={editorialImage("window-5")} alt="Window shading inspiration" fill quality={90} sizes="100vw" /></div><Link className="editorial-action" href="/consultation">Book a consultation <span>↗</span></Link></main>;
  notFound();
 }
 return <main className="editorial-interior"><Link className="editorial-label" href={"/"+group}>← {group==="solutions"?"All solutions":"All inspiration"}</Link>
 <h1>{entry.title}.</h1><p className="interior-lead">{entry.intro}</p>
 <div className="interior-detail-photo"><Image src={editorialImage(entry.image)} alt={entry.title+" interior inspiration"} fill priority quality={90} sizes="100vw" /></div>
 <div className="interior-detail-copy"><div><p className="editorial-label">Design notes</p><h2>Considered for your space.</h2></div><div><p>{entry.details}</p>
 {"features" in entry && <ul>{entry.features.map(f=><li key={f}>{f}</li>)}</ul>}
 <Link className="editorial-action" href="/consultation">Book a consultation <span aria-hidden>↗</span></Link></div></div></main>;
}
export default function SectionPage(props:Props) {
 return <Suspense fallback={<main className="editorial-interior"><p>Loading design details…</p></main>}><Content {...props}/></Suspense>;
}
