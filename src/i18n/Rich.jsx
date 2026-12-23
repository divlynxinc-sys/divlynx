import { Fragment } from "react";
import Scribble from "../components/Scribble";

/**
 * Text with light markup from the message files:
 * [[words]] get a hand-drawn Scribble, **words** are bold, ==words== are
 * highlighted with a marker.
 */
export default function Rich({ text, variant = "underline" }) {
  return text.split(/(\[\[.+?\]\]|\*\*.+?\*\*|==.+?==)/).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const inner = part.slice(2, -2);
    if (part.startsWith("[[")) return <Scribble key={i} variant={variant}>{inner}</Scribble>;
    if (part.startsWith("**")) return <strong key={i}>{inner}</strong>;
    return <mark key={i} className="hl">{inner}</mark>;
  });
}
