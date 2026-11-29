import { Fragment } from "react";
import "@fontsource-variable/archivo/wdth-italic.css";

interface ProseProps {
  /** Plain strings, and the titles of works, which are set in italics. */
  text: readonly (string | { cite: string })[];
}

export function Prose({ text }: ProseProps) {
  return text.map((piece) =>
    typeof piece === "string" ? (
      <Fragment key={piece}>{piece}</Fragment>
    ) : (
      <cite key={`cite:${piece.cite}`}>{piece.cite}</cite>
    ),
  );
}
