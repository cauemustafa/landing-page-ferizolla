import React, { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Lightbox } from "./ui/lightbox";
import { Button } from "./ui/button";
import { X } from "lucide-react";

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
import pinturaJanelasImg from "@/assets/projects/pintura-janelas.jpg";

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
    src: pinturaJanelasImg,
    title: "Pintura de Janelas",
    category: "Manutenção",
  },
  {
    src: "/gallery/Pintura de janelas.jpg",
    title: "Pintura de Janelas (1)",
    category: "Manutenção",
  },
  {
    src: "/gallery/Restauração de portão e cobertura - SINPCRESP.jpg",
    title: "Restauração de Portão e Cobertura",
    category: "Serralheria",
  },
  {
    src: "/gallery/Restauração portão 1.jpg",
    title: "Restauração de Portão (Antes)",
    category: "Serralheria",
  },
  {
    src: "/gallery/Restauração portão 2.jpg",
    title: "Restauração de Portão (Depois)",
    category: "Serralheria",
  },
  {
    src: "/gallery/portao para pet sob medida.jpg",
    title: "Portão para Pet Sob Medida",
    category: "Serralheria",
  },
  {
    src: "/gallery/Restauração de portão e cobertura - SINPCRESP 2.jpg",
    title: "Restauração de Portão e Cobertura - SINCRESP",
    category: [ "Serralheria", "Coberturas e Telhados" ],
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
            {filteredProjects.slice(0, 3).map((project, index) => (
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

interface GalleryItemProps {
  project: { src: string; title: string; category: string | string[] };
  index: number;
  onClick: () => void;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ project, index, onClick }) => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });
  const categories = Array.isArray(project.category) ? project.category : [project.category];

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`group relative overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-700 hover:shadow-elegant ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: isVisible ? `${index * 50}ms` : "0ms" }}
      onClick={onClick}
    >
      <div className="aspect-video overflow-hidden bg-muted">
        <img
          src={project.src}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <h3 className="text-lg font-bold text-foreground mb-2">{project.title}</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span key={cat} className="inline-block bg-primary/20 text-primary text-xs px-2 py-1 rounded">
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

interface GalleryModalProps {
  projects: Array<{ src: string; title: string; category: string | string[] }>;
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const GalleryModal: React.FC<GalleryModalProps> = ({
  projects,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
}) => {
  const currentProject = projects[currentIndex];
  const categories = Array.isArray(currentProject.category)
    ? currentProject.category
    : [currentProject.category];

  return (
    <div className="fixed inset-0 bg-background/95 z-50 lg:hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-bold text-foreground">{currentProject.title}</h2>
        <button
          onClick={onClose}
          className="p-1 hover:bg-muted rounded transition-colors"
          aria-label="Fechar galeria"
        >
          <X size={24} className="text-foreground" />
        </button>
      </div>

      {/* Image Display */}
      <div className="flex-1 overflow-hidden bg-muted flex items-center justify-center p-4">
        <img
          src={currentProject.src}
          alt={currentProject.title}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Info and Categories */}
      <div className="p-4 border-t border-border space-y-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span key={cat} className="inline-block bg-primary/20 text-primary text-xs px-2 py-1 rounded">
              {cat}
            </span>
          ))}
        </div>

        {/* Counter */}
        <p className="text-sm text-muted-foreground">
          {currentIndex + 1} de {projects.length}
        </p>

        {/* Navigation Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={onPrevious}
            variant="outline"
            className="flex-1"
          >
            ← Anterior
          </Button>
          <Button
            onClick={onNext}
            variant="outline"
            className="flex-1"
          >
            Próximo →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
