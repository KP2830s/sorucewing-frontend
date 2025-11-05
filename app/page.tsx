import Categories from "../components/Categories";
import Hero from "../components/Hero";
import CategoryBar from "../components/CategoryBar";
import ServicesSection from "../components/ServicesSection";
import WhyChooseUs from "../components/WhyChooseUs";
import AboutSection from "../components/AboutSection";
import BrandsCarousel from "../components/BrandsCarousel";


export default function Home() {
  return (
    <main>
      <CategoryBar />
      <Hero />
      {/* Client-only rendering to prevent SSR/client mismatch */}
      <Categories />
      <ServicesSection />
      <WhyChooseUs />
      <AboutSection />
      <BrandsCarousel />
    </main>
  );
}
