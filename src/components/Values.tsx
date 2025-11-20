import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Shield } from "lucide-react";

const Values = () => {
  return (
    <section id="valores" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center animate-fade-in">
            Missão e Valores
          </h2>
          
          <Card className="mb-8 border-primary/20 animate-fade-in [animation-delay:200ms]">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Missão</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Oferecer serviços com excelência, garantindo confiança e total satisfação aos nossos clientes. 
                    Nosso compromisso é entender as necessidades de cada pessoa, entregando soluções sob medida 
                    com profissionalismo, atenção e dedicação.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-primary/20 animate-fade-in [animation-delay:300ms]">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Excelência</h3>
                <p className="text-muted-foreground">
                  Qualidade em cada detalhe, sempre atentos às expectativas dos clientes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 animate-fade-in [animation-delay:400ms]">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Atendimento Humanizado</h3>
                <p className="text-muted-foreground">
                  Valorizamos o relacionamento, ouvindo com empatia e buscando superar expectativas.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 animate-fade-in [animation-delay:500ms]">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Confiança</h3>
                <p className="text-muted-foreground">
                  Parcerias sólidas baseadas em transparência, respeito e responsabilidade.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 p-8 bg-card rounded-lg border border-border animate-fade-in [animation-delay:600ms]">
            <h3 className="text-2xl font-bold text-foreground mb-4">Orçamento Transparente</h3>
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
