import { TAGLINE_WORDS } from "../site";
import "../css/tagline.css";

/**
 * The brand tagline, "think. build. automate.", written by hand: each word in
 * the handwriting face with an amber full stop. Reads as the plain sentence
 * "Think. Build. Automate." to assistive technology. It stays English, left to
 * right, in every language: it is the brand line.
 */
export default function Tagline({ className = "", as: Tag = "p" }) {
  return (
    <Tag className={`tagline ${className}`.trim()} dir="ltr" lang="en">
      {TAGLINE_WORDS.map((word, i) => (
        <span key={word} className="tagline__word">
          {word.toLowerCase()}
          <span className="tagline__dot">.</span>
          {i < TAGLINE_WORDS.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
