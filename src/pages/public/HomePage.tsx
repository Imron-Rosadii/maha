import Navbar from "../../components/organisms/Navbar";
import HeroSection from "../../components/organisms/HeroSection";
import ProductSection from "../../components/organisms/ProductSection";
import UniqueSellingPoint from "../../components/organisms/UniqueSellingPoint";
import Footer from "../../components/organisms/Footer";

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <UniqueSellingPoint />
        <ProductSection />
      </main>

      <Footer />
    </>
  );
}

export default HomePage;
