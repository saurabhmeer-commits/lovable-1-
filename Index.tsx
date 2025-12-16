import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portals from "@/components/Portals";
import About from "@/components/About";
import EthicalPromise from "@/components/EthicalPromise";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Portals />
      <About />
      <EthicalPromise />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
