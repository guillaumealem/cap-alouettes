import { Image } from "lucide-react";
import { partners } from "./partners-data";

export function Partners() {
  if (!partners.length) return null;
  return (
    <section id="partenaires" className="partners" aria-labelledby="titre-partenaires">
      <div className="container">
        <h2 id="titre-partenaires"><span>Nos partenaires</span></h2>
        <p>Merci à nos partenaires pour leur soutien et leur confiance.</p>
        <ul className="partners-grid">
          {partners.map(partner => {
            const content = partner.logo
              ? <img src={partner.logo} alt={partner.name} loading="lazy" />
              : <><Image size={32} aria-hidden="true" /><span>{partner.name}</span></>;
            return <li key={partner.name} className="partner-card">
              {partner.url ? <a href={partner.url} target="_blank" rel="noopener noreferrer">{content}</a> : <div>{content}</div>}
            </li>;
          })}
        </ul>
        <a className="partner-contact" href="#contact">Vous souhaitez devenir partenaire ? Contactez-nous.</a>
      </div>
    </section>
  );
}
