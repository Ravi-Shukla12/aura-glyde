"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/components/ui/useMediaQuery";

const studies=[
 {image:2,title:"Interior volumes"},
 {image:5,title:"Architectural light"},
 {image:8,title:"Quiet bedrooms"},
 {image:4,title:"Material studies"},
 {image:1,title:"Living spaces"},
 {image:7,title:"Modern villas"},
 {image:"study-38899464",title:"Sunlit living"},
 {image:"study-35976078",title:"Sheer curtain light"},
 {image:"study-36197104",title:"Warm shadow patterns"}
];
export default function InteriorFilmstrip() {
 const section=useRef<HTMLElement>(null);
 const viewport=useRef<HTMLDivElement>(null);
 const track=useRef<HTMLDivElement>(null);
 const [distance,setDistance]=useState(0);
 const reduced=useReducedMotion();
 const desktop=useMediaQuery("(min-width: 1024px)");
 const pinned=desktop&&!reduced;
 const {scrollYProgress}=useScroll({target:section,offset:["start start","end end"]});
 const x=useTransform(scrollYProgress,[0,1],[0,-distance]);
 const typeX=useTransform(scrollYProgress,[0,1],["0%","-28%"]);
 useEffect(()=>{
  const view=viewport.current, row=track.current;
  if(!view||!row)return;
  const measure=()=>setDistance(Math.max(0,row.scrollWidth-view.clientWidth));
  measure();
  const observer=new ResizeObserver(measure);
  observer.observe(view); observer.observe(row);
  return ()=>observer.disconnect();
 },[]);
 return <section ref={section} className={`interior-filmstrip ${pinned?"is-pinned":""}`}>
 <div className="filmstrip-stage">
 <header className="filmstrip-heading"><p className="editorial-label">Interior journal</p><h2>Studies in Light.</h2></header>
 <div ref={viewport} className="filmstrip-viewport" tabIndex={pinned?undefined:0} aria-label="Interior photography gallery">
 <motion.div ref={track} className="filmstrip-track" style={{x:pinned?x:0}}>
 {studies.map(study=><figure key={study.title}>
 <div className="filmstrip-image"><Image quality={90} src={`/images/hd/${study.image}.webp`} alt={study.title} fill sizes="(max-width: 1023px) 75vw, 36vw" className="object-cover" /></div>
 <figcaption>{study.title}</figcaption></figure>)}
 </motion.div></div>
 <div className="filmstrip-wordmark" aria-hidden="true"><motion.div style={{x:pinned?typeX:0}}>AURA GLYDE · AURA GLYDE ·</motion.div></div>
 </div></section>;
}
