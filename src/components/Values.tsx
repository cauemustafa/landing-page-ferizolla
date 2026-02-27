import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Shield, Sparkles } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Values = () => {
  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();
  const { elementRef: missionRef, isVisible: missionVisible } = useIntersectionObserver();
  const { elementRef: valuesRef, isVisible: valuesVisible } = useIntersectionObserver();
  const { elementRef: transparencyRef, isVisible: transparencyVisible } = useIntersectionObserver();

  return (
    <section id="valores" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 
            ref={titleRef as React.RefObject<HTMLHeadingElement>}
            className={`text-4xl md:text-5xl font-bold text-foreground mb-12 text-center transition-all duration-700 ${
              titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Missão e Valores
          </h2>
          
          <Card 
            ref={missionRef as React.RefObject<HTMLDivElement>}
            className={`mb-8 border-primary/20 transition-all duration-700 ${
              missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <CardContent className="p-8">
              <div className="flex-col items-center justify-center gap-4 mb-2">
                <div className="flex justify-center items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                    <h3 className="text-2xl font-bold text-foreground text-center my-4">Missão</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Oferecer serviços com excelência, garantindo confiança e total satisfação aos nossos clientes. 
                    Nosso compromisso é entender as necessidades de cada pessoa, entregando soluções sob medida 
                    com profissionalismo, atenção e dedicação.
                  </p>
              </div>
            </CardContent>
          </Card>

          <div 
            ref={valuesRef as React.RefObject<HTMLDivElement>}
            className="grid md:grid-cols-3 gap-6"
          >
            <Card 
              className={`border-primary/20 transition-all duration-700 ${
                valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: valuesVisible ? '100ms' : '0ms' }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">Excelência</h3>
                </div>
                <p className="text-muted-foreground">
                  Qualidade em cada detalhe, sempre atentos às expectativas dos clientes.
                </p>
              </CardContent>
            </Card>

            <Card 
              className={`border-primary/20 transition-all duration-700 ${
                valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: valuesVisible ? '200ms' : '0ms' }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">Atendimento Humanizado</h3>
                </div>
                <p className="text-muted-foreground">
                  Valorizamos o relacionamento, ouvindo com empatia e buscando superar expectativas.
                </p>
              </CardContent>
            </Card>

            <Card 
              className={`border-primary/20 transition-all duration-700 ${
                valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: valuesVisible ? '300ms' : '0ms' }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">Confiança</h3>
                </div>
                <p className="text-muted-foreground">
                  Parcerias sólidas baseadas em transparência, respeito e responsabilidade.
                </p>
              </CardContent>
            </Card>
          </div>

          <div 
            ref={transparencyRef as React.RefObject<HTMLDivElement>}
            className={`mt-12 p-8 bg-card rounded-lg border border-border transition-all duration-700 ${
              transparencyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex justify-center items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground my-4 text-center">Orçamento Transparente</h3>
            </div>
            <p className="text-card-foreground text-lg leading-relaxed">
              Aqui, você sabe exatamente pelo que está pagando. Trabalhamos com orçamentos totalmente discriminados, 
              onde cada item, serviço e custo é descrito de forma clara e transparente. Assim, você tem total 
              controle e segurança para tomar sua decisão — sem surpresas no final.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
