import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { BackToTopButton } from "@/components/BackToTopButton";
import Footer from "@/components/Footer"; // Direct import

// Direct imports for debugging layout issues
import Services from "@/components/Services";
import About from "@/components/About";
import Values from "@/components/Values";
import Contact from "@/components/Contact";
import SpecialPlans from "@/components/SpecialPlans";
import Gallery from "@/components/Gallery";

const Index = () => {
  return (
    <div className="min-h-screen max-w-screen bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <Hero />
        <Services />
        <SpecialPlans />
        <Gallery />
        <About />
        <Values />
        <Contact />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
};

export default Index;