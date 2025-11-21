import React from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export type Plan = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

export default function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const Icon = plan.icon;
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
    >
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center shadow-elegant transition-colors">
          <Icon className="h-10 w-10 text-white" />
        </div>

        <h3 className="text-xl font-bold mb-3 text-foreground transition-colors">{plan.title}</h3>
        <p className="text-muted-foreground transition-colors">{plan.description}</p>
      </div>
    </div>
  );
}
