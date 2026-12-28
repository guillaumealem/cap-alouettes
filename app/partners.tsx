import { Image } from "lucide-react";
import { partners } from "./partners-data";

export function Partners() {
  if (!partners.length) return null;
  return (
    <section id="partenaires" className="partners container" aria-labelledby="titre-partenaires">
      <h2 id="titre-partenaires" className="section-title">Nos partenaires</h2>
      <p>Merci à nos partenaires pour leur soutien et leur confiance.</p>
      <ul className="partners-grid">
        {partners.map(({ name, logo, url }) => {
          const content = logo
            ? <img src={logo} alt={name} loading="lazy" />
            : <><Image size={32} aria-hidden="true" />{name}</>;
          return url
            ? <li key={name}><a className="partner-card" href={url} target="_blank" rel="noopener noreferrer">{content}</a></li>
            : <li key={name} className="partner-card">{content}</li>;
        })}
      </ul>
      <a className="partner-contact" href="#contact">Vous souhaitez devenir partenaire ? Contactez-nous.</a>
    </section>
  );
}
