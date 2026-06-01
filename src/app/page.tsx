import HeroSection from "@/app/home/HeroSection";
import BrandTicker from "@/components/common/BrandTicker";  
import CategorySection from "@/app/home/CategorySection";
// import ServiceFeatures from "@/components/home/ServiceFeatures";
import TrendingProducts from "@/app/home/TrendingProducts";
import PromoBanners from "@/app/home/PromoBanners";
import DealOfDay from "@/app/home/DealOfDay";
import MainOfferBanner from "@/app/home/MainOfferBanner";
import NewArrivals from "@/app/home/NewArrivals";
import ProductColumns from "@/app/home/ProductColumns";
import BlogSection from "@/app/home/BlogSection";
import Newsletter from "@/app/home/Newsletter";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <BrandTicker />
      <CategorySection />
      {/* <ServiceFeatures /> */}
      <TrendingProducts />
      <PromoBanners />
      <DealOfDay />
      <MainOfferBanner />
      <NewArrivals />
      <ProductColumns />
      <BlogSection />
      <Newsletter />
    </main>
  );
}