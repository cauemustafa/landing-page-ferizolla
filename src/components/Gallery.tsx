import React, { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Lightbox } from "./ui/lightbox";
import { Button } from "./ui/button";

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
    category: "Estruturas Metálicas",
  },
  {
    src: portasProtecaoImg,
    title: "Portas de Proteção",
    category: "Serralheria",
  },
  {
    src: coberturaDomBoloImg,
    title: "Cobertura Retrátil - Dom Bolo",
    category: "Estruturas Metálicas",
  },
  {
    src: coberturaClaumarImg,
    title: "Cobertura - Claumar",
    category: "Estruturas Metálicas",
  },
  {
    src: molduraOvunImg,
    title: "Moldura para Banner - Ovun",
    category: "Serralheria",
  },
  {
    src: portaoMetalicoImg,
    title: "Portão Metálico",
    category: "Serralheria",
  },
  {
    src: impermeabilizacaoTelhadoImg,
    title: "Impermeabilização de Telhado",
    category: "Impermeabilização",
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
    title: "Restauração de Portão (1)",
    category: "Serralheria",
  },
  {
    src: "/gallery/Restauração portão 2.jpg",
    title: "Restauração de Portão (2)",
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
    category: "Serralheria",
  },
];

const categories = [
  "Todos",
  "Estruturas Metálicas",
  "Serralheria",
  "Impermeabilização",
  "Manutenção",
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();
  const { elementRef: filtersRef, isVisible: filtersVisible } = useIntersectionObserver();

  const filteredProjects =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <GalleryItem
              key={`${project.title}-${index}`}
              project={project}
              index={index}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <Lightbox
            images={filteredProjects}
            currentIndex={currentImageIndex}
            onClose={closeLightbox}
            onNext={goToNext}
            onPrevious={goToPrevious}
          />
        )}
      </div>
    </section>
  );
};

interface GalleryItemProps {
  project: { src: string; title: string; category: string };
  index: number;
  onClick: () => void;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ project, index, onClick }) => {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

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
        <h3 className="text-lg font-bold text-foreground mb-1">{project.title}</h3>
        <p className="text-sm text-muted-foreground">{project.category}</p>
      </div>
    </div>
  );
};

export default Gallery;
