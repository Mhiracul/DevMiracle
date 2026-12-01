import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";
import FeaturedProjects from "../sections/FeaturedProjects";
import PricingPreview from "../sections/PricingPreview";
import Process from "../sections/Process";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <FeaturedProjects />
      <PricingPreview />
      <Process />
      <Contact />
    </main>
  );
}
