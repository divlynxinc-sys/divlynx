import { useId } from "react";

/** LinkedIn's mark in a round badge: white "in" on LinkedIn blue. */
export function LinkedInLogo(props) {
  return (
    <svg viewBox="0 0 24 24" focusable="false" {...props}>
      <circle cx="12" cy="12" r="12" fill="#0A66C2" />
      <g fill="#fff" transform="translate(4.88 4.87) scale(0.6)">
        <circle cx="5.337" cy="5.37" r="2.063" />
        <rect x="3.555" y="9" width="3.564" height="11.452" />
        <path d="M9.351 9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351z" />
      </g>
    </svg>
  );
}

/** Instagram's mark in a round badge: the white camera on its yellow-to-purple gradient. */
export function InstagramLogo(props) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" focusable="false" {...props}>
      <defs>
        <radialGradient id={id} cx="0.3" cy="1.07" r="1.3">
          <stop offset="0" stopColor="#FFDD55" />
          <stop offset="0.1" stopColor="#FFDD55" />
          <stop offset="0.5" stopColor="#FF543E" />
          <stop offset="1" stopColor="#C837AB" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill={`url(#${id})`} />
      <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="15.3" cy="8.7" r="0.85" fill="#fff" />
    </svg>
  );
}
