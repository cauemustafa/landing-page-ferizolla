import React from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export type Plan = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

export default function PlanCard({ plan, index, visible }: { plan: Plan; index: number; visible?: boolean }) {
  const Icon = plan.icon;
  const { elementRef, isVisible: observedVisible } = useIntersectionObserver({ threshold: 0.2 });
  // `visible` (from parent section) overrides observed visibility so the
  // cards' text and root entry animate together; icons will be staggered via
  // per-index transitionDelay applied to the icon wrapper.
  const isVisible = typeof visible === "boolean" ? visible : observedVisible;

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`relative transition duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="text-center">
        {/* Icon wrapper: stagger only this element using index-based delay */}
        <div
          className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-elegant transition duration-700 ${
            isVisible ? "scale-100 opacity-100" : "scale-90 opacity-80"
          }`}
          style={{ transitionDelay: isVisible ? `${index * 120}ms` : "0ms" }}
        >
          <Icon className={`h-10 w-10 text-white transition-transform duration-200 ${isVisible ? "scale-100" : "scale-90"}`} />
        </div>

        <h3 className={`text-xl font-bold mb-3 text-foreground transition-colors duration-200`}>
          {plan.title}
        </h3>
        <p className={`text-muted-foreground transition-colors duration-200`}>
          {plan.description}
        </p>
      </div>
    </div>
  );
}
