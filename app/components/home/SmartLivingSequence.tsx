"use client";
import { motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
const scenes=[
 {title:"Intelligent Control",copy:"Set the light just right with intuitive motorized window coverings.",image:2},
 {title:"Effortless Automation",copy:"Let scheduled movements follow the rhythm of your day.",image:4},
 {title:"Personalized Comfort",copy:"Balance privacy and daylight to suit each room and moment.",image:8},
 {title:"Seamless Integration",copy:"Bring window coverings into your connected living experience.",image:6},
 {title:"Light, In Balance",copy:"Enjoy a considered atmosphere from morning through evening.",image:5}
];
export default function SmartLivingSequence() {
 const ref=useRef<HTMLDivElement>(null);
 const current=useRef(0);
 const reduced=useReducedMotion();
 const [active,setActive]=useState(0);
 const [direction,setDirection]=useState(1);
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end end"]});
 useMotionValueEvent(scrollYProgress,"change",value=>{
  const next=Math.max(0,Math.min(scenes.length-1,Math.round(value*(scenes.length-1))));
  if(next!==current.current){setDirection(next>current.current?1:-1);current.current=next;setActive(next);}
 });
 return <section className="smart-fixed-section">
 {reduced ? <div className="smart-fixed-static">
 <header><p className="editorial-label">Intelligence meets design</p><h2>Comfort, Controlled Beautifully.</h2></header>
 {scenes.map(scene=><article key={scene.title}><Image quality={90} src={`/images/hd/${scene.image}.webp`} alt="" width={1000} height={650} /><h3>{scene.title}</h3><p>{scene.copy}</p></article>)}
 </div> : <div ref={ref} className="smart-fixed-scroll"><div className="smart-fixed-stage">
 <div className="smart-fixed-left">
 <header><p className="editorial-label">Intelligence meets design</p><h2>Comfort, Controlled Beautifully.</h2></header>
 <motion.div key={active} className="smart-fixed-caption" initial={{opacity:0,y:direction*12}} animate={{opacity:1,y:0}} transition={{duration:0.25}}>
 <p className="editorial-label">Smart living · {active+1} / {scenes.length}</p>
 <h3>{scenes[active].title}</h3><p>{scenes[active].copy}</p>
 </motion.div>
 <div className="smart-fixed-dots" aria-label={`Scene ${active+1} of ${scenes.length}`}>{scenes.map((s,i)=><span key={s.title} className={i===active?"current":""} />)}</div>
 </div>
 <div className="smart-fixed-image">
 <motion.div key={active} className="absolute inset-0" initial={{clipPath:direction>0?"inset(6% 0 0 0)":"inset(0 0 6% 0)",scale:1.025}} animate={{clipPath:"inset(0 0 0 0)",scale:1}} transition={{duration:0.3,ease:[0.23,1,0.32,1]}}>
 <Image quality={90} src={`/images/hd/${scenes[active].image}.webp`} alt={scenes[active].title+" interior inspiration"} fill loading="eager" sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
 </motion.div></div>
 </div></div>}
 <div className="smart-split-link"><Link href="/products/motorized-blinds" className="editorial-action">Explore smart living <span aria-hidden>↗</span></Link></div>
 </section>;
}
