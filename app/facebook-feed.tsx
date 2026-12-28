import { useEffect, useRef, useState } from "react";
import { club } from "./club";

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
    <path d="M24 12A12 12 0 1 0 10.1 23.85v-8.38H7.08v-3.48h3.02V9.34c0-3.03 1.8-4.7 4.55-4.7 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.88V12h3.34l-.53 3.48h-2.81v8.37A12 12 0 0 0 24 12Z" />
  </svg>;
}

const consentKey = "cap-alouettes:facebook";

function facebookAllowed() {
  try {
    return localStorage.getItem(consentKey) === "yes";
  } catch {
    return false;
  }
}

function FacebookTimeline() {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const element = container.current!;
    const measure = () => setWidth(Math.min(500, Math.max(180, element.clientWidth)));
    measure();
    // Wait for the layout to settle before reloading the feed on resize.
    let timer: number;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 180);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const src = "https://www.facebook.com/plugins/page.php?href=" + encodeURIComponent(club.facebook)
    + "&tabs=timeline&width=" + width + "&height=560&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&locale=fr_FR";

  return <div className="timeline" ref={container}>
    {!loaded && <p role="status">Chargement des publications…</p>}
    {width > 0 && <iframe title="Publications Facebook de Cap’Alouettes"
      src={src} width={width} height="560" referrerPolicy="no-referrer" onLoad={() => setLoaded(true)} />}
  </div>;
}

export function FacebookFeed() {
  const [allowed, setAllowed] = useState(false);
  const pendingAnchor = useRef<string | null>(null);

  useEffect(() => {
    if (facebookAllowed()) {
      // Restoring the feed moves the sections below it after the initial anchor jump.
      if (location.hash === "#contact") pendingAnchor.current = "contact";
      setAllowed(true);
    }
    function sync(event: StorageEvent) {
      if (event.key === consentKey || event.key === null) setAllowed(facebookAllowed());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!allowed || !pendingAnchor.current) return;
    document.getElementById(pendingAnchor.current)?.scrollIntoView({ behavior: "instant" });
    pendingAnchor.current = null;
  }, [allowed]);

  function toggle() {
    try {
      if (allowed) localStorage.removeItem(consentKey);
      else localStorage.setItem(consentKey, "yes");
    } catch {
      // The in-memory choice still applies to the current page.
    }
    if (!allowed && window.matchMedia("(max-width: 875px)").matches) pendingAnchor.current = "facebook";
    setAllowed(!allowed);
  }

  return (
    <aside id="facebook" className="club-feed" aria-label="Fil Facebook de Cap’Alouettes">
      <div className={allowed ? "feed-controls" : "feed-invite"}>
        {allowed ? (
          <>
            <h2 className="section-title">Actualité</h2>
            <a href={club.facebook} target="_blank" rel="noopener noreferrer">
              <FacebookIcon /> Voir sur Facebook
            </a>
          </>
        ) : (
          <>
            <h2 className="section-title">La vie du club</h2>
            <p>Retrouvez les photos de nos sorties et les prochains rendez-vous des Alouettes.</p>
          </>
        )}
        <button type="button" className={allowed ? "revoke" : "button"} onClick={toggle}
          aria-expanded={allowed}>
          {allowed ? "Retirer l’autorisation" : <><FacebookIcon /> Afficher le fil Facebook</>}
        </button>
      </div>
      {allowed && <FacebookTimeline />}
    </aside>
  );
}
