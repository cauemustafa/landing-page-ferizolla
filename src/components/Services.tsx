import { Wrench, Home, Shield, Cog, Sofa, Droplets } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import TimelineItem from "@/components/ui/timeline-item";
import metalworkImg from "@/assets/service-metalwork.jpg";
import roofingImg from "@/assets/service-roofing.jpg";
import furnitureImg from "@/assets/service-furniture.jpg";
import structuresImg from "@/assets/service-structures.jpg";
import maintenanceImg from "@/assets/service-maintenance.jpg";
import waterproofingImg from "@/assets/service-waterproofing.jpg";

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
    image: structuresImg,
  },
  {
    icon: Cog,
    title: "Manutenções Preventivas",
    description: "Manutenções corretivas e preventivas para seu imóvel ou estabelecimento.",
    image: maintenanceImg,
  },
  {
    icon: Droplets,
    title: "Impermeabilização",
    description: "Serviços especializados de impermeabilização para proteção total.",
    image: waterproofingImg,
  },
];

const Services = () => {
  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();

  // TimelineItem moved to separate file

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

          {services.map((service, index) => (
            <TimelineItem key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
