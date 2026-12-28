import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone, UsersRound, X } from "lucide-react";
import { ClubLogo } from "./club-logo";
import { club, demo } from "./club";
import { FacebookFeed } from "./facebook-feed";
import { Partners } from "./partners";
import { Contact, Header } from "./interactive";

function LegalNotice() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return <>
    <button className="legal-link" type="button" aria-haspopup="dialog"
      onClick={() => setOpen(true)}>Mentions légales</button>
    {open && <dialog ref={dialog} className="legal-dialog" aria-labelledby="titre-mentions"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
          event.currentTarget.close();
        }
      }}>
      <div className="legal-heading">
        <h2 id="titre-mentions">Mentions légales</h2>
        <button className="legal-close" type="button" aria-label="Fermer les mentions légales"
          onClick={() => dialog.current?.close()}><X size={22} aria-hidden /></button>
      </div>
      <div className="legal-content">
        <section>
          <h3>Éditeur du site</h3>
          <p>CAP’ALOUETTES — Association loi 1901<br />
            Siège social : 15 rue Jean Moulin, 85490 Benet<br />
            Numéro RNA : W851002079<br />
            Téléphone : <a href={club.tel}>{club.telephone}</a><br />
            Directeur de la publication : [nom à confirmer]</p>
        </section>
        <section>
          <h3>Hébergement</h3>
          <p>GitHub Pages — GitHub, Inc.<br />
            88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis<br />
            Téléphone : +1 415 735 4488</p>
        </section>
        <section>
          <h3>Propriété intellectuelle</h3>
          <p>Les contenus du site sont protégés par les droits de leurs auteurs respectifs. Toute reproduction est soumise à leur autorisation, sauf exception légale ou licence applicable.</p>
        </section>
        <section>
          <h3>Création du site</h3>
          En cours
        </section>
      </div>
    </dialog>}
  </>;
}

export default function Home() {
  return <>
    <a className="skip" href="#contenu">Aller au contenu</a>
    <Header />
    <main id="contenu">
      <section className="hero" aria-labelledby="titre">
        <div className="intro">
          <div className="location"><MapPin aria-hidden size={19} strokeWidth={2.8} /> Benet, Vendée</div>
          <h1 id="titre">Courir pour<br />le plaisir<span>.</span></h1>
          <p>Course à pied et marche en groupe, <br />au cœur du Marais poitevin.</p>
          <a href="#contact" className="button join"><UsersRound size={21} strokeWidth={2.3} aria-hidden /> Rejoindre le club</a>
        </div>
        <picture className="hero-photo">
          <source media="(max-width: 875px)" type="image/avif"
            srcSet="./images/marais-480.avif 480w, ./images/marais-720.avif 720w"
            sizes="(max-width: 610px) 100vw, 55vw" />
          <source media="(max-width: 875px)" type="image/webp" srcSet="./images/marais-640.webp" />
          {/* The square source fills the height of the desktop hero with object-fit: cover. */}
          <source type="image/avif"
            srcSet="./images/marais-560.avif 560w, ./images/marais-704.avif 704w, ./images/marais-960.avif 960w"
            sizes="clamp(480px, 38vw, 704px)" />
          <img className="landscape" fetchPriority="high" src="./images/marais.webp" width="800" height="600"
            alt="Chemin le long d’un canal du Marais poitevin, près d’Arçais" />
        </picture>
        <FacebookFeed />
      </section>
      <Partners />
      <section id="contact" className="practical" aria-labelledby="titre-contact">
        <div className="container practical-inner">
          <div className="contact-info">
            <h2 id="titre-contact" className="section-title">Nous contacter</h2>
            <p>Une question sur les sorties ou l’adhésion au club ? {demo ? "Appelez-nous." : "Appelez-nous ou écrivez-nous."}</p>
            <div className="details">
              <a href={club.tel}><Phone size={20} aria-hidden />{club.telephone}</a>
              {demo
                ? <span><Mail size={21} aria-hidden />{club.email}</span>
                : <a href={'mailto:' + club.email}><Mail size={21} aria-hidden />{club.email}</a>}
            </div>
          </div>
          <Contact />
        </div>
      </section>
    </main>
    <footer>
      <div className="container">
        <a href="#accueil" className="brand" aria-label="Cap’Alouettes – Retour à l’accueil"><ClubLogo /></a>

        <span>Association de course à pied • Benet (85)</span>
        <div className="footer-links">
          <a className="social" href={club.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <LegalNotice />

        </div>
        <a href="https://bff.ecoindex.fr/redirect/?url=https%3A%2F%2Fguillaumealem.github.io%2Fcap-alouettes%2F" target="_blank">
          <img src="https://bff.ecoindex.fr/badge/?theme=light&url=https%3A%2F%2Fguillaumealem.github.io%2Fcap-alouettes%2F" alt="Ecoindex Badge" />
        </a>
      </div>
    </footer>
  </>;
}
