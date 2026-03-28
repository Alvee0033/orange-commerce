import HeroBannerSlider from "@/components/home/HeroBannerSlider";
import CategoryIconStrip from "@/components/home/CategoryIconStrip";
import FlashSaleSection from "@/components/home/FlashSaleSection";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import ProductSection from "@/components/home/ProductSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import PromoBanners from "@/components/home/PromoBanners";
import BrandLogoStrip from "@/components/home/BrandLogoStrip";
import BlogSection from "@/components/home/BlogSection";
import products from "@/data/products.json";

export default function Home() {
  // Filter products for different sections
  const mobileProducts = products.filter(p => p.category === "Mobile");
  const laptopProducts = products.filter(p => p.category === "Laptop");
  const smartWatchProducts = products.filter(p => p.category === "Smart Watch");
  const accessoryProducts = products.filter(p => p.category === "Accessories");

  const smartphoneBrands = ["All", "Samsung", "Apple", "Xiaomi", "Realme", "OPPO"];
  const laptopBrands = ["All", "Lenovo", "HP", "Dell", "Asus", "Apple"];

  return (
    <div className="flex flex-col w-full">
      {/* 3. HERO SECTION */}
      <HeroBannerSlider />

      {/* 4. QUICK CATEGORY ICON STRIP */}
      <CategoryIconStrip />

      {/* 5. FLASH SALE SECTION */}
      <FlashSaleSection />

      {/* NEW: FEATURED CATEGORIES (Bento Style) */}
      <FeaturedCategories />

      {/* 6. BEST SELLING SMARTPHONES */}
      <ProductSection 
        title="Best Selling Smartphones" 
        items={mobileProducts}
        tabs={smartphoneBrands}
        viewAllLink="/products?category=mobile"
      />

      {/* 7. PROMOTIONAL BANNER — WHY ORANGE COMMERCE? */}
      <WhyUsSection />

      {/* 8. FEATURED LAPTOPS & TABLETS */}
      <ProductSection 
        title="Featured Laptops & Tablets" 
        items={laptopProducts}
        tabs={laptopBrands}
        viewAllLink="/products?category=laptop"
      />

      {/* 9. BANNER AD STRIP */}
      <PromoBanners />

      {/* 10. SMART WATCHES & WEARABLES */}
      <ProductSection 
        title="Smart Watches & Wearables" 
        items={smartWatchProducts}
        viewAllLink="/products?category=smartwatch"
      />

      {/* 11. ACCESSORIES & GADGETS */}
      <ProductSection 
        title="Accessories & Gadgets" 
        items={accessoryProducts}
        viewAllLink="/products?category=accessories"
      />

      {/* 12. BRAND LOGOS STRIP */}
      <BrandLogoStrip />

      {/* 13. LATEST BLOG POSTS */}
      <BlogSection />

      {/* 14. SEO CONTENT SECTION */}
      <section className="py-20 bg-white border-t">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-heading font-extrabold text-primary mb-8 text-center md:text-left">
            Online Shopping in Bangladesh at Orange Commerce
          </h2>
          <div className="prose prose-orange max-w-none text-gray-600 space-y-6 text-sm md:text-base leading-relaxed">
            <p>
              Orange Commerce is redefined. As Bangladesh's smartest shop, we bring you the ultimate 
              collection of smartphones, laptops, and gadgets. Whether you're looking for the latest 
              iPhone 17 Pro, a powerful M4 MacBook, or premium audiophile headphones, we have it all 
              covered.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Why Shop at Orange Commerce?</h3>
            <p>
              We believe in quality and authenticity. Every product sold on our platform is 100% 
              original and comes with an official brand warranty. Our commitment to fast 
              delivery and excellent customer support makes us the preferred choice for tech 
              enthusiasts across the country.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Delivery & Returns</h3>
            <p>
              We offer same-day delivery inside Dhaka and nationwide shipping within 2-3 days. 
              Our 7-day hassle-free return policy ensures that you can shop with complete 
              peace of mind.
            </p>
            
            <div className="bg-primary/5 p-6 rounded-xl border border-primary/10 mt-12">
              <h3 className="text-xl font-bold text-primary mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-dark">Are your products official?</h4>
                  <p className="text-sm">Yes, all products are 100% official and authentic with brand warranties.</p>
                </div>
                <div>
                  <h4 className="font-bold text-dark">Do you offer EMI?</h4>
                  <p className="text-sm">We offer up to 36 months EMI with 0% interest on selected bank cards.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
