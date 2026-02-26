import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-4xl mx-auto px-6 py-12 bg-white shadow-lg rounded-2xl mt-10 mb-10">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Termos de Uso
        </h1>

        <p className="mb-4">
          Ao acessar e utilizar este site, o usuário concorda com os
          presentes Termos de Uso.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          1. Natureza do Serviço
        </h2>
        <p className="mb-4">
          Nosso site realiza simulação e intermediação de propostas de
          crédito junto a instituições financeiras parceiras. Não somos
          uma instituição financeira.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          2. Responsabilidade
        </h2>
        <p className="mb-4">
          As condições finais de aprovação, taxas de juros e prazos são
          definidos exclusivamente pelas instituições financeiras.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          3. Uso do Site
        </h2>
        <p className="mb-4">
          O usuário compromete-se a fornecer informações verdadeiras
          durante o preenchimento do formulário.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          4. Alterações
        </h2>
        <p>
          Reservamo-nos o direito de modificar estes Termos a qualquer
          momento.
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Última atualização: Fevereiro de 2026.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;
