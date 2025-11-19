import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import logo from "@/assets/ferizolla-logo.jpg";

const Header = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999", "_blank");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/98 backdrop-blur-sm border-b border-border shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Ferizolla Logo" className="h-12 w-auto" />
            <div>
              <h2 className="text-xl font-bold text-foreground">FERIZOLLA</h2>
              <p className="text-xs text-muted-foreground">Manutenção e Soluções Integradas</p>
            </div>
          </div>
          <Button onClick={handleWhatsAppClick} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <MessageCircle className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Contato</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
