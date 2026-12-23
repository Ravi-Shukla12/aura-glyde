import QuoteForm from "./QuoteForm";
import Image from "next/image";
const address="B-660, HQ-27, Sushant Lok-1, Sec-27, Sushant Lok Police Station, Galleria DLF-IV, Gurgaon, 122009, Haryana, India";
const maps="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address);
export default function ConsultationExperience({contact=false}:{contact?:boolean}) {
 return <main className="bg-ivory text-charcoal">
 <section className="consultation-hero">
 <Image quality={90} src="/images/hd/2.webp" alt="" fill priority sizes="100vw" className="object-cover" />
 <div className="absolute inset-0 bg-charcoal/75" />
 <div className="consultation-layout">
 <div className="consultation-intro"><p className="editorial-label text-champagne">Aura Glyde · Design studio</p>
 <h1>{contact?"Contact our studio.":"Book a Consultation."}</h1>
 <p>Tell us about your space. Our design team can help you choose window furnishings that balance light, privacy and comfort.</p>
 <div className="consultation-address"><span>Visit our office</span><address>{address}</address>
 <a href={maps} target="_blank" rel="noreferrer">Get directions ↗</a></div>
 </div>
 <QuoteForm />
 </div></section>
 <section className="office-section"><div><p className="editorial-label">Find us</p><h2>Our Gurgaon Office</h2>
 <p className="mt-5 leading-relaxed text-charcoal/80">{address}</p>
 <a className="editorial-action mt-6" href={maps} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div>
 <iframe title="Map showing Aura Glyde office in Gurgaon" src={"https://maps.google.com/maps?q="+encodeURIComponent(address)+"&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
 </section></main>;
}
