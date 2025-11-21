import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { BackToTopButton } from "@/components/BackToTopButton";
import Footer from "@/components/Footer"; // Direct import

// Lazy load components below the fold for better performance
const Services = lazy(() => import("@/components/Services"));
const About = lazy(() => import("@/components/About"));
const Values = lazy(() => import("@/components/Values"));
const Contact = lazy(() => import("@/components/Contact"));
const SpecialPlans = lazy(() => import("@/components/SpecialPlans"));
const Gallery = lazy(() => import("@/components/Gallery"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Services />
          <SpecialPlans />
          <Gallery />
          <About />
          <Values />
          <Contact />
        </Suspense>
      </main>
      <Footer /> {/* Footer is no longer lazy loaded */}
      <BackToTopButton />
    </div>
  );
};

export default Index;
