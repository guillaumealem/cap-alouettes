import { Mail, Menu, X, CircleCheck } from "lucide-react";
import { useState, useEffect, useRef, type FormEvent } from "react";
import { ClubLogo } from "./club-logo";
import { club, demo } from "./club";
import { partners } from "./partners-data";

const links = [
  ["accueil", "Accueil"],
  ["contact", "Nous contacter"],
  ...(partners.length ? [["partenaires", "Nos partenaires"]] : []),
];

export function Header() {
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("accueil");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function highlight() {
      const top = document.getElementById("contact")?.getBoundingClientRect().top;
      const partnerTop = document.getElementById("partenaires")?.getBoundingClientRect().top;
      const bottom = document.documentElement.scrollHeight - window.scrollY - window.innerHeight < 4;
      const atContact = window.scrollY === 0
        ? location.hash === "#contact"
        : bottom || (top !== undefined && top <= window.innerHeight * .42);
      const atPartners = partners.length > 0 && (location.hash === "#partenaires" && window.scrollY === 0 || window.scrollY > 0 && (bottom || (partnerTop !== undefined && partnerTop <= window.innerHeight * .42)));
      setActive(atPartners ? "partenaires" : atContact ? "contact" : "accueil");
    }
    highlight();
    if (location.hash === "#contact" || location.hash === "#partenaires") {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
    window.addEventListener("scroll", highlight, { passive: true });
    window.addEventListener("hashchange", highlight);
    window.addEventListener("resize", highlight);
    return () => {
      window.removeEventListener("scroll", highlight);
      window.removeEventListener("hashchange", highlight);
      window.removeEventListener("resize", highlight);
    };
  }, []);

  return <header
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) toggle(false); }}
    onKeyDown={e => { if (open && e.key === "Escape") { toggle(false); button.current?.focus(); } }}
  >
    <div className="container bar">
      <a href="#accueil" className="brand" aria-label="Cap’Alouettes – Accueil" onClick={() => toggle(false)}>
        <ClubLogo />
      </a>
      <button ref={button} className="menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="navigation" onClick={() => toggle(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={open ? "open" : ""} aria-label="Navigation principale">
        {links.map(([id, label]) => (
          <a key={id} href={'#' + id} aria-current={active === id ? "location" : undefined} onClick={() => toggle(false)}>{label}</a>
        ))}
      </nav>
    </div>
  </header>;
}

function showFeedback(element: HTMLParagraphElement | null) {
  element?.scrollIntoView({ block: "nearest" });
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "error" | "wait" | "activation">("idle");
  const busy = status === "busy";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (demo || busy || !form.reportValidity()) return;

    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    if (field("site")) return;

    setStatus("busy");
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + club.email, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: field("nom"),
          email: field("email"),
          _subject: "Contact depuis le site",
          message: field("message"),
        }),
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 429) {
        setStatus("wait");
        return;
      }
      const result = await response.json();
      if (/activat/i.test(result?.message)) {
        setStatus("activation");
      } else if (response.ok && (result?.success === true || result?.success === "true")) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form method="post" onSubmit={submit} onInput={() => { if (!busy) setStatus("idle"); }} aria-busy={busy}>
      <div className="form-row">
        <label>Nom et prénom<input autoComplete="name" name="nom" required maxLength={100} pattern=".*\S.*" readOnly={busy} /></label>
        <label>Adresse e-mail<input autoComplete="email" name="email" type="email" required maxLength={254} pattern=".+@.+\..+" readOnly={busy} /></label>
      </div>
      <label className="website" aria-hidden="true">Site web<input name="site" tabIndex={-1} autoComplete="off" /></label>
      <label>Votre message<textarea name="message" rows={4} maxLength={3000} required readOnly={busy}
        onChange={event => {
          const field = event.currentTarget;
          field.setCustomValidity(field.value.trim() ? "" : "Écrivez votre message.");
        }}
      /></label>
      {demo && <p className="demo">Formulaire de démonstration. Aucun message ne sera envoyé.</p>}
      <button className="button" type="submit" disabled={busy || demo}>
        <Mail size={19} aria-hidden /> {busy ? "Envoi en cours…" : "Envoyer"}
      </button>
      {status === "sent" && <p ref={showFeedback} className="success" role="status">
        <CircleCheck size={22} aria-hidden /> Votre message a bien été envoyé. Merci de nous avoir contactés !
      </p>}
      {status === "activation" && <p ref={showFeedback} role="status">L’envoi est en attente. L’association doit confirmer son adresse e-mail auprès de FormSubmit.</p>}
      {status === "error" && <p ref={showFeedback} role="alert">Envoi non confirmé. Réessayez ou écrivez à <a href={'mailto:' + club.email}>{club.email}</a>.</p>}
      {status === "wait" && <p ref={showFeedback} role="alert">Trop de tentatives d’envoi. Patientez un instant avant de réessayer.</p>}
    </form>
  );
}
