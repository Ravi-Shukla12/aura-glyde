import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Curtains — Aura Glyde",
  description: "Premium curtains and drapery with luxurious fabrics for grand living spaces by Aura Glyde.",
};

export default function CurtainsPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Premium Curtains",
        description: "Luxurious drapery for grand, living spaces.",
        image: "/images/image_1 banner.jpg",
        heroImage: "/images/image_1 banner.jpg",
      }}
      features={[
        { title: "Luxurious Fabrics", description: "An extensive range of premium textiles and colours from leading mills." },
        { title: "Custom Sizing", description: "Made-to-measure curtains tailored to your exact window dimensions." },
        { title: "Motorized Options", description: "Available with smart motorization for remote and scheduled operation." },
      ]}
      styles={[
        { name: "Sheer Fabrics", desc: "Softly diffuses natural light while maintaining privacy and view." },
        { name: "Blackout Fabrics", desc: "Complete light control for bedrooms and media spaces." },
        { name: "Thermal Lined", desc: "Energy-efficient lining that provides insulation and noise reduction." },
      ]}
      related={[
        { name: "Roman Blinds", href: "/products/roman-blinds" },
        { name: "Venetian Blinds", href: "/products/venetian-blinds" },
        { name: "Motorized Blinds", href: "/products/motorized-blinds" },
      ]}
    />
  );
}