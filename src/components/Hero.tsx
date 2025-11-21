import { Button } from "@/components/ui/button";
import { HandCoins } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <section className="dark relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroImage}
          alt="Serviços de manutenção, serralheria e soluções integradas em Pinheiros, São Paulo"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          width={1920}
          height={1080}
        />
        {/* Overlay escuro para melhorar legibilidade do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70" />
      </div>
      
      <div className="container relative z-10 px-4 mx-auto flex items-center justify-center h-full">
        <div className="max-w-5xl text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-relaxed animate-fade-in">
            Todas as soluções que você precisa, em um só <span className="text-muted-foreground">lugar</span>
          </h1>
          <p className="text-xl md:text-2xl text-card-foreground mb-8 leading-relaxed animate-fade-in [animation-delay:200ms]">
            Manutenção, serralheria e soluções integradas para proprietários de imóveis comerciais e residenciais em Pinheiros, São Paulo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in [animation-delay:400ms]">
            <Button 
              size="lg" 
              onClick={handleWhatsAppClick}
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
            >
              <HandCoins className="mr-1 h-5 w-5" />
              Peça um Orçamento Agora
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-primary text-foreground hover:bg-primary hover:text-primary-foreground"
              onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Conheça Nossos Serviços
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
