import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useTimelineItemAnimation } from "@/hooks/use-timeline-item-animation";

export type Service = {
  title: string;
  description: string;
  image?: string;
};

export default function TimelineItem({ service, index }: { service: Service; index: number }) {
  const { elementRef, animationClasses, animationStyle } = useTimelineItemAnimation(index * 150, index % 2 !== 0);

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`mb-6 flex items-center w-full relative ${
        index % 2 === 0 ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Timeline marker for desktop */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-primary z-10 border-2 border-secondary" />

      <div className={`flex flex-col md:flex-row items-center w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 flex-row-reverse'}`}>
        {/* Service Card */}
        <Card className={`group hover:shadow-xl overflow-hidden w-full ${animationClasses}`} style={animationStyle}>
          <CardContent className="p-0">
            {service.image && (
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
