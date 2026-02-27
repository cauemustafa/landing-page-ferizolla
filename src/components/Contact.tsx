import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, MapPin, Mail } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Contact = () => {
  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();
  const { elementRef: cardsRef, isVisible: cardsVisible } = useIntersectionObserver();
  const { elementRef: ctaRef, isVisible: ctaVisible } = useIntersectionObserver();

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div
            ref={titleRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 ${
              titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Entre em Contato
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Estamos prontos para atender suas necessidades com agilidade e profissionalismo
            </p>
          </div>

          <div 
            ref={cardsRef as React.RefObject<HTMLDivElement>}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <Card 
              className={`transition-all duration-700 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: cardsVisible ? '100ms' : '0ms' }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Localização</h3>
                <p className="text-muted-foreground">Pinheiros, São Paulo</p>
              </CardContent>
            </Card>

            <Card 
              className={`transition-all duration-700 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: cardsVisible ? '200ms' : '0ms' }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground text-sm">{import.meta.env.VITE_EMAIL_ADDRESS}</p>
              </CardContent>
            </Card>

            <Card 
              className={`transition-all duration-700 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: cardsVisible ? '300ms' : '0ms' }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-whatsapp/10 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-6 w-6 text-whatsapp" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                <p className="text-muted-foreground">Atendimento Rápido</p>
              </CardContent>
            </Card>
          </div>

          <div 
            ref={ctaRef as React.RefObject<HTMLDivElement>}
            className={`bg-card border border-border p-12 rounded-lg transition-all duration-700 ${
              ctaVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Pronto para começar seu projeto?
            </h3>
            <p className="text-xl mb-8 text-card-foreground">
              Fale conosco agora e receba um orçamento claro e detalhado
            </p>
            <Button 
              size="lg"
              onClick={handleWhatsAppClick}
              className="bg-whatsapp text-white hover:bg-whatsapp hover:text-white text-lg px-8 py-6"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
