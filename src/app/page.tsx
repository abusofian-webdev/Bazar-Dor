import AllProductsSection from "@/components/AllProductsSection";
import PriceDecreaseSection from "@/components/FareDecreaseSection";
import PriceIncreaseSection from "@/components/FareIncreaseSection";
import HeroSection from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <PriceIncreaseSection />
      <PriceDecreaseSection />
      <AllProductsSection />
    
    </div>
  );
}
