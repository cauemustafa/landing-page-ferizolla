import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

// Lazy load components below the fold for better performance
const Services = lazy(() => import("@/components/Services"));
const About = lazy(() => import("@/components/About"));
const Values = lazy(() => import("@/components/Values"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Services />
          <About />
          <Values />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
