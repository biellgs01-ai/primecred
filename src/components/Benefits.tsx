import { 
  Percent, 
  Clock, 
  Shield, 
  Smartphone, 
  HeadphonesIcon, 
  CreditCard 
} from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Percent,
      title: "Taxas Competitivas",
      description: "As melhores taxas do mercado a partir de 1,49% ao mês.",
    },
    {
      icon: Clock,
      title: "Aprovação Rápida",
      description: "Análise e resposta em até 24 horas úteis.",
    },
    {
      icon: Shield,
      title: "100% Seguro",
      description: "Seus dados protegidos com criptografia de ponta.",
    },
    {
      icon: Smartphone,
      title: "100% Online",
      description: "Todo o processo pelo celular ou computador.",
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte Humanizado",
      description: "Atendimento personalizado para tirar suas dúvidas.",
    },
    {
      icon: CreditCard,
      title: "Sem Entrada",
      description: "Parcele em até 60x sem precisar dar entrada.",
    },
  ];

  return (
    <section id="vantagens" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Vantagens
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Por que escolher a <span className="text-primary">PrimeCred?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos as melhores condições para você realizar seus sonhos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;