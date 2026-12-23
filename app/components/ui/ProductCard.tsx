"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { cn } from "@/lib/utils";

export interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  href: string;
}

export function ProductCard({ name, description, image, href }: ProductCardProps) {
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden"
    >
      <motion.div
        whileInView={{ y: [20, 0], opacity: [0, 1] }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="aspect-[4/5] relative overflow-hidden bg-sand/20"
      >
        <Image quality={90} 
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <p className="text-taupe/60 text-[0.8rem] md:text-sm tracking-[0.15em] uppercase font-medium mb-1">
            {name}
          </p>
          <p className="text-white text-sm md:text-base font-light leading-tight">
            {description}
          </p>
        </div>
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="flex h-10 items-center justify-center gap-2 rounded-full bg-white/95 backdrop-blur p-1">
            <ArrowRightIcon className="text-charcoal" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export interface SimpleProductCardProps {
  name: string;
  description: string;
  image: string;
  href: string;
  variant?: "minimal";
}

export function SimpleProductCard({
  name,
  description,
  image,
  href,
  variant = "minimal",
}: SimpleProductCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative block overflow-hidden bg-white border border-sand/40 transition-all duration-300 hover:border-champagne/60 hover:shadow-soft",
        variant === "minimal" && "p-6"
      )}
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-sand/20 mb-4">
        <Image quality={90} 
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          priority={false}
        />
      </div>
      <h3 className="font-serif text-2xl md:text-3xl font-light text-charcoal mb-2 leading-tight group-hover:text-champagne transition-colors duration-300">
        {name}
      </h3>
      <p className="text-taupe/70 font-body text-sm leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex items-center gap-2 text-taupe text-xs font-medium tracking-wide uppercase">
        Explore {name}
        <ArrowRightIcon className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  );
}
