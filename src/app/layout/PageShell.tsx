import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { Rail } from "@/app/layout/Rail";
import { useHexParallax } from "@/app/layout/useHexParallax";
import { LANGUAGE_HOME, type Language } from "@/lib/i18n/Language";
import "@/app/layout/PageShell.css";

interface PageShellProps {
  children: ReactNode;
  /** This page in each language, where the rail's language link leads. The homes by default. */
  translations?: Partial<Record<Language, string>>;
}

export function PageShell({ children, translations = LANGUAGE_HOME }: PageShellProps) {
  const shell = useRef<HTMLDivElement>(null);
  const [navOpen, setNavOpen] = useState(true);
  useHexParallax(shell);

  return (
    <div ref={shell} className={navOpen ? "hexbg with-rail" : "hexbg"}>
      <Rail
        open={navOpen}
        onToggle={() => setNavOpen((open) => !open)}
        translations={translations}
      />
      {children}
    </div>
  );
}
