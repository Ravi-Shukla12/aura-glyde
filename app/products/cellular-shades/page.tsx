import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Cellular Shades — Aura Glyde",
  description: "Premium cellular shades with energy-efficient comfort in a refined profile by Aura Glyde.",
};

export default function CellularShadesPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Cellular Shades",
        description: "Energy Efficiency. Refined Profile.",
        image: "/images/hd/window-8.webp",
        heroImage: "/images/hd/window-8.webp",
      }}
      features={[
        { title: "Honeycomb Structure", description: "Cellular design traps air for superior insulation and energy savings." },
        { title: "Light Options", description: "Available in light-filtering, room-darkening and blackout fabrics." },
        { title: "Cordless Design", description: "Clean, safe operation ideal for homes with children and pets." },
      ]}
      styles={[
        { name: "Single Cell", desc: "Lightweight profile with essential insulation benefits." },
        { name: "Double Cell", desc: "Enhanced energy efficiency with superior thermal performance." },
        { name: "Triple Cell", desc: "Maximum insulation for extreme climates and large windows." },
      ]}
      related={[
        { name: "Roller Blinds", href: "/products/roller-blinds" },
        { name: "Roman Blinds", href: "/products/roman-blinds" },
        { name: "Motorized Blinds", href: "/products/motorized-blinds" },
      ]}
    />
  );
}
