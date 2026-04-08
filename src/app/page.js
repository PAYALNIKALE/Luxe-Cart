import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import AboutUs from "@/components/AboutUs";
import Categories from "@/components/Catergories";
import CategoryShowcase from "@/components/CategoryShowcase";
import Review from "@/components/Review";

export default function Home() {
  return (
   <main className="w-full m-0 p-0 overflow-x-hidden">
       <HeroSlider />
       <Categories />
       <CategoryShowcase/>  
       <AboutUs />
       <Review />
   </main>
  );
}
