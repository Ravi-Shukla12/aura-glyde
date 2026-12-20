"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
export default function QuoteForm() {
 const [ready,setReady]=useState(false);
 const reduced=useReducedMotion();
 function submit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const body=Array.from(data.entries()).map(([key,value])=>`${key}: ${value}`).join("\\n");
  window.location.href="mailto:hello@auraglyde.com?subject="+encodeURIComponent("Window furnishings quote request")+"&body="+encodeURIComponent(body);
  setReady(true);
 }
 return <motion.form onSubmit={submit} initial={reduced?false:{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:0.7}} className="quote-form rounded-3xl border border-white/60 bg-ivory p-6 text-charcoal shadow-lift md:p-9">
 <h2 className="font-serif text-3xl md:text-4xl">Request a consultation</h2>
 <p className="mb-6 mt-2 text-sm text-charcoal/75">Share a few details to prepare your enquiry.</p>
 <div className="grid gap-4 sm:grid-cols-2">
 <label>Name<input name="Name" autoComplete="name" required placeholder="Your name" /></label>
 <label>Email<input name="Email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
 <label>Phone<input name="Phone" type="tel" autoComplete="tel" placeholder="Phone number" /></label>
 <label>Project type<select name="Project type" defaultValue="" required><option value="" disabled>Select project type</option><option>Residential</option><option>Commercial</option><option>Hospitality</option></select></label>
 <label className="sm:col-span-2">Interested in<select name="Interested in" defaultValue="" required><option value="" disabled>Select a collection</option><option>Blinds</option><option>Shades</option><option>Curtains and drapery</option><option>Smart automation</option><option>Design advice</option></select></label>
 <label className="sm:col-span-2">Project details<textarea name="Project details" rows={3} placeholder="Tell us about your windows and location" /></label>
 </div>
 <button type="submit" className="mt-6 rounded-full bg-charcoal px-7 py-3 font-medium text-white transition-transform hover:-translate-y-0.5">Prepare consultation request →</button>
 <p className="mt-3 text-xs text-charcoal/65" aria-live="polite">{ready?"Your email draft is ready. Please send it from your email app.":"Opens a draft in your email app for you to send."}</p>
 </motion.form>;
}
