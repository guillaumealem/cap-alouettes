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
        {/* Use the difference between red and green to separate the red areas from the white details. */}
        <feColorMatrix in="SourceGraphic" values="
          0 0 0 0 1
          0 0 0 0 1
          0 0 0 0 1
         -2 2 0 0 1" />
        <feComposite in2="red" operator="over" />
        <feComposite in2="silhouette" operator="in" />
      </filter>
      <image href="./images/cap-alouettes.png" width="2172" height="724" filter={`url(#${filterId})`} />
    </svg>
  );
}
