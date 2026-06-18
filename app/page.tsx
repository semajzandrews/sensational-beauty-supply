import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Index from "./components/Index";
import Counter from "./components/Counter";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

export default function Page() {
  return (
    <>
      <Reveal />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Index />
        <Counter />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
