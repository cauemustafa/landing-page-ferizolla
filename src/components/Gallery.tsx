import React, { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Lightbox } from "./ui/lightbox";
import { Button } from "./ui/button";
import GalleryItem from "./ui/gallery-item"; // Import GalleryItem
import GalleryModal from "./ui/gallery-modal"; // Import GalleryModal

// Import images
import coberturaShapersImg from "@/assets/projects/cobertura-shapers.jpg";
import portasProtecaoImg from "@/assets/projects/portas-protecao.jpg";
import coberturaDomBoloImg from "@/assets/projects/cobertura-dom-bolo.jpg";
import coberturaClaumarImg from "@/assets/projects/cobertura-claumar.jpg";
import molduraOvunImg from "@/assets/projects/moldura-ovun.jpg";
import portaoMetalicoImg from "@/assets/projects/portao-metalico.jpg";
import impermeabilizacaoTelhadoImg from "@/assets/projects/impermeabilizacao-telhado.jpg";
import impermeabilizacaoFaculdadeImg from "@/assets/projects/impermeabilizacao-faculdade.jpg";
import letreiroDomBoloImg from "@/assets/projects/letreiro-dom-bolo.jpg";
import pinturaJanelas1Img from "@/assets/projects/pintura-janelas-1.jpg";
import pinturaJanelas2Img from "@/assets/projects/pintura-janelas-2.jpg";
import restauracaoPortaoCoberturaSinpcrespAntesImg from "@/assets/projects/restauracao-portao-cobertura-sinpcresp-antes.jpg";
import restauracaoPortaoAntesImg from "@/assets/projects/restauracao-portao-antes.jpg";
import restauracaoPortaoDepoisImg from "@/assets/projects/restauracao-portao-depois.jpg";
import portaoPetMedidaImg from "@/assets/projects/portao-para-pet-sob-medida.jpg";
import restauracaoPortaoCoberturaSinpcrespDepoisImg from "@/assets/projects/restauracao-portao-cobertura-sinpcresp-depois.jpg";


const projects = [
  {
    src: coberturaShapersImg,
    title: "Cobertura Shapers Co.",
    category: "Coberturas e Telhados",
  },
  {
    src: portasProtecaoImg,
    title: "Portas de Proteção",
    category: "Serralheria",
  },
  {
    src: coberturaDomBoloImg,
    title: "Cobertura Retrátil - Dom Bolo",
    category: "Coberturas e Telhados",
  },
  {
    src: coberturaClaumarImg,
    title: "Cobertura - Claumar",
    category: "Coberturas e Telhados",
  },
  {
    src: molduraOvunImg,
    title: "Moldura para Banner - Ovun",
    category:  "Serralheria",
  },
  {
    src: portaoMetalicoImg,
    title: "Portão Metálico",
    category: "Serralheria",
  },
  {
    src: impermeabilizacaoTelhadoImg,
    title: "Impermeabilização de Telhado",
    category: [ "Coberturas e Telhados", "Impermeabilização"],
  },
  {
    src: impermeabilizacaoFaculdadeImg,
    title: "Impermeabilização - Faculdade Bela Vista",
    category: "Impermeabilização",
  },
  {
    src: letreiroDomBoloImg,
    title: "Letreiro Luminoso - Dom Bolo",
    category: "Manutenção",
  },
  {
    src: pinturaJanelas1Img,
    title: "Pintura de Janelas",
    category: "Manutenção",
  },
  {
    src: pinturaJanelas2Img,
    title: "Pintura de Janelas", 
    category: "Manutenção",
  },
  {
    src: restauracaoPortaoCoberturaSinpcrespAntesImg,
    title: "Restauração de Portão e Cobertura - SINCRESP (Antes)",
    category: [ "Serralheria", "Coberturas e Telhados" ],
  },
  {
    src: restauracaoPortaoCoberturaSinpcrespDepoisImg,
    title: "Restauração de Portão e Cobertura - SINCRESP (Depois)",
    category: [ "Serralheria", "Coberturas e Telhados" ],
  },
  {
    src: restauracaoPortaoAntesImg,
    title: "Restauração de Portão (Antes)",
    category: "Serralheria",
  },
  {
    src: restauracaoPortaoDepoisImg,
    title: "Restauração de Portão (Depois)",
    category: "Serralheria",
  },
  {
    src: portaoPetMedidaImg,
    title: "Portão para Pet Sob Medida",
    category: "Serralheria",
  },
];

const categories = [
  "Todos",
  "Serralheria",
  "Coberturas e Telhados",
  "Impermeabilização",
  "Manutenção",
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);

  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();
  const { elementRef: filtersRef, isVisible: filtersVisible } = useIntersectionObserver();

  const filteredProjects =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((project) => {
          const cats = Array.isArray(project.category) ? project.category : [project.category];
          return cats.includes(selectedCategory);
        });

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <section id="galeria" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        {/* Title */}
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 transition-opacity duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Galeria de Projetos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conheça alguns dos nossos projetos realizados com excelência e qualidade
          </p>
        </div>

        {/* Filters */}
        <div
          ref={filtersRef as React.RefObject<HTMLDivElement>}
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-opacity duration-700 delay-200 ${
            filtersVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-200"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid - Desktop Only */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <GalleryItem
              key={`${project.title}-${index}`}
              project={project}
              index={index}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>

        {/* Mobile Preview + Open Gallery Button */}
        <div className="lg:hidden space-y-6">
          {/* Show first 3 projects as preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProjects.slice(0, 4).map((project, index) => (
              <GalleryItem
                key={`${project.title}-${index}`}
                project={project}
                index={index}
                onClick={() => {
                  setCurrentImageIndex(index);
                  setGalleryModalOpen(true);
                }}
              />
            ))}
          </div>

          {/* Open Gallery Button */}
          {filteredProjects.length > 3 && (
            <div className="flex justify-center">
              <Button
                onClick={() => {
                  setCurrentImageIndex(0);
                  setGalleryModalOpen(true);
                }}
                size="lg"
                className="w-full sm:w-auto"
              >
                Ver Galeria Completa
              </Button>
            </div>
          )}
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <Lightbox
            images={filteredProjects as Parameters<typeof Lightbox>[0]['images']}
            currentIndex={currentImageIndex}
            onClose={closeLightbox}
            onNext={goToNext}
            onPrevious={goToPrevious}
          />
        )}

        {/* Full-Screen Gallery Modal (Mobile) */}
        {galleryModalOpen && (
          <GalleryModal
            projects={filteredProjects}
            currentIndex={currentImageIndex}
            onClose={() => setGalleryModalOpen(false)}
            onNext={() => setCurrentImageIndex((prev) => (prev + 1) % filteredProjects.length)}
            onPrevious={() => setCurrentImageIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)}
          />
        )}
      </div>
    </section>
  );
};

export default Gallery;
