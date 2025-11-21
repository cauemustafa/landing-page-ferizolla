import { School, Hospital, Building, Store  } from 'lucide-react';
import React from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import PlanCard from "@/components/ui/plan-card";

const specialPlans = [
  {
    icon: Hospital, // Reusing for aesthetic
    title: "Casas de Repouso",
    description: "Soluções personalizadas para manutenção e segurança de ambientes geriátricos.",
  },
  {
    icon: School, // Reusing for aesthetic
    title: "Escolas",
    description: "Serviços completos para a infraestrutura escolar, garantindo um ambiente seguro e funcional.",
  },
  {
    icon: Building, // Reusing for aesthetic
    title: "Administradoras de Condomínio",
    description: "Manutenção preventiva e corretiva para condomínios residenciais e comerciais, com gestão eficiente.",
  },
  {
    icon: Store, // Reusing for aesthetic
    title: "Comércios em Geral",
    description: "Rapidez e qualidade na manutenção de lojas, restaurantes e outros estabelecimentos comerciais.",
  },
];

const SpecialPlans = () => {
  const { elementRef: sectionRef, isVisible: sectionVisible } = useIntersectionObserver({ threshold: 0.1 });
  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();
  const { elementRef: contentRef, isVisible: contentVisible } = useIntersectionObserver();
  

  return (
    <div ref={sectionRef as React.RefObject<HTMLDivElement>} className="container mx-auto px-4 mt-16 text-center">
        <h3 ref={titleRef as React.RefObject<HTMLHeadingElement>}
            className={`text-3xl md:text-5xl font-bold text-foreground mb-8 text-center transition-opacity duration-700 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <span className="transition-colors duration-200">Planos Especiais</span>
        </h3>
      <div ref={contentRef as React.RefObject<HTMLDivElement>} className={`space-y-6 text-lg text-muted-foreground leading-relaxed transition-opacity duration-700 delay-200 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <p className="text-xl max-w-2xl mx-auto mb-12 transition-colors duration-200">
        Soluções sob medida para o que você precisa, com orçamento claro, detalhado e sem surpresas.
      </p>
      </div>
      <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto"
        >
          {specialPlans.map((plan, index) => (
            <PlanCard key={plan.title} plan={plan} index={index} visible={sectionVisible} />
          ))}
        </div>
    </div>
  );
};

export default SpecialPlans;