import { PageIntro } from "@/components/page-intro";
import { ContactSection } from "@/modules/contact/contact-section";
import { policies } from "@/content/business";
import { Icon } from "@/components/icon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Contato: em breve em Sorocaba",
  "Fale com a nail designer Amanda Camargo pelo WhatsApp (13) 99674-7426 e consulte a disponibilidade. Endereço e data em Sorocaba a confirmar.",
  "/contato",
);
export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Vamos marcar um momento seu?"
        title={
          <>
            O cuidado começa
            <br />
            com um <em>olá.</em>
          </>
        }
        description="Converse com Amanda para escolher o serviço ideal e consultar a disponibilidade. Em breve em Sorocaba–SP."
        path="/contato"
        label="Contato"
      />
      <ContactSection />
      <section className="section">
        <div className="container policy-layout">
          <div>
            <p className="eyebrow">Antes de marcar</p>
            <h2>
              Combinados que
              <br />
              cuidam do <em>seu tempo.</em>
            </h2>
          </div>
          <ul className="policy-list">
            {policies.map((policy) => (
              <li key={policy}>
                <Icon name="check" />
                <span>{policy}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
