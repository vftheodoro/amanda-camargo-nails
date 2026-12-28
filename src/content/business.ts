import type { Business } from "@/types/content";

export const business: Business = {
  name: "Amanda Camargo Nails",
  domain: "https://amandacamargonails.com.br",
  phone: "5513996747426",
  displayPhone: "(13) 99674-7426",
  instagramUrl: "https://www.instagram.com/amandacah_nails/",
  // Mudança em andamento: endereço e data de início ainda não confirmados.
  location: { city: "Sorocaba", state: "SP" },
};

export const policies = [
  "Marque com antecedência, conforme a disponibilidade.",
  "Se você tem alongamento ou outro procedimento feito por outra profissional, informe já no primeiro contato.",
  "Escolha o serviço com atenção para reservarmos o tempo adequado para você.",
  "Se precisar cancelar, avise com pelo menos 24 horas de antecedência.",
  "A tolerância de atraso é de 10 minutos. Após esse período, o atendimento poderá ser reduzido ou remarcado, conforme a disponibilidade.",
] as const;

export const faqs = [
  {
    question: "Amanda já atende em Sorocaba?",
    answer:
      "Ainda não. Amanda está se mudando para Sorocaba–SP junto com o seu negócio, e o endereço e a data de início ainda não foram confirmados. Fale pelo WhatsApp para consultar a disponibilidade e acompanhar a novidade.",
  },
  {
    question: "Qual é a diferença entre alongamento e banho de gel?",
    answer:
      "O alongamento em gel com molde F1 acrescenta comprimento às unhas. O banho de gel é aplicado sobre as unhas naturais, mantendo o comprimento e oferecendo uma camada de resistência. Na dúvida, converse com Amanda antes de escolher seu serviço.",
  },
  {
    question: "Quanto tempo preciso reservar?",
    answer:
      "Alongamento e banho de gel levam de 3 a 4 horas. A manicure tradicional e a manicure em gel levam de 1h30 a 2h30. O tempo pode variar conforme as condições das unhas e o trabalho escolhido.",
  },
  {
    question: "Quando devo fazer a manutenção?",
    answer:
      "A manutenção é indicada entre 15 e 30 dias, de acordo com o crescimento das unhas. Amanda orienta o intervalo adequado para cada cliente durante o atendimento.",
  },
  {
    question: "Como consulto a disponibilidade?",
    answer:
      "Fale com Amanda pelo WhatsApp. Os dias, os horários e o local do atendimento em Sorocaba ainda serão definidos. Os valores do site são a tabela atual: confirme-os na consulta.",
  },
  {
    question: "Posso fazer o serviço se tenho alongamento de outra profissional?",
    answer:
      "Sim, mas é importante informar isso no primeiro contato. Assim, Amanda poderá orientar sobre avaliação, eventual remoção e o tempo necessário para seu atendimento.",
  },
] as const;
