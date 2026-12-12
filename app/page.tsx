import Navigation from "@/components/navigation";
import { LenisProvider } from "@/components/providers";
import ScrollProgress from "@/components/ui/scroll-progress";
import CustomCursor from "@/components/ui/cursor";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Business from "@/components/sections/business";
import Creative from "@/components/sections/creative";
import Advertising from "@/components/sections/advertising";
import SEO from "@/components/sections/seo";
import Projects from "@/components/sections/projects";
import Contact from "@/components/sections/contact";

export default function Page() {
  return (
    <LenisProvider>
      <ScrollProgress />
      <CustomCursor />
      <Navigation />
      <main className="relative z-0">
        <Hero />
        <About />
        <Business />
        <Creative />
        <Advertising />
        <SEO />
        <Projects />
        <Contact />
      </main>
    </LenisProvider>
  );
}
