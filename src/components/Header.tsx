import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { Menu, MessageCircle } from "lucide-react";
import logo from "@/assets/ferizolla-logo.jpg";

const navLinks = [
  { href: "servicos", label: "Serviços" },
  { href: "galeria", label: "Galeria" },
  { href: "sobre", label: "Quem Somos" },
  { href: "valores", label: "Valores" },
  { href: "contato", label: "Contato" },
];

const Header = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`, "_blank");
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/98 backdrop-blur-sm border-b border-border shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Ferizolla Logo" className="h-12 w-auto" />
            <div>
              <p className="text-xl font-bold text-foreground">FERIZOLLA</p>
              <p className="text-xs text-muted-foreground">Manutenção e Soluções Integradas</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.href}
                href={`#${link.href}`}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <Button onClick={handleWhatsAppClick} className="bg-whatsapp text-white hover:bg-whatsapp/90">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </Button>

            {/* Mobile Navigation */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Abrir menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="grid gap-6 text-lg font-medium mt-12">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={`#${link.href}`}
                      onClick={(e) => handleScroll(e, link.href)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
