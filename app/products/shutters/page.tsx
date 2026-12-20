import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Window Shutters — Aura Glyde",
  description: "Premium window shutters with architectural presence and lasting substance by Aura Glyde.",
};

export default function ShuttersPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Window Shutters",
        description: "Architectural presence with lasting substance.",
        image: "/images/image_2.jpg",
        heroImage: "/images/image_2.jpg",
      }}
      features={[
        { title: "Custom Craftsmanship", description: "Handcrafted shutters made from sustainably sourced materials." },
        { title: "Multiple Louver Sizes", description: "Available in 25mm, 35mm, and 46mm profiles for different light control needs." },
        { title: "Motorized Operation", description: "Available with smart motorization for effortless remote control." },
      ]}
      styles={[
        { name: "Fixed Panels", desc: "Classic stationary shutters for a timeless, architectural look." },
        { name: "Plantation Shutters", desc: "Wide louvers that provide excellent light control and ventilation." },
        { name: "Café Style", desc: "Cover only the lower portion of the window for partial privacy and light." },
      ]}
      related={[
        { name: "Wooden Blinds", href: "/products/wooden-blinds" },
        { name: "Venetian Blinds", href: "/products/venetian-blinds" },
        { name: "Cellular Shades", href: "/products/cellular-shades" },
      ]}
    />
  );
}