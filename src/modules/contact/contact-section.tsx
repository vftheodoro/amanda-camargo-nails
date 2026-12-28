import { business } from "@/content/business";
import { whatsappUrl } from "@/lib/links";
import { Icon } from "@/components/icon";
import { BookingLink } from "@/components/booking-link";

export function ContactSection() {
  return (
    <section className="section contact-section" id="localizacao">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Novidade</p>
          <h2>
            Em breve
            <br />
            em <em>Sorocaba.</em>
          </h2>
          <p className="contact-intro">
            Amanda está se mudando para Sorocaba–SP com o seu negócio. O endereço
            e a data de início ainda serão definidos.
          </p>
          <div className="contact-details">
            <div>
              <Icon name="pin" />
              <p>
                <strong>Endereço em Sorocaba</strong>
                Ainda a confirmar.
              </p>
            </div>
            <div>
              <Icon name="clock" />
              <p>
                <strong>Dias e horários</strong>A definir. Consulte a Amanda.
              </p>
            </div>
            <div>
              <Icon name="message" />
              <p>
                <strong>Fale direto com a Amanda</strong>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {business.displayPhone}
                </a>
              </p>
            </div>
          </div>
          <a
            className="text-link"
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Acompanhar as novidades no Instagram <Icon name="arrow" />
          </a>
        </div>
        <div className="appointment-card">
          <span className="appointment-monogram" aria-hidden="true">
            AC
          </span>
          <p className="eyebrow">Um convite para você</p>
          <h3>
            Mais que unhas.
            <br />
            <em>Um momento seu.</em>
          </h3>
          <p>
            Escolha o seu cuidado favorito.
            <br />
            Consulte a disponibilidade com a Amanda.
          </p>
          <BookingLink />
          <a
            className="appointment-question"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ainda tem dúvidas? Vamos conversar <Icon name="arrow" />
          </a>
          <span className="appointment-note">
            <Icon name="heart" /> Atendimento individual e personalizado
          </span>
        </div>
      </div>
    </section>
  );
}
