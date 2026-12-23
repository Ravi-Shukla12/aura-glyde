"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
type GalleryItem={title:string;description:string;image:string;href?:string};
export default function ExpandingGallery({items}:{items:readonly GalleryItem[]}) {
 const [active,setActive]=useState(0);
 const reduced=useReducedMotion();
 return <div className="expanding-gallery" aria-label="Explore interior spaces">
 {items.map((item,i)=><motion.article key={item.title}
 onHoverStart={()=>setActive(i)}
 animate={{flexGrow:active===i?5:1}}
 transition={{flexGrow:{duration:reduced?0:0.7,ease:[0.22,1,0.36,1]}}}
 className={`expanding-panel ${active===i?"is-active":""}`}>
 <Image quality={90} src={item.image} alt="" fill sizes="(max-width: 767px) 100vw, 65vw" className="expanding-photo" />
 <div className="expanding-shade" />
 <button type="button" className="expanding-trigger" aria-expanded={active===i}
 onFocus={()=>setActive(i)} onClick={()=>setActive(i)} aria-label={`Expand ${item.title}`}>
 
 <span className="expanding-title">{item.title}</span>
 </button>
 {active===i && <motion.div className="expanding-detail" initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:0.45,delay:reduced?0:0.15}}>
 <p>{item.description}</p><Link href={item.href||"/inspiration"}>Explore <span aria-hidden>↗</span></Link>
 </motion.div>}
 </motion.article>)}
 </div>;
}
