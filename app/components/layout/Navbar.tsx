"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { MenuIcon, XIcon, ChevronDownIcon } from "@/components/ui/icons";
import { PRODUCT_DROPDOWN, SOLUTIONS_DROPDOWN, INSPIRATION_DROPDOWN } from "@/lib/constants";
const links = [
 {name:"Home",href:"/"},
 {name:"Collections",href:"/products",items:PRODUCT_DROPDOWN},
 {name:"Solutions",href:"/solutions",items:SOLUTIONS_DROPDOWN},
 {name:"Inspiration",href:"/inspiration",items:INSPIRATION_DROPDOWN},
 {name:"Our Story",href:"/about"},

];
export default function Navbar() {
 const [scrolled,setScrolled]=useState(false);
 const [navHidden,setNavHidden]=useState(false);
 const [mobile,setMobile]=useState(false);
 const [active,setActive]=useState<string|null>(null);
 const [expanded,setExpanded]=useState<string|null>(null);
 const reduced=useReducedMotion();
 const pathname=usePathname();
 const home=pathname==="/";

 useEffect(()=>{
  let lastY=window.scrollY;
  const scroll=()=>{
   const y=Math.max(0,window.scrollY);
   setScrolled(y>24);
   if(y<=24 || mobile){setNavHidden(false);lastY=y;return;}
   if(Math.abs(y-lastY)>=4){setNavHidden(y>lastY);lastY=y;}
  };
  const frame=window.requestAnimationFrame(()=>{setNavHidden(false);scroll();});
  window.addEventListener("scroll",scroll,{passive:true});
  return ()=>{window.cancelAnimationFrame(frame);window.removeEventListener("scroll",scroll);};
 },[pathname,mobile]);
 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMobile(false);setActive(null)}};
  window.addEventListener("keydown",key); return ()=>window.removeEventListener("keydown",key);
 },[]);
 return <nav aria-label="Main navigation" onFocusCapture={()=>setNavHidden(false)} className={`site-navigation ${navHidden && !mobile?"nav-hidden":""} fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5 ${home && !scrolled?"nav-over-hero":""}` }>
 <motion.div initial={reduced?false:{y:-16,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.65}}
 className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-all transition-[background,box-shadow,border-color] duration-500 md:px-6 ${scrolled?"nav-scrolled border-white/15 bg-charcoal/90 text-white shadow-soft backdrop-blur-xl py-1":home?"border-transparent bg-transparent text-white":"border-sand/70 bg-ivory/95"}`}>
 <Link href="/" onClick={()=>{setActive(null);setMobile(false)}}><Image quality={90} src="/icons/logo.png" alt="Aura Glyde home" width={672} height={512} priority className="brand-logo" /></Link>
 <div className="hidden items-center gap-5 lg:flex xl:gap-8">
 {links.map((link,i)=><motion.div key={link.href} initial={reduced?false:{opacity:0,y:-7}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:reduced?0:0.08+i*0.06}} className="relative flex items-center" onMouseEnter={()=>setActive(link.name)} onMouseLeave={()=>setActive(null)}
 onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setActive(null)}}>
 <Link href={link.href} onFocus={()=>setActive(link.name)} className="nav-link">{link.name}</Link>
 {link.items && <button aria-label={`Show ${link.name} menu`} aria-expanded={active===link.name} onClick={()=>setActive(active===link.name?null:link.name)} className="p-1"><ChevronDownIcon className="h-3 w-3" /></button>}
 <AnimatePresence>{link.items && active===link.name && <motion.div initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:8}} className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3">
 <div className="rounded-xl border border-sand/70 bg-ivory p-2 shadow-lift">{link.items.map(item=><Link key={item.href} href={item.href} onClick={()=>setActive(null)} className="block rounded-lg px-4 py-2.5 text-sm text-charcoal hover:bg-sand/40">{item.name}</Link>)}</div>
 </motion.div>}</AnimatePresence>
 </motion.div>)}
 </div>
 <Link href="/consultation" className="consultation-nav-button hidden md:inline-flex">Book a Consultation</Link>
 <button className="p-2 lg:hidden md:ml-0" aria-label={mobile?"Close menu":"Open menu"} aria-expanded={mobile} onClick={()=>{setMobile(!mobile);setExpanded(null)}}>{mobile?<XIcon/>:<MenuIcon/>}</button>
 </motion.div>
 <AnimatePresence>{mobile && <motion.div initial={reduced?false:{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="mx-auto mt-2 text-charcoal max-h-[75svh] max-w-7xl overflow-y-auto rounded-2xl border border-sand bg-ivory p-5 shadow-lift lg:hidden">
 {links.map(link=><div key={link.href} className="border-b border-sand/60">
 <div className="flex items-center justify-between"><Link href={link.href} onClick={()=>setMobile(false)} className="flex-1 py-3 font-serif text-xl">{link.name}</Link>
 {link.items && <button className="p-3" aria-label={`Expand ${link.name}`} aria-expanded={expanded===link.name} onClick={()=>setExpanded(expanded===link.name?null:link.name)}><ChevronDownIcon className="h-4 w-4" /></button>}</div>
 {expanded===link.name && link.items?.map(item=><Link key={item.href} href={item.href} onClick={()=>setMobile(false)} className="block py-2 pl-4 text-sm">{item.name}</Link>)}
 </div>)}
 <Link href="/consultation" onClick={()=>setMobile(false)} className="consultation-nav-button mt-4 flex justify-center">Book a Consultation</Link>
 </motion.div>}</AnimatePresence>
 </nav>;
}
