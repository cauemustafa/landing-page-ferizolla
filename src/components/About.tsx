import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const About = () => {
  const { elementRef: titleRef, isVisible: titleVisible } = useIntersectionObserver();
  const { elementRef: contentRef, isVisible: contentVisible } = useIntersectionObserver();

  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 
            ref={titleRef as React.RefObject<HTMLHeadingElement>}
            className={`text-4xl md:text-5xl font-bold text-foreground mb-8 text-center transition-all duration-700 ${
              titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Quem Somos
          </h2>
          
          <div 
            ref={contentRef as React.RefObject<HTMLDivElement>}
            className={`space-y-6 text-lg text-muted-foreground leading-relaxed transition-all duration-700 delay-200 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p>
              A <span className="font-semibold text-foreground">Ferizolla</span> nasceu da visão de seu idealizador, 
              um profissional com ampla experiência na produção de eventos, onde desenvolveu profundo conhecimento 
              em montagens, desmontagens e soluções criativas.
            </p>
            
            <p>
              Em busca de um novo desafio, identificou a oportunidade de aplicar essa expertise em um setor essencial: 
              a prestação de serviços, com foco especial em manutenções e serralheria.
            </p>
            
            <div className="bg-primary/5 p-8 rounded-lg border-l-4 border-primary">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Valorizamos Cada Necessidade — Do Urgente ao Sonhado
              </h3>
              <p>
                Sabemos que reparos emergenciais muitas vezes fogem do nosso controle. Mas também entendemos que 
                há investimentos feitos com o coração — melhorias em nossos lares ou locais de trabalho que 
                representam sonhos e conquistas.
              </p>
              <p className="mt-4">
                É por isso que queremos ouvir você com atenção e cuidado, para entender suas necessidades e 
                participar ativamente da realização do que realmente importa para você.
              </p>
              <p className="mt-4 font-semibold text-foreground">
                Mais do que prestar um serviço, queremos fazer parte da sua história.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
