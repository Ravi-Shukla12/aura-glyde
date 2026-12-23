export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Solutions", href: "/solutions" },
  { name: "Inspiration", href: "/inspiration" },
  { name: "About Us", href: "/about" },
  { name: "Support", href: "/support" },
] as const;

export const PRODUCT_DROPDOWN = [
  { name: "Roller Blinds", href: "/products/roller-blinds" },
  { name: "Roman Blinds", href: "/products/roman-blinds" },
  { name: "Venetian Blinds", href: "/products/venetian-blinds" },
  { name: "Vertical Blinds", href: "/products/vertical-blinds" },
  { name: "Wooden Blinds", href: "/products/wooden-blinds" },
  { name: "Cellular Shades", href: "/products/cellular-shades" },
  { name: "Premium Curtains & Drapery", href: "/products/curtains" },
  { name: "Window Shutters", href: "/products/shutters" },
  { name: "Motorized Blinds", href: "/products/motorized-blinds" },
] as const;

export const SOLUTIONS_DROPDOWN = [
  { name: "Residential Solutions", href: "/solutions/residential" },
  { name: "Commercial Solutions", href: "/solutions/commercial" },
  { name: "Smart Home Automation", href: "/solutions/smart-home" },
  { name: "Light Control", href: "/solutions/light-management" },
  { name: "Privacy Solutions", href: "/solutions/privacy" },
  { name: "Energy Efficiency", href: "/solutions/energy" },
] as const;

export const INSPIRATION_DROPDOWN = [
  { name: "Living Room", href: "/inspiration/living-room" },
  { name: "Bedroom", href: "/inspiration/bedroom" },
  { name: "Office Spaces", href: "/inspiration/office" },
  { name: "Modern Interiors", href: "/inspiration/modern-interiors" },
  { name: "Project Gallery", href: "/inspiration/gallery" },
] as const;

export const SUPPORT_DROPDOWN = [
  { name: "Contact Us", href: "/contact" },
  { name: "FAQs", href: "/support#faqs" },
  { name: "Installation & Measurement", href: "/support#installation" },
  { name: "Maintenance & Care", href: "/support#maintenance" },
  { name: "Service Support", href: "/support#service" },
] as const;

export const BRAND_VALUES = [
  { title: "Premium Quality", description: "Crafted for lasting beauty." },
  { title: "Smart Automation", description: "Intelligent control at your fingertips." },
  { title: "Custom Designs", description: "Designed around your space." },
  { title: "Expert Installation", description: "Professional support from consultation to installation." },
] as const;

export const COLLECTIONS = [
  { name: "Roller Blinds", href: "/products/roller-blinds", description: "Sleek, minimalist lines for contemporary interiors.", image: "/images/hd/window-1.webp" },
  { name: "Roman Blinds", href: "/products/roman-blinds", description: "Soft folds of fabric in timeless silhouettes.", image: "/images/hd/window-5.webp" },
  { name: "Venetian Blinds", href: "/products/venetian-blinds", description: "Precise light control with enduring elegance.", image: "/images/hd/window-3.webp" },
  { name: "Wooden Blinds", href: "/products/wooden-blinds", description: "Natural warmth and rich, organic texture.", image: "/images/hd/window-2.webp" },
  { name: "Cellular Shades", href: "/products/cellular-shades", description: "Energy-efficient comfort in a refined profile.", image: "/images/hd/window-8.webp" },
  { name: "Premium Curtains", href: "/products/curtains", description: "Luxurious drapery for grand, living spaces.", image: "/images/hd/window-6.webp" },
  { name: "Window Shutters", href: "/products/shutters", description: "Architectural presence with lasting substance.", image: "/images/hd/window-4.webp" },
  { name: "Motorized Blinds", href: "/products/motorized-blinds", description: "Intelligent automation at your fingertips.", image: "/images/hd/window-7.webp" },
] as const;

export const SMART_FEATURES = ["Remote Control", "Smart Home Integration", "Scheduled Automation", "Effortless Operation"] as const;

export const DESIGN_SPACES = [
  { title: "Residential Interiors", description: "Tailored window solutions for the modern home.", image: "/images/hd/1.webp" },
  { title: "Modern Workspaces", description: "Light, privacy and focus for professional environments.", image: "/images/hd/2.webp" },
  { title: "Luxury Hospitality", description: "Elegant coverings for hotels and refined interiors.", image: "/images/hd/3.webp" },
] as const;

export const WHY_FEATURES = [
  { title: "Thoughtful Craftsmanship", description: "Every piece is made with care and precision." },
  { title: "Tailored Design", description: "Designed around your space and lifestyle." },
  { title: "Intelligent Technology", description: "Smart automation for effortless living." },
  { title: "Professional Installation", description: "Expert fitting from start to finish." },
] as const;

export const GALLERY_ITEMS = ["Contemporary Living Rooms", "Elegant Bedrooms", "Minimalist Interiors", "Luxury Villas", "Modern Office Spaces", "Premium Window Designs"] as const;

export const PROCESS_STEPS = [
  { step: "01", title: "Consultation", description: "Understand your requirements, preferences and space." },
  { step: "02", title: "Measurement", description: "Evaluate your windows and dimensions." },
  { step: "03", title: "Customization", description: "Choose suitable materials, colours and designs." },
  { step: "04", title: "Installation", description: "Complete the transformation with professional installation." },
] as const;

export const TESTIMONIALS = [
  { name: "Client Residence", feedback: "The transformation of our living room is extraordinary. The blinds are beautifully crafted and operate with silent precision.", project: "Residential · Roller Blinds", rating: 5 },
  { name: "Design Studio", feedback: "Aura Glyde understood our vision perfectly. The motorized shades integrate seamlessly with our smart home system.", project: "Commercial · Motorized Blinds", rating: 5 },
  { name: "Boutique Hotel", feedback: "Elegant, timeless and impeccably installed. The curtains add just the right atmosphere to each suite.", project: "Hospitality · Premium Curtains", rating: 5 },
] as const;

export const FOOTER_CONTACT = { email: "hello@auraglyde.com", phone: "+1 (000) 000-0000" } as const;

