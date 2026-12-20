"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
export interface AnimationWrapperProps { children: ReactNode; className?: string; delay?: number; once?: boolean }
export function AnimationWrapper({ children, className, delay = 0, once = true }: AnimationWrapperProps) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once, amount: 0.12 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay, ease: [0.23, 1, 0.32, 1] }}>{children}</motion.div>;
}
export function StaggerContainer({ children, className }: { children: ReactNode; className?: string }) {
 return <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}>{children}</motion.div>;
}
export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
 const reduced = useReducedMotion();
 return <motion.div className={className} variants={{ hidden: reduced ? {} : { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.65 } } }}>{children}</motion.div>;
}
