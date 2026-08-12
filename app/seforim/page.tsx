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
      <h2>Twenty-four seforim and kuntresim</h2>
      <p className="lede">
        Each title is the name on the shaar of the sefer itself. Open a volume
        to read the PDF, or download it. Printed seforim: Machon Ohr Yissachar.
      </p>
      <SeforimGrid />
      <p className="caption" style={{ marginTop: "2rem" }}>
        {SEFORIM.length} files · PDFs served from this site
      </p>
    </main>
  );
}
