import Image from "next/image";
import Link from "next/link";
import { editorialImage } from "@/lib/editorialContent";
export const metadata={title:"Our Story — Aura Glyde",description:"Discover Aura Glyde's approach to tailored window furnishings, natural light and intelligent control."};
export default function AboutPage() {
 return <main className="editorial-interior"><p className="editorial-label">Our story</p><h1>A Vision of Timeless Interiors.</h1>
 <p className="interior-lead">Aura Glyde brings together the warmth of considered materials and the ease of modern window control.</p>
 <div className="interior-detail-photo"><Image src={editorialImage("1")} alt="Sunlit contemporary living space" fill priority quality={90} sizes="100vw" /></div>
 <div className="interior-detail-copy"><div><p className="editorial-label">Our approach</p><h2>Designed around light.</h2></div><div><p>We begin with the room itself. Its proportions, orientation and daily rhythms guide the choice of shades, blinds or drapery. The result is a tailored treatment that feels at home in the architecture.</p>
 <p>From the first conversation through measurement, material selection and installation, we help bring the details together.</p>
 <Link className="editorial-action" href="/consultation">Start a conversation <span aria-hidden>↗</span></Link></div></div>
 <div className="interior-detail-photo"><Image src={editorialImage("window-3")} alt="Detail of adjustable window slats" fill quality={90} sizes="100vw" /></div>
 </main>;
}
