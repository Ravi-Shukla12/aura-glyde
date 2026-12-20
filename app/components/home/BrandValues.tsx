"use client";

import { motion } from "framer-motion";
import { BRAND_VALUES } from "@/lib/constants";


export default function BrandValues() {
  return (
    <section className="bg-white border-y border-sand/50 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0 border-r border-sand/30 pr-12 md:pr-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 border-l border-sand pl-8"
          >
            <span className="w-px h-8 bg-taupe/40" />
            <span className="font-serif text-3xl font-light text-charcoal tracking-tight">4</span>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-12 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {BRAND_VALUES.map((value, i) => (
            <div key={i} className="text-center">
              <div className="w-10 h-10 rounded-full border border-sand/50 flex items-center justify-center mx-auto mb-4 bg-ivory/50">
                <span className="text-taupe text-[0.9rem]">{i + 1}</span>
              </div>
              <h4 className="font-serif text-xl md:text-2xl font-light text-charcoal mb-2 leading-tight">
                {value.title}
              </h4>
              <p className="text-taupe/70 text-sm leading-relaxed font-inter">{value.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
