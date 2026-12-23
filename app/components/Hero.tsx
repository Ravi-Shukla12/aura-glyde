"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  cubicBezier,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const easePremium = cubicBezier(0.23, 1, 0.32, 1);

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easePremium },
  },
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const parallaxRange = prefersReducedMotion ? 0 : 24;

  const bgX = useSpring(
    useTransform(mouseX, [-1, 1], [-parallaxRange, parallaxRange]),
    { stiffness: 100, damping: 20 }
  );
  const bgY = useSpring(
    useTransform(mouseY, [-1, 1], [-parallaxRange, parallaxRange]),
    { stiffness: 100, damping: 20 }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-ivory"
      onPointerMove={handlePointerMove}
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ x: bgX, y: bgY }}
        animate={
          prefersReducedMotion
            ? {}
            : {
                scale: [1, 1.04, 1],
                transition: {
                  duration: 20,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
      >
        <Image quality={90} 
          src="/images/hd/1.webp"
          alt="Luxury interior with floor-to-ceiling windows and premium curtains"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1816]/8 to-[#1a1816]/50" />
      </motion.div>

      <motion.div
        className="absolute top-0 left-0 w-[18%] h-full -z-10 bg-gradient-to-r from-[#1a1816]/25 via-transparent to-transparent pointer-events-none"
        animate={
          prefersReducedMotion
            ? {}
            : {
                x: [-6, 6, -6],
                y: [-4, 4, -4],
                transition: { duration: 14, repeat: Infinity, ease: "easeInOut" },
              }
        }
      />
      <motion.div
        className="absolute top-0 right-0 w-[18%] h-full -z-10 bg-gradient-to-l from-[#1a1816]/25 via-transparent to-transparent pointer-events-none"
        animate={
          prefersReducedMotion
            ? {}
            : {
                x: [6, -6, 6],
                y: [4, -4, 4],
                transition: { duration: 14, repeat: Infinity, ease: "easeInOut" },
              }
        }
      />

      <motion.div
        className="absolute top-[-20%] left[-10%] w-[90vw] h-[90vw] rounded-full bg-[#c4a46b]/20 blur-[160px] pointer-events-none -z-10 md:w-[110vw] md:h-[110vw] md:top[-25%] md:left[-15%]"
        animate={
          prefersReducedMotion
            ? {}
            : {
                opacity: [0.25, 0.6, 0.25],
                scale: [0.95, 1.08, 0.95],
                transition: { duration: 13, repeat: Infinity, ease: "easeInOut" },
              }
        }
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            variants={itemVariants}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: easePremium },
            }}
            viewport={{ once: true, amount: prefersReducedMotion ? 1 : 0.1 }}
            className="inline-block px-5 py-1.5 rounded-full bg-gold/10 text-gold-dark text-[0.75rem] md:text-sm font-medium tracking-[0.3em] uppercase"
          >
            Window Coverings Reimagined
          </motion.div>

          <motion.h1
            variants={itemVariants}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.9, ease: easePremium },
            }}
            viewport={{ once: true, amount: prefersReducedMotion ? 1 : 0.1 }}
            className="font-serif max-w-3xl text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-warm-ink mb-6 leading-[1.02] sm:leading-[1]"
          >
            Elevate Your Space with Timeless Elegance.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.9, ease: easePremium },
            }}
            viewport={{ once: true, amount: prefersReducedMotion ? 1 : 0.1 }}
            className="max-w-xl text-lg md:text-xl text-charcoal/70 mb-10 leading-relaxed"
          >
            Premium blinds, shades, shutters and drapery — designed for modern
            living, with smart automation.
          </motion.p>

          <motion.div
            variants={itemVariants}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.9, ease: easePremium },
            }}
            viewport={{ once: true, amount: prefersReducedMotion ? 1 : 0.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/collections"
              className="group flex h-13 px-8 items-center justify-center gap-2 bg-gold text-warm-ink font-medium tracking-wide rounded-full shadow-lg shadow-gold hover:bg-gold-dark hover:text-white hover:-translate-y-0.5 transition-all duration-300 ease-out"
            >
              Explore Collection
              <span className="group-hover:translate-x-1 transition-transform">›</span>
            </Link>
            <Link
              href="/consultation"
              className="group flex h-13 px-8 items-center justify-center gap-2 rounded-full border border-[#c4a46b]/50 bg-transparent text-warm-ink font-medium tracking-wide hover:bg-gold hover:text-warm-ink hover:-translate-y-0.5 transition-all duration-300 ease-out"
            >
              Book a Free Consultation
              <span className="group-hover:translate-x-1 transition-transform">›</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: prefersReducedMotion ? 1 : 0.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-[bounce_3s_infinite] text-warm-ink/40 text-xs tracking-widest uppercase"
        >
          Scroll
        </motion.div>
      </div>
    </section>
  );
}
