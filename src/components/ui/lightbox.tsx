import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

interface LightboxProps {
  images: { src: string; title: string; category: string }[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrevious();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose, onNext, onPrevious]);

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm animate-fade-in">
      <div className="relative h-full w-full flex items-center justify-center p-4">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10 hover:bg-accent"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </Button>

        {/* Previous Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hover:bg-accent"
          onClick={onPrevious}
          disabled={images.length <= 1}
        >
          <ChevronLeft className="h-8 w-8" />
        </Button>

        {/* Image Container */}
        <div className="max-w-7xl max-h-[90vh] flex flex-col items-center gap-4">
          <img
            src={currentImage.src}
            alt={currentImage.title}
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-elegant animate-scale-in"
          />
          <div className="text-center">
            <h3 className="text-xl font-bold text-foreground">{currentImage.title}</h3>
            <p className="text-sm text-muted-foreground">{currentImage.category}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {currentIndex + 1} / {images.length}
            </p>
          </div>
        </div>

        {/* Next Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hover:bg-accent"
          onClick={onNext}
          disabled={images.length <= 1}
        >
          <ChevronRight className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
};
