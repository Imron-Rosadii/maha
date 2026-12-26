import Navbar from "../../components/organisms/Navbar";
import HeroSection from "../../components/organisms/HeroSection";
import ProductSection from "../../components/organisms/ProductSection";
import UniqueSellingPoint from "../../components/organisms/UniqueSellingPoint";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <UniqueSellingPoint />
        <ProductSection />
      </main>
    </>
  );
}

export default HomePage;
