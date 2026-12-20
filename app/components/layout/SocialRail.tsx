import { EnvelopeIcon, FacebookIcon, LinkedInIcon } from "@/components/ui/icons";
const url=encodeURIComponent("https://auraglyde.com");
export default function SocialRail() {
 return <aside className="social-rail" aria-label="Share Aura Glyde">
 <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><FacebookIcon /></a>
 <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn"><LinkedInIcon /></a>
 <a href={`https://wa.me/?text=${url}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.3a8.5 8.5 0 1 1 15.6-4.5Z"/><path d="M8.3 7.7c-.9.6-1 1.5-.4 2.8 1.2 2.8 3.2 4.7 6 5.8 1.3.5 2.4-.2 2.8-1.3l-2.6-1.3-1.1 1c-1.8-.8-3-2-3.7-3.6l.9-1.1-1.2-2.4Z"/></svg>
 </a>
 <a href="mailto:hello@auraglyde.com" aria-label="Email Aura Glyde"><EnvelopeIcon /></a>
 </aside>;
}
