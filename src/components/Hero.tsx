import { useState, useMemo } from "react";
import { ArrowRight, Shield, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const WHATSAPP_NUMBER = "5511999999999"; // Altere para seu número

const Hero = () => {
  const [loanAmount, setLoanAmount] = useState(15000);
  const [months, setMonths] = useState(24);
  const rate = useMemo(() => {
    if (loanAmount <= 10000) return 0.0149;
    if (loanAmount <= 20000) return 0.0199;
    if (loanAmount <= 30000) return 0.0249;
    if (loanAmount <= 50000) return 0.0299;
    return 0.0349;
  }, [loanAmount]);

  const rateLabel = (rate * 100).toFixed(2).replace(".", ",") + "%";

  const monthlyPayment = useMemo(() => {
    const payment = loanAmount * (rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    return payment;
  }, [loanAmount, months, rate]);

  const benefits = [
    { icon: Shield, text: "100% Seguro" },
    { icon: Clock, text: "Aprovação Rápida" },
    { icon: CheckCircle2, text: "Sem Burocracia" },
  ];

  const scrollToForm = () => {
    document.getElementById("simular")?.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent("Olá! Gostaria de falar com um consultor sobre empréstimo.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const formatCurrency = (value: number) => {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  return (
    <section
      id="inicio"
      className="min-h-screen pt-20 md:pt-24 flex items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              ✨ Crédito fácil e rápido para você
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Seu Empréstimo{" "}
              <span className="text-gradient">Aprovado</span> em Minutos
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Realize seus sonhos com as melhores taxas do mercado. Simule agora
              e descubra quanto você pode conseguir sem sair de casa.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {benefits.map((benefit) => (
                <div
                  key={benefit.text}
                  className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border"
                >
                  <benefit.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {benefit.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="text-lg px-8 animate-pulse-glow" onClick={scrollToForm}>
                Simular Empréstimo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={openWhatsApp}>
                <MessageCircle className="w-5 h-5 mr-2" />
                Falar com Consultor
              </Button>
            </div>
          </div>

          {/* Calculator Card */}
          <div className="relative animate-slide-in-right">
            <div className="bg-card rounded-3xl p-8 shadow-2xl border border-border">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Simulação Rápida
                </h3>
                <p className="text-muted-foreground">
                  Ajuste os valores e veja sua parcela
                </p>
              </div>

              <div className="space-y-6">
                {/* Loan Amount Slider */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-sm text-muted-foreground">Valor do empréstimo</p>
                    <p className="text-lg font-bold text-primary">{formatCurrency(loanAmount)}</p>
                  </div>
                  <Slider
                    value={[loanAmount]}
                    onValueChange={(v) => setLoanAmount(v[0])}
                    min={1000}
                    max={100000}
                    step={1000}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>R$ 1.000</span>
                    <span>R$ 100.000</span>
                  </div>
                </div>

                {/* Months Slider */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-sm text-muted-foreground">Parcelas</p>
                    <p className="text-lg font-bold text-primary">{months}x</p>
                  </div>
                  <Slider
                    value={[months]}
                    onValueChange={(v) => setMonths(v[0])}
                    min={6}
                    max={60}
                    step={6}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>6x</span>
                    <span>60x</span>
                  </div>
                </div>

                {/* Result */}
                <div className="bg-secondary rounded-2xl p-6">
                  <p className="text-sm text-muted-foreground mb-1">Parcela estimada</p>
                  <p className="text-4xl font-bold text-primary">
                    {formatCurrency(monthlyPayment)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Taxa de {rateLabel} ao mês</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary rounded-xl p-4 text-center">
                    <p className="text-sm text-muted-foreground">Total a pagar</p>
                    <p className="text-lg font-bold text-foreground">
                      {formatCurrency(monthlyPayment * months)}
                    </p>
                  </div>
                  <div className="bg-secondary rounded-xl p-4 text-center">
                    <p className="text-sm text-muted-foreground">Taxa aplicada</p>
                    <p className="text-lg font-bold text-foreground">{rateLabel}</p>
                    <p className="text-xs text-muted-foreground">ao mês</p>
                  </div>
                </div>

                <Button className="w-full text-lg" size="lg" onClick={scrollToForm}>
                  Quero meu empréstimo
                </Button>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold shadow-lg">
              Aprovação em 24h
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
