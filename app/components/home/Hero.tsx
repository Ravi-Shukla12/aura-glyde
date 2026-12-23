"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
export default function Hero() {
 const ref=useRef<HTMLElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
 const y=useTransform(scrollYProgress,[0,1],["0%","18%"]);
 return <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-charcoal text-white">
 <motion.div className="absolute inset-0" style={{y:reduced?0:y}}>
 <motion.div className="absolute inset-0" initial={{scale:reduced?1:1.08}} animate={{scale:1}} transition={{duration:reduced?0:18,ease:"easeOut"}}>
 <Image quality={90} src="/images/hd/1.webp" alt="Luxury interior with floor-to-ceiling windows" fill priority sizes="100vw" className="object-cover" />
 </motion.div></motion.div>
 <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-charcoal/10" />
 <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
 <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-36 md:px-12">
 <motion.p initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-champagne">Window Coverings Reimagined</motion.p>
 <h1 className="max-w-3xl font-serif text-[clamp(3.1rem,7vw,7rem)] leading-[1.04] tracking-[-0.04em]">
 {["Elevate","Your","Space","with","Timeless","Elegance."].map((word,i)=><span key={word} className="inline-block overflow-hidden align-bottom pr-[0.22em]"><motion.span className="inline-block" initial={reduced?false:{y:"110%",opacity:0}} animate={{y:0,opacity:1}} transition={{duration:reduced?0:0.85,delay:reduced?0:0.12*i,ease:[0.23,1,0.32,1]}}>{word}</motion.span></span>)}
 </h1>
 <motion.div initial={reduced?false:{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:0.8,delay:reduced?0:0.75}}>
 <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">Discover beautifully crafted blinds, shades, shutters and drapery, thoughtfully designed to transform modern living spaces with comfort, style and intelligent automation.</p>
 <div className="mt-8 flex flex-wrap gap-3">
 <Link href="/products" className="hero-action bg-ivory text-charcoal">Explore Our Collection <span>→</span></Link>
 <Link href="/consultation" className="hero-action border border-white/60 bg-white/10 text-white backdrop-blur-md">Book a Free Consultation <span>→</span></Link>
 </div></motion.div></div>
 <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/80 md:flex">Scroll to explore <span className="h-10 w-px bg-white/60" /></div>
 </section>;
}
