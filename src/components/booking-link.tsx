import { whatsappUrl } from "@/lib/links";
import { Icon } from "./icon";

export function BookingLink({
  className = "",
  children = "Consultar disponibilidade",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`button button-primary ${className}`}
    >
      <Icon name="calendar" />
      <span>{children}</span>
      <Icon name="arrow" />
    </a>
  );
}
