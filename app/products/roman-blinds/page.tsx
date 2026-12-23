import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Roman Blinds — Aura Glyde",
  description: "Premium Roman blinds with soft folds of fabric in timeless silhouettes by Aura Glyde.",
};

export default function RomanBlindsPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Roman Blinds",
        description: "Soft Folds. Timeless Silhouettes.",
        image: "/images/hd/window-5.webp",
        heroImage: "/images/hd/window-5.webp",
      }}
      features={[
        { title: "Elegant Drapery", description: "Soft fabric folds that add warmth and texture to any window." },
        { title: "Custom Fabrics", description: "Choose from an extensive range of premium textiles and colours." },
        { title: "Classic Operation", description: "Traditional cord or optional motorized lift systems." },
      ]}
      styles={[
        { name: "Flat Fold", desc: "Clean, contemporary look with minimal fabric stacking." },
        { name: "Soft Fold", desc: "Traditional gentle curves for a relaxed, luxurious feel." },
        { name: "Hobbled Fold", desc: "Deep, cascading folds for maximum drama and volume." },
      ]}
      related={[
        { name: "Roller Blinds", href: "/products/roller-blinds" },
        { name: "Premium Curtains", href: "/products/curtains" },
        { name: "Venetian Blinds", href: "/products/venetian-blinds" },
      ]}
    />
  );
}
