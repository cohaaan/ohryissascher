import type { Metadata } from "next";
import SeforimGrid from "@/components/SeforimGrid";
import { SEFORIM } from "@/lib/seforim";

export const metadata: Metadata = {
  title: "Seforim",
};

export default function SeforimPage() {
  return (
    <main className="section wrap">
      <p className="kicker" style={{ textAlign: "left" }}>
        The library
      </p>
      <h2>Seforim and kuntresim</h2>
      <p className="lede">
        In thirty-six years he put out thirty-six seforim. These volumes are
        here to learn — each title as it stands on the shaar. Printed seforim:
        Machon Ohr Yissachar.
      </p>
      <SeforimGrid />
      <p className="caption" style={{ marginTop: "2rem" }}>
        {SEFORIM.length} files · PDFs served from this site
      </p>
    </main>
  );
}
