"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
export default function LogoLoader() {
 const reduced=useReducedMotion();
 return <div role="status" aria-label="Loading Aura Glyde" className="flex min-h-[50vh] flex-col items-center justify-center gap-5 bg-ivory">
 <Image quality={90} src="/icons/logo.png" alt="" width={160} height={52} />
 <div className="h-0.5 w-32 overflow-hidden rounded-full bg-sand"><motion.div className="h-full w-1/2 bg-taupe" animate={reduced?{x:0}:{x:["-100%","200%"]}} transition={{duration:1.2,repeat:reduced?0:Infinity,ease:"easeInOut"}} /></div>
 </div>;
}
