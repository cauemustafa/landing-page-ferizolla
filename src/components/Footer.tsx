import logo from "@/assets/ferizolla-logo.jpg";
import { Github } from "lucide-react";

const Footer = () => {
  return (
    <footer id="page-footer" className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Ferizolla Logo" className="h-12 w-auto" />
            <div>
              <p className="text-lg font-bold text-foreground">FERIZOLLA</p>
              <p className="text-sm text-muted-foreground">Manutenção e Soluções Integradas</p>
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center">
            <div className="flex items-center gap-2 text-center md:text-right">
              <span className="text-sm">Desenvolvido por</span>
              <a
                href="https://github.com/cauemustafa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-premium-silver hover:text-premium-white transition-colors duration-300 font-medium"
              >
                <Github size={16} />
                Cauê Mustafá
              </a>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground mb-2">
              © {new Date().getFullYear()} Ferizolla. Todos os direitos reservados.
            </p>
            <p className="text-xs text-muted-foreground">
              Seus dados são protegidos conforme LGPD
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
