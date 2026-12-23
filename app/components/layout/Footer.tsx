import Link from "next/link";
import Image from "next/image";
const groups=[
 {title:"Explore",links:[["Home","/"],["Collections","/products"],["Solutions","/solutions"],["Inspiration","/inspiration"],["Our Story","/about"]]},
 {title:"Support",links:[["Contact","/contact"],["Consultation","/consultation"],["FAQs","/support#faqs"],["Installation Support","/support#installation"]]},
 {title:"Information",links:[["Privacy","/privacy"],["Terms & Conditions","/terms"],["Email us","mailto:hello@auraglyde.com"]]}
];
export default function Footer() {
 return <footer className="bg-charcoal text-ivory"><div className="mx-auto max-w-[1600px] px-6 py-16 md:px-[7vw] md:py-24">
 <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
 <div><Link href="/" className="inline-block"><Image quality={90} src="/icons/logo.png" alt="Aura Glyde home" width={672} height={512} className="footer-logo" /></Link><p className="mt-5 max-w-xs leading-relaxed text-ivory/70">Window coverings, thoughtfully designed for modern living.</p></div>
 {groups.map(g=><div key={g.title}><h2 className="mb-5 text-xs uppercase tracking-[.2em] text-champagne">{g.title}</h2><ul className="space-y-3">{g.links.map(([name,href])=><li key={name}><Link href={href} className="text-sm text-ivory/75 transition-colors hover:text-white">{name}</Link></li>)}</ul></div>)}
 </div><p className="mt-16 border-t border-white/20 pt-6 text-xs text-ivory/65">© 2026 Aura Glyde</p>
 </div></footer>;
}
