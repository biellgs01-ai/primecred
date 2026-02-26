import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-4xl mx-auto px-6 py-12 bg-white shadow-lg rounded-2xl mt-10 mb-10">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Política de Privacidade
        </h1>

        <p className="mb-4">
          Esta Política de Privacidade descreve como coletamos, utilizamos e
          protegemos as informações fornecidas pelos usuários em nosso site.
          Atuamos em conformidade com a Lei Geral de Proteção de Dados
          (Lei nº 13.709/2018 - LGPD).
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          1. Informações Coletadas
        </h2>
        <p className="mb-4">
          Podemos coletar informações como nome completo, telefone, CPF,
          renda mensal e outros dados necessários para simulação e análise
          de crédito.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          2. Uso das Informações
        </h2>
        <p className="mb-4">
          Os dados coletados são utilizados exclusivamente para análise,
          simulação e oferta de propostas de crédito, além de comunicação
          com o usuário.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          3. Compartilhamento de Dados
        </h2>
        <p className="mb-4">
          As informações poderão ser compartilhadas com instituições
          financeiras parceiras para viabilizar a análise e concessão de
          crédito. Não comercializamos dados pessoais.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          4. Segurança das Informações
        </h2>
        <p className="mb-4">
          Utilizamos medidas técnicas e administrativas para proteger
          os dados pessoais contra acessos não autorizados.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          5. Direitos do Usuário
        </h2>
        <p className="mb-4">
          O usuário pode solicitar acesso, correção ou exclusão de seus
          dados pessoais a qualquer momento, conforme previsto na LGPD.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">
          6. Contato
        </h2>
        <p>
          Para dúvidas sobre esta Política de Privacidade, entre em contato
          pelo e-mail: contato@seudominio.com
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Última atualização: Fevereiro de 2026.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
