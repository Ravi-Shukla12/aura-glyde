import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Venetian Blinds — Aura Glyde",
  description: "Premium Venetian blinds with precise light control and enduring elegance by Aura Glyde.",
};

export default function VenetianBlindsPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Venetian Blinds",
        description: "Precise Control. Enduring Elegance.",
        image: "/images/image_1 banner.jpg",
        heroImage: "/images/image_1 banner.jpg",
      }}
      features={[
        { title: "Adjustable Slats", description: "Tilt slats to direct light exactly where you want it." },
        { title: "Material Options", description: "Available in aluminium, wood and faux wood finishes." },
        { title: "Precision Fit", description: "Custom measurements for perfect coverage of any window." },
      ]}
      styles={[
        { name: "25mm Aluminium", desc: "Lightweight, durable and ideal for kitchens and bathrooms." },
        { name: "50mm Wood", desc: "Natural wood warmth with rich grain and texture." },
        { name: "Faux Wood", desc: "Moisture-resistant alternative with authentic wood appearance." },
      ]}
      related={[
        { name: "Roller Blinds", href: "/products/roller-blinds" },
        { name: "Wooden Blinds", href: "/products/wooden-blinds" },
        { name: "Window Shutters", href: "/products/shutters" },
      ]}
    />
  );
}
