import { DollarSign, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="contato" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">
                E. <span className="text-primary">Empréstimo</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-md mb-6">
              Somos uma empresa especializada em soluções financeiras, oferecendo
              crédito com as melhores condições do mercado para realizar seus
              sonhos.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-muted-foreground hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="text-muted-foreground hover:text-primary transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <Link to="/politica-de-privacidade">Política de Privacidade</Link>
              </li>
              <li>
                <Link to="/termos-de-uso">Termos de Uso</Link>

              </li>
              <li>
                <a href="#vantagens" className="text-muted-foreground hover:text-primary transition-colors">
                  Vantagens
                </a>
              </li>
              <li>
                <a href="#simular" className="text-muted-foreground hover:text-primary transition-colors">
                  Simular Empréstimo
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                primecred@gmail.com.br
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                (11) 99999-9999
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-muted-foreground/20 mt-12 pt-8 text-center text-muted-foreground text-sm">
          <p>© 2024 PrimeCred. Todos os direitos reservados.</p>
          <p className="mt-2">
            CNPJ: 00.000.000/0001-00 | Correspondente bancário autorizado
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;