import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Itberries from "@/components/Itberries";
import Portfolio from "@/components/Portfolio";

export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Itberries />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
