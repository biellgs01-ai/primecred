import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import LoanForm from "@/components/LoanForm";
import Footer from "@/components/Footer";


const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
        <LoanForm />
      </main>
      <div className="max-w-4xl mx-auto mt-16 px-6">
  <div className="bg-gray-100 p-6 rounded-xl text-sm text-gray-700 space-y-3">
      <p>
        Este site atua como correspondente bancário e realiza intermediação
        de propostas de crédito junto a instituições financeiras parceiras.
      </p>

      <p>
        Não somos instituição financeira.
      </p>

      <p>
        A aprovação do crédito está sujeita à análise da instituição financeira,
        podendo variar conforme perfil e política interna.
      </p>

      <p>
        Taxas de juros, prazos e condições podem variar.
      </p>
    </div>
  </div>

      <Footer />
    </div>
  );
};

export default Index;