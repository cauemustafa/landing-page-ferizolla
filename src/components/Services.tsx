import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Home, Shield, Cog, Sofa, Droplets } from "lucide-react";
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
  },
  {
    icon: Cog,
    title: "Manutenções Preventivas",
    description: "Manutenções corretivas e preventivas para seu imóvel ou estabelecimento.",
  },
  {
    icon: Droplets,
    title: "Impermeabilização",
    description: "Serviços especializados de impermeabilização para proteção total.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas e integradas para todas as necessidades do seu imóvel
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={service.title} className="group hover:shadow-xl transition-all duration-300 overflow-hidden animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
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
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 bg-secondary rounded-lg animate-fade-in [animation-delay:600ms]">
          <h3 className="text-2xl font-bold text-foreground mb-4">Planos Especiais</h3>
          <p className="text-muted-foreground text-lg">
            Para casas de repouso, escolas, administradoras de condomínio e comércios em geral. 
            Soluções sob medida para o que você precisa, com orçamento claro, detalhado e sem surpresas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
