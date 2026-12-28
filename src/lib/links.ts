import { business } from "../content/business";

export function whatsappUrl(service?: string): string {
  const message = service
    ? `Olá, Amanda! Vi no site que você está chegando a Sorocaba. Gostaria de saber mais sobre ${service} e consultar a disponibilidade.`
    : "Olá, Amanda! Conheci seu site e gostaria de consultar a disponibilidade em Sorocaba.";
  return `https://wa.me/${business.phone}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(value: number): string {
  if (!Number.isFinite(value) || value < 0)
    throw new RangeError("Preço inválido");
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}
