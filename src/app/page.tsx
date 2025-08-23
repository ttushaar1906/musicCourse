import FeaturedCoureses from "@/components/FeaturedCoureses";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Instructors from "@/components/Instructors";
import TertimonalCards from "@/components/TertimonalCards";
import UpcomingWebinas from "@/components/UpcomingWebinas";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.2]">
      <HeroSection />
      <FeaturedCoureses />
      <TertimonalCards />
      <UpcomingWebinas />
      <Instructors />
      <Footer />
    </main>
  );
}
