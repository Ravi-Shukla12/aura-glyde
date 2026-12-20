"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  heading: string;
  description?: string;
  headingClassName?: string;
  descriptionClassName?: string;
  className?: string;
  textAlign?: "left" | "center";
}

export function SectionHeading({
  heading,
  description,
  headingClassName,
  descriptionClassName,
  className,
  textAlign = "center",
}: SectionHeadingProps) {
  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
  };

  return (
    <section className={cn("mb-16", className)}>
      <div className={cn("flex flex-col", alignClasses[textAlign], "gap-4", "max-w-3xl mx-auto")}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className={cn(
            "font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-charcoal mb-2 leading-tight",
            headingClassName
          )}
        >
          {heading}
        </motion.h2>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
            className={cn(
              "text-lg md:text-xl text-taupe/80 font-body leading-relaxed",
              descriptionClassName
            )}
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}

export function SectionLabel({ text }: { text: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="inline-block px-4 py-1.5 rounded-full bg-sand/30 border border-sand/50 text-taupe text-[0.75rem] md:text-sm font-medium tracking-[0.25em] uppercase mb-6"
    >
      {text}
    </motion.span>
  );
}
