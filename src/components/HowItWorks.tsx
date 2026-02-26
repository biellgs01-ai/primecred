import { FileText, Search, CheckCircle, Banknote } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: FileText,
      step: "01",
      title: "Preencha o Formulário",
      description:
        "Informe seus dados pessoais e o valor desejado. É rápido e simples.",
    },
    {
      icon: Search,
      step: "02",
      title: "Análise de Crédito",
      description:
        "Nossa equipe analisa sua solicitação em até 24 horas úteis.",
    },
    {
      icon: CheckCircle,
      step: "03",
      title: "Aprovação do Crédito",
      description:
        "Receba a confirmação da aprovação e assine o contrato digitalmente.",
    },
    {
      icon: Banknote,
      step: "04",
      title: "Dinheiro na Conta",
      description:
        "Após assinatura, o dinheiro é depositado em até 48 horas úteis.",
    },
  ];

  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Como Funciona
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Seu empréstimo em <span className="text-primary">4 passos simples</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Processo 100% online, sem burocracia e com total segurança para você
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="relative group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-border z-0">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" />
                </div>
              )}

              <div className="relative bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full">
                {/* Step Number */}
                <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold shadow-lg">
                  {item.step}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;