"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
const slides=[2,4,5];
export default function PhilosophySlider() {
 const [index,setIndex]=useState(0);
 const reduced=useReducedMotion();
 useEffect(()=>{
  if(reduced)return;
  const timer=window.setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%slides.length)},4500);
  return ()=>window.clearInterval(timer);
 },[reduced]);
 return <div className="photo-frame philosophy-slide-frame">
 <AnimatePresence initial={false}>
 <motion.div key={index} className="absolute inset-0" initial={reduced?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:0.55}}>
 <Image quality={90} src={`/images/hd/${slides[index]}.webp`} alt="Architectural interior in natural light" fill sizes="(max-width: 767px) 100vw, 42vw" className="object-cover" />
 </motion.div></AnimatePresence>
 </div>;
}
