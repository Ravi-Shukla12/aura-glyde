"use client";
import { motion, useReducedMotion } from "framer-motion";
export default function RevealText({ text }: { text: string }) {
 const reduced=useReducedMotion();
 return <span aria-label={text}>{text.split(" ").map((word,i)=><span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pr-[.22em]">
 <motion.span className="inline-block" initial={reduced?false:{y:"100%",opacity:0}} animate={{y:0,opacity:1}} transition={{duration:reduced?0:0.7,delay:reduced?0:i*0.1,ease:[0.23,1,0.32,1]}}>{word}</motion.span>
 </span>)}</span>;
}
