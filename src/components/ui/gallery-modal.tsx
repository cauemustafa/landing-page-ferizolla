import React from "react";
import { Button } from "./button";
import { X } from "lucide-react";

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
    <div className="fixed inset-0 bg-background/95 z-[99] lg:hidden flex flex-col">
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

export default GalleryModal;
