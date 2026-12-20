"use client";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/components/ui/useMediaQuery";
import SmartLivingSequence from "@/components/home/SmartLivingSequence";
import PhilosophySlider from "@/components/home/PhilosophySlider";
import InteriorFilmstrip from "@/components/home/InteriorFilmstrip";
import ExpandingGallery from "@/components/ui/ExpandingGallery";

const image=(n:number)=>`/images/editorial/${n}.webp`;
const collections=[
 ["Roller Blinds","/products/roller-blinds",1],["Roman Shades","/products/roman-blinds",2],
 ["Venetian Blinds","/products/venetian-blinds",3],["Wooden Blinds","/products/wooden-blinds",4],
 ["Premium Drapery","/products/curtains",5],["Window Shutters","/products/shutters",6],
 ["Motorized Solutions","/products/motorized-blinds",7]
] as const;

const features=[
 ["Thoughtful Craftsmanship","Material, proportion and finish come together in every detail."],
 ["Tailored Aesthetics","Window furnishings designed around the character of your space."],
 ["Intelligent Innovation","Integrated controls make changing light effortless."],
 ["Dedicated Expertise","Personal guidance from the first conversation to installation."]
];
const steps=[
 ["Consultation","Understanding your space and preferences."],["Measurement","Precision measurements for a perfect fit."],
 ["Customization","Selecting materials, finishes and solutions."],["Installation","Professional installation and final detailing."]
];
function Reveal({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}) {
 const reduced=useReducedMotion();
 return <motion.div className={className} initial={reduced?false:{opacity:0,y:34}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:reduced?0:0.85,delay:reduced?0:delay,ease:[0.23,1,0.32,1]}}>{children}</motion.div>;
}
function Label({children}:{children:React.ReactNode}) { return <p className="editorial-label">{children}</p>; }
function Photo({n,alt,className="",priority=false}:{n:number;alt:string;className?:string;priority?:boolean}) {
 const reduced=useReducedMotion();
 const photo=<Image src={image(n)} alt={alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 65vw" className={`editorial-photo ${className}`} />;
 return priority ? photo : <motion.div className="absolute inset-0" initial={reduced?false:{clipPath:"inset(0 0 8% 0)",opacity:0.85}} whileInView={{clipPath:"inset(0 0 0% 0)",opacity:1}} viewport={{once:true,amount:0.15}} transition={{duration:reduced?0:1.1,ease:[0.23,1,0.32,1]}}>{photo}</motion.div>;
}
function Action({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}) {
 return <Link href={href} className={`editorial-action ${light?"light":""}`}>{children}<span aria-hidden>↗</span></Link>;
}
function MagneticAction({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}) {
 const reduced=useReducedMotion();
 const x=useMotionValue(0), y=useMotionValue(0);
 const sx=useSpring(x,{stiffness:220,damping:22}), sy=useSpring(y,{stiffness:220,damping:22});
 function move(e:React.PointerEvent<HTMLDivElement>) {
  if(reduced || e.pointerType!=="mouse" || !window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
  const r=e.currentTarget.getBoundingClientRect();
  x.set((e.clientX-r.left-r.width/2)*0.09); y.set((e.clientY-r.top-r.height/2)*0.14);
 }
 return <motion.div style={{x:sx,y:sy}} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}} onPointerCancel={()=>{x.set(0);y.set(0)}}>
 <Action href={href} light={light}>{children}</Action></motion.div>;
}
const headlines=["Define the way we live.","Control the light.","Elevate your space.","Redefine your comfort."];
function Hero() {
 const ref=useRef<HTMLElement>(null);
 const reduced=useReducedMotion();
 const [index,setIndex]=useState(0);
 const [paused,setPaused]=useState(false);
 const mouseX=useMotionValue(0), mouseY=useMotionValue(0);
 const mx=useSpring(mouseX,{stiffness:65,damping:24}), my=useSpring(mouseY,{stiffness:65,damping:24});
 const fx=useTransform(mx,v=>v*0.25), fy=useTransform(my,v=>v*0.25);
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
 const backgroundY=useTransform(scrollYProgress,[0,1],["0%","12%"]);
 const backgroundScale=useTransform(scrollYProgress,[0,1],[1,1.04]);
 const contentY=useTransform(scrollYProgress,[0,1],[0,-65]);
 const contentOpacity=useTransform(scrollYProgress,[0,0.8],[1,0]);
 const shadeOpacity=useTransform(scrollYProgress,[0,1],[1,0.75]);
 const scrollEnabled=useMediaQuery("(min-width: 768px)");
 useEffect(()=>{
  if(reduced || paused) return;
  const timer=window.setInterval(()=>{if(!document.hidden && ref.current && ref.current.getBoundingClientRect().bottom>0) setIndex(i=>(i+1)%headlines.length)},4500);
  return ()=>window.clearInterval(timer);
 },[reduced,paused]);
 function move(e:React.PointerEvent<HTMLElement>) {
  if(reduced || e.pointerType!=="mouse" || !window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
  const r=e.currentTarget.getBoundingClientRect();
  mouseX.set(((e.clientX-r.left)/r.width-.5)*20);
  mouseY.set(((e.clientY-r.top)/r.height-.5)*12);
 }
 return <section ref={ref} className="showroom-hero" onPointerMove={move} onPointerLeave={()=>{mouseX.set(0);mouseY.set(0)}}>
 <motion.div className="absolute inset-0" style={{y:reduced||!scrollEnabled?0:backgroundY,scale:reduced||!scrollEnabled?1:backgroundScale}}>
 <motion.div className="absolute inset-0" style={{x:reduced?0:mx,y:reduced?0:my}}>
 <motion.div className="absolute inset-0" initial={{scale:1,opacity:reduced?1:0}} animate={{scale:reduced?1:[1,1.07],opacity:1}}
 transition={{scale:{duration:24,ease:"easeInOut"},opacity:{duration:reduced?0:1.4}}}>
 <Photo n={1} alt="Contemporary living space with natural light" priority />
 </motion.div></motion.div></motion.div>
 <motion.div className="hero-shade" style={{opacity:reduced||!scrollEnabled?1:shadeOpacity}} />
 <motion.div className="hero-content" style={{y:reduced||!scrollEnabled?0:contentY,opacity:reduced||!scrollEnabled?1:contentOpacity}}>
 <motion.div initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:reduced?0:0.15}} className="hero-brand">AURA GLYDE <span /> Architectural Window Furnishings</motion.div>
 <motion.div style={{x:reduced?0:fx,y:reduced?0:fy}}>
 <h1 className="cinematic-headline">
 <motion.span className="headline-static" initial={reduced?false:{y:"18%",opacity:0}} animate={{y:0,opacity:1}} transition={{duration:reduced?0:0.95,ease:[0.23,1,0.32,1]}}>Windows</motion.span>
 <span className="headline-rotator">
 {headlines.map(t=><span className="headline-sizer" aria-hidden="true" key={t}>{t}</span>)}
 <AnimatePresence mode="wait" initial={false}>
 <motion.span key={headlines[index]} className="headline-phrase"
 initial={reduced?false:{y:"65%",opacity:0,filter:"blur(4px)"}}
 animate={{y:0,opacity:1,filter:"blur(0px)"}}
 exit={reduced?{opacity:0}:{y:"-55%",opacity:0,filter:"blur(3px)"}}
 transition={{duration:reduced?0:0.65,ease:[0.23,1,0.32,1]}}>{headlines[index]}</motion.span>
 </AnimatePresence>
 </span>
 </h1></motion.div>
 <motion.div initial={reduced?false:{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.85,delay:reduced?0:0.65}}>
 <p className="hero-description">Bring light, texture and timeless elegance into your space with thoughtfully designed window coverings and intelligent automation.</p>
 <div className="mt-8 flex flex-wrap gap-3"><MagneticAction href="/products" light>Discover our collection</MagneticAction><MagneticAction href="/consultation">Schedule a consultation</MagneticAction></div>
 </motion.div>
 </motion.div>
 <div className="hero-scroll"><button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume headline animation":"Pause headline animation"}>{paused?"Play motion":"Pause motion"}</button><span>Scroll to explore</span><motion.i animate={reduced?{}:{scaleY:[0.35,1,0.35]}} transition={{duration:2,repeat:Infinity}} /></div>
 </section>;
}
function Philosophy() {
 return <section className="showroom-section philosophy">
 <Reveal><Label>The Aura Glyde philosophy</Label><h2>The Beauty of Light.<br/><em>The Art of Living.</em></h2>
 <p className="editorial-copy">We believe the right window treatment transforms more than a room. It shapes the light, enhances privacy and creates an atmosphere that feels uniquely yours.</p>
 <Action href="/about">Our story</Action></Reveal>
 <Reveal className="philosophy-art" delay={0.12}><PhilosophySlider /></Reveal>
 </section>;
}
function CollectionShowcase() {
 return <section className="showroom-section collection-section">
 <Reveal className="section-intro"><div><Label>Collections</Label><h2>A Collection of Distinction.</h2></div><p className="editorial-copy">Thoughtfully designed window solutions for spaces that deserve something exceptional.</p></Reveal>
 <div className="collection-grid">{collections.map(([name,href,n],i)=><Reveal key={name} className={`collection-item item-${i}`} delay={(i%2)*0.08}>
 <Link href={href} className="editorial-card"><div className="photo-frame"><Photo n={n} alt={name+" interior inspiration"} /><div className="photo-vignette" />
 <div className="card-overlay"><span>Collection</span><b aria-hidden>↗</b></div></div>
 <div className="card-caption"><h3>{name}</h3><span>↗</span></div></Link></Reveal>)}</div>
 </section>;
}
function SpaceExperience() {
 const items=[
 {title:"Residential Interiors",description:"Tailored window furnishings for the modern home.",image:image(2),href:"/solutions/residential"},
 {title:"Modern Workspaces",description:"Light and privacy for focused, comfortable spaces.",image:image(4),href:"/solutions/commercial"},
 {title:"Luxury Hospitality",description:"Considered window solutions for welcoming interiors.",image:image(5),href:"/solutions/commercial"},
 {title:"Modern Villas",description:"Balance expansive glazing with tailored light control.",image:image(7),href:"/solutions/light-management"}
 ];
 return <section className="showroom-section"><Reveal className="section-intro"><div><Label>Interior experiences</Label><h2>Spaces in Focus.</h2></div><p className="editorial-copy">Explore the possibilities for your space.</p></Reveal>
 <ExpandingGallery items={items} /></section>;
}
function Purpose() {
 return <section className="purpose-section"><div className="showroom-section">
 <Reveal><Label>Why Aura Glyde</Label><h2>Designed with Purpose.<br/><em>Made for Living.</em></h2></Reveal>
 <div className="purpose-list">{features.map(([title,desc],i)=><Reveal key={title} delay={i*0.06} className="purpose-row"><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
 </div></section>;
}
function Process() {
 return <section className="showroom-section process-section"><Reveal><Label>Our process</Label><h2>A Thoughtful Journey<br/>from Vision to Reality.</h2></Reveal>
 <div className="process-track">{steps.map(([title,desc],i)=><Reveal key={title} delay={i*0.12} className="process-step"><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></Reveal>)}</div>
 </section>;
}
function Testimonials() {
 const [index,setIndex]=useState(0);
 const quotes=["A beautifully considered space begins with light.","The right window treatment brings warmth and balance to a room.","Thoughtful automation makes everyday living feel effortless."];
 return <section className="showroom-section quote-section"><Reveal><Label>Design perspectives</Label>
 <blockquote key={index}>“{quotes[index]}”</blockquote><p className="editorial-label">Editorial placeholder · {index+1} / {quotes.length}</p>
 <div className="mt-6 flex gap-3"><button aria-label="Previous quote" onClick={()=>setIndex((index+quotes.length-1)%quotes.length)}>←</button><button aria-label="Next quote" onClick={()=>setIndex((index+1)%quotes.length)}>→</button></div>
 </Reveal></section>;
}
function FinalCTA() {
 return <section className="final-cta"><Reveal><Label>Begin your project</Label><h2>A More Beautiful Way to Live.</h2>
 <p>Let’s create spaces that reflect your style and elevate everyday living.</p><Action href="/consultation" light>Book a consultation</Action></Reveal></section>;
}
export default function EditorialHome() {
 const {scrollYProgress}=useScroll();const reduced=useReducedMotion();
 return <div className="showroom"><motion.div aria-hidden className="scroll-progress" style={{scaleX:reduced?0:scrollYProgress}} />
 <Hero/><SpaceExperience/><Philosophy/><CollectionShowcase/><SmartLivingSequence/><InteriorFilmstrip/><Purpose/><Process/><Testimonials/><FinalCTA/></div>;
}
