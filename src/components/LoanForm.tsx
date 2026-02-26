import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, User, Mail, Phone, DollarSign, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "5511999999999"; // Altere para seu número

const formSchema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres").max(100),
  email: z.string().email("Email inválido").max(255),
  telefone: z.string().min(10, "Telefone inválido"),
  cpf: z.string().min(11, "CPF inválido"),
  valorEmprestimo: z.string().min(1, "Selecione um valor"),
  rendaMensal: z.string().min(1, "Informe sua renda"),
  profissao: z.string().min(2, "Informe sua profissão").max(100),
});

type FormData = z.infer<typeof formSchema>;

const LoanForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    const message = `🏦 *Nova Solicitação de Empréstimo*\n\n` +
      `👤 *Nome:* ${data.nome}\n` +
      `📧 *Email:* ${data.email}\n` +
      `📱 *Telefone:* ${data.telefone}\n` +
      `🆔 *CPF:* ${data.cpf}\n` +
      `💰 *Valor Desejado:* ${data.valorEmprestimo}\n` +
      `💵 *Renda Mensal:* ${data.rendaMensal}\n` +
      `💼 *Profissão:* ${data.profissao}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Solicitação Enviada! ✅",
      description: "Você será redirecionado para o WhatsApp.",
    });

    reset();
    setIsSubmitting(false);
  };

  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1");
  };

  return (
    <section id="simular" className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Solicite Agora
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Faça sua <span className="text-primary">solicitação</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Preencha o formulário para receber uma simulação sujeita à análise.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-card rounded-3xl p-6 md:p-10 shadow-xl border border-border"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nome" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Nome Completo
                </Label>
                <Input id="nome" placeholder="Seu nome completo" {...register("nome")} className="h-12" />
                {errors.nome && <p className="text-sm text-destructive">{errors.nome.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  E-mail
                </Label>
                <Input id="email" type="email" placeholder="seu@email.com" {...register("email")} className="h-12" />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="telefone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  Telefone/WhatsApp
                </Label>
                <Input
                  id="telefone"
                  placeholder="(00) 00000-0000"
                  {...register("telefone")}
                  onChange={(e) => { e.target.value = formatPhone(e.target.value); }}
                  className="h-12"
                />
                {errors.telefone && <p className="text-sm text-destructive">{errors.telefone.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cpf" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  CPF
                </Label>
                <Input
                  id="cpf"
                  placeholder="000.000.000-00"
                  {...register("cpf")}
                  onChange={(e) => { e.target.value = formatCPF(e.target.value); }}
                  className="h-12"
                />
                {errors.cpf && <p className="text-sm text-destructive">{errors.cpf.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="valorEmprestimo" className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-primary" />
                  Valor Desejado
                </Label>
                <Select onValueChange={(value) => setValue("valorEmprestimo", value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Selecione o valor" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="R$ 1.000 a R$ 5.000">R$ 1.000 a R$ 5.000</SelectItem>
                    <SelectItem value="R$ 5.000 a R$ 10.000">R$ 5.000 a R$ 10.000</SelectItem>
                    <SelectItem value="R$ 10.000 a R$ 20.000">R$ 10.000 a R$ 20.000</SelectItem>
                    <SelectItem value="R$ 20.000 a R$ 50.000">R$ 20.000 a R$ 50.000</SelectItem>
                    <SelectItem value="Acima de R$ 50.000">Acima de R$ 50.000</SelectItem>
                  </SelectContent>
                </Select>
                {errors.valorEmprestimo && <p className="text-sm text-destructive">{errors.valorEmprestimo.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="rendaMensal" className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-primary" />
                  Renda Mensal
                </Label>
                <Input id="rendaMensal" placeholder="R$ 0,00" {...register("rendaMensal")} className="h-12" />
                {errors.rendaMensal && <p className="text-sm text-destructive">{errors.rendaMensal.message}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="profissao" className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  Profissão
                </Label>
                <Input id="profissao" placeholder="Sua profissão atual" {...register("profissao")} className="h-12" />
                {errors.profissao && <p className="text-sm text-destructive">{errors.profissao.message}</p>}
              </div>
            </div>
            <div className="flex items-start gap-3 mt-6 p-4 bg-muted/40 rounded-xl border border-border">
              <input type="checkbox" required className="mt-1" />
              <label className="text-sm text-muted-foreground leading-relaxed">
                Autorizo o uso dos meus dados para análise de crédito,
                conforme descrito na{" "}
                <a
                  href="/politica-de-privacidade"
                  target="_blank"
                  className="text-primary underline hover:opacity-80"
                >
                  Política de Privacidade
                </a>.
              </label>

            </div>

            <Button type="submit" size="lg" className="w-full mt-8 text-lg h-14" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : (
                <>
                  Solicitar Empréstimo
                  <Send className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-4">
              A solicitação não garante aprovação. A liberação do crédito
              está sujeita à análise da instituição financeira parceira.
            </p>

          </form>
        </div>
      </div>
    </section>
  );
};

export default LoanForm;
