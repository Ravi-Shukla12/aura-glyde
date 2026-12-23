import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Roller Blinds — Aura Glyde",
  description: "Premium roller blinds with sleek, minimalist lines for contemporary interiors by Aura Glyde.",
};

export default function RollerBlindsPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Roller Blinds",
        description: "Sleek Lines. Effortless Light Control.",
        image: "/images/hd/window-1.webp",
        heroImage: "/images/hd/window-1.webp",
      }}
      features={[
        { title: "Minimalist Profile", description: "A clean, unobtrusive silhouette that complements any architectural style." },
        { title: "Blackout & Light-Filtering", description: "Choose from light-filtering fabrics or complete blackout for bedrooms and media rooms." },
        { title: "Motorized Option", description: "Available with smart motorization for remote and scheduled operation." },
      ]}
      styles={[
        { name: "Light-Filtering Fabric", desc: "Softly diffuses natural light while maintaining privacy." },
        { name: "Blackout Fabric", desc: "Complete light control for bedrooms and media spaces." },
        { name: "Sunscreen Fabric", desc: "Reduces glare while preserving the view outdoors." },
      ]}
      related={[
        { name: "Roman Blinds", href: "/products/roman-blinds" },
        { name: "Venetian Blinds", href: "/products/venetian-blinds" },
        { name: "Cellular Shades", href: "/products/cellular-shades" },
      ]}
    />
  );
}
