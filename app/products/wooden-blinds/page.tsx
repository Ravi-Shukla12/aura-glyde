import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Wooden Blinds — Aura Glyde",
  description: "Premium wooden blinds with natural warmth and rich organic texture by Aura Glyde.",
};

export default function WoodenBlindsPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Wooden Blinds",
        description: "Natural Warmth. Organic Texture.",
        image: "/images/hd/window-2.webp",
        heroImage: "/images/hd/window-2.webp",
      }}
      features={[
        { title: "Sustainably Sourced", description: "Responsibly harvested hardwoods with beautiful natural grain." },
        { title: "Handcrafted Finish", description: "Each piece finished by hand for a luxurious, tactile feel." },
        { title: "Timber Insulation", description: "Natural wood provides excellent thermal and acoustic properties." },
      ]}
      styles={[
        { name: "Painted Finish", desc: "Smooth painted surfaces in contemporary colour options." },
        { name: "Stained Wood", desc: "Enhanced natural grain with rich stain finishes." },
        { name: "Raw Timber", desc: "Untreated wood for an organic, rustic aesthetic." },
      ]}
      related={[
        { name: "Venetian Blinds", href: "/products/venetian-blinds" },
        { name: "Window Shutters", href: "/products/shutters" },
        { name: "Premium Curtains", href: "/products/curtains" },
      ]}
    />
  );
}
