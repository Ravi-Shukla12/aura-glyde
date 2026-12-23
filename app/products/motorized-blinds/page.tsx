import ProductCategoryPage from "@/components/ui/ProductCategoryPage";

export const metadata = {
  title: "Motorized Blinds — Aura Glyde",
  description: "Intelligent motorized blinds with seamless smart home integration by Aura Glyde.",
};

export default function MotorizedBlindsPage() {
  return (
    <ProductCategoryPage
      category={{
        name: "Motorized Blinds",
        description: "Intelligent automation at your fingertips.",
        image: "/images/hd/window-7.webp",
        heroImage: "/images/hd/window-7.webp",
      }}
      features={[
        { title: "Smart Home Integration", description: "Compatible with leading smart home platforms including Apple HomeKit, Google Assistant, and Amazon Alexa." },
        { title: "Scheduled Automation", description: "Automated opening and closing based on your daily schedule and sunlight patterns." },
        { title: "Remote Control", description: "Control your window coverings from anywhere via the Aura Glyde app." },
      ]}
      styles={[
        { name: "Silent Motor", desc: "Whisper-quiet operation for bedrooms and media rooms." },
        { name: "Rechargeable Battery", desc: "Wireless operation with long-lasting rechargeable battery option." },
        { name: "Wall Switch Control", desc: "Traditional wall switch compatibility for manual override." },
      ]}
      related={[
        { name: "Cellular Shades", href: "/products/cellular-shades" },
        { name: "Roman Blinds", href: "/products/roman-blinds" },
        { name: "Venetian Blinds", href: "/products/venetian-blinds" },
      ]}
    />
  );
}