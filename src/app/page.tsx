import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import BrandsGrid from "@/components/home/BrandsGrid";
import ProductCategories from "@/components/home/ProductCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServiceArea from "@/components/home/ServiceArea";
import ContactForm from "@/components/home/ContactForm";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <WhyChooseUs />
      <About />
      <ProductCategories />
      <BrandsGrid />
      <ServiceArea />
      <ContactForm />
    </div>
  );
}
