import { useId } from "react";

export function ClubLogo() {
  const filterId = useId();

  return (
    <svg
      role="img"
      aria-label="Cap’Alouettes, Benet — Courir pour le plaisir"
      width="100%"
      viewBox="0 188 2172 348"
    >
      <filter id={filterId} colorInterpolationFilters="sRGB">
        {/* The PNG is slightly translucent even inside the letters. */}
        <feComponentTransfer in="SourceAlpha" result="silhouette">
          <feFuncA type="linear" slope="1.04" />
        </feComponentTransfer>
        <feFlood floodColor="var(--red)" result="red" />
        {/* Only the neutral lettering changes color with the theme. */}
        <feColorMatrix in="SourceGraphic" result="neutral" values="
          0 0 0 0 0
          0 0 0 0 0
          0 0 0 0 0
         -2 2 0 0 1" />
        <feFlood floodColor="var(--ink)" />
        <feComposite in2="neutral" operator="in" />
        <feComposite in2="red" operator="over" />
        <feComposite in2="silhouette" operator="in" />
      </filter>
      <image href="./images/cap-alouettes.png" width="2172" height="724" filter={`url(#${filterId})`} />
    </svg>
  );
}
