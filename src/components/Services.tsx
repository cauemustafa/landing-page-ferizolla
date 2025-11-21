import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Home, Shield, Cog, Sofa, Droplets } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useTimelineItemAnimation } from "@/hooks/use-timeline-item-animation";
import metalworkImg from "@/assets/service-metalwork.jpg";
import roofingImg from "@/assets/service-roofing.jpg";
import furnitureImg from "@/assets/service-furniture.jpg";

const services = [
  {
    icon: Wrench,
    title: "Serralheria Geral",
    description: "Serviços completos de serralheria para projetos residenciais e comerciais.",
    image: metalworkImg,
  },
  {
    icon: Home,
    title: "Coberturas e Telhados",
    description: "Construção, manutenção e impermeabilização de telhados com garantia de qualidade.",
    image: roofingImg,
  },
  {
    icon: Sofa,
    title: "Mobiliário sob Encomenda",
    description: "Móveis de metal personalizados para atender suas necessidades específicas.",
    image: furnitureImg,
  },
  {
    icon: Shield,
    title: "Estruturas Metálicas",
    description: "Instalação de estruturas metálicas, grades de segurança e proteções.",
    image: metalworkImg,
  },
  {
    icon: Cog,
    title: "Manutenções Preventivas",
    description: "Manutenções corretivas e preventivas para seu imóvel ou estabelecimento.",
    image: roofingImg,
  },
  {
    icon: Droplets,
    title: "Impermeabilização",
    description: "Serviços especializados de impermeabilização para proteção total.",
    image: furnitureImg,
  },
];

const Services = () => {
  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();

  return (
    <section id="servicos" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas e integradas para todas as necessidades do seu imóvel
          </p>
        </div>
        
        <div className="relative mt-16 max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-primary/20 hidden md:block" />

          {services.map((service, index) => {
            const { elementRef, animationClasses, animationStyle } = useTimelineItemAnimation(index * 150, index % 2 !== 0);
            return (
              <div
                key={service.title}
                ref={elementRef as React.RefObject<HTMLDivElement>}
                className={`mb-6 flex items-center w-full relative ${
                  index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline marker for desktop */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-primary z-10 border-2 border-secondary" />

                <div className={`flex flex-col md:flex-row items-center w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 flex-row-reverse'}`}
>
                  {/* Service Card */}
                  <Card
                    className={`group hover:shadow-xl overflow-hidden w-full ${animationClasses}`}
                    style={animationStyle}
                  >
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
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
