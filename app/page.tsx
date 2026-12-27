import { Mail, MapPin, Phone, UsersRound } from "lucide-react";
import { ClubLogo } from "./club-logo";
import { club, demo } from "./club";
import { FacebookFeed } from "./facebook-feed";
import { Contact, Header } from "./interactive";

export default function Home() {
  return <>
    <a className="skip" href="#contenu">Aller au contenu</a>
    <div id="accueil" />
    <Header />
    <main id="contenu">
      <section className="hero" aria-labelledby="titre">
        <div className="intro">
          <div className="location"><MapPin aria-hidden size={19} strokeWidth={2.8} /> Benet, Vendée</div>
          <h1 id="titre">Courir pour<br />le plaisir<span>.</span></h1>
          <p>Course à pied et marche en groupe, <br />au cœur du Marais poitevin.</p>
          <a href="#contact" className="button join"><UsersRound size={21} strokeWidth={2.3} aria-hidden /> Rejoindre le club</a>
        </div>
        <div className="hero-photo">
          <img className="landscape" fetchPriority="high" src="./images/marais.jpg"
            srcSet="./images/marais-mobile.jpg 960w, ./images/marais.jpg 1920w"
            sizes="(max-width: 610px) 100vw, (max-width: 875px) 54vw, 42vw" width="1920" height="1440"
            alt="Chemin le long d’un canal du Marais poitevin, près d’Arçais" />
        </div>
        <FacebookFeed />
      </section>
      <section id="contact" className="practical" aria-labelledby="titre-contact">
        <div className="container practical-inner">
          <div className="contact-info">
            <h2 id="titre-contact"><span>Nous contacter</span></h2>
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
        <a className="social" href={club.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        <a className="social" href="./credits.html">Crédits</a>
      </div>
    </footer>
  </>;
}
