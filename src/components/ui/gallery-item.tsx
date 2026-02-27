import React from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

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

export default GalleryItem;
