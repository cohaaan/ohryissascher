import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSefer, SEFORIM } from "@/lib/seforim";

type Params = { slug: string };

export function generateStaticParams() {
  return SEFORIM.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sefer = getSefer(slug);
  if (!sefer) return { title: "Sefer" };
  return { title: sefer.titleEn };
}

export default async function SeferPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const sefer = getSefer(slug);
  if (!sefer) notFound();

  const pdf = `/seforim/${sefer.slug}.pdf`;

  return (
    <main className="wrap sefer-hero">
      <p className="kicker" style={{ textAlign: "left" }}>
        <Link href="/seforim">← All seforim</Link>
        {" · "}
        {sefer.kind} · {sefer.topic}
      </p>
      <h1 lang="he" dir="rtl">
        {sefer.titleHe}
      </h1>
      <p className="name-en" style={{ textAlign: "left" }}>
        {sefer.titleEn}
      </p>
      <p className="lede" style={{ marginTop: "0.8rem" }}>
        {sefer.blurb}
      </p>
      <p className="caption">
        {sefer.pages} pages
        {sefer.year ? ` · ${sefer.year}` : ""} · Rav Yissochor Weissberg zt”l
      </p>
      <div className="btn-row">
        <a className="btn btn-gold" href={pdf} download={`${sefer.titleEn}.pdf`}>
          Download PDF
        </a>
        <a className="btn btn-ghost" href={pdf} target="_blank" rel="noreferrer">
          Open in a new tab
        </a>
      </div>
      <div className="reader">
        <iframe title={sefer.titleEn} src={`${pdf}#view=FitH`} />
      </div>
    </main>
  );
}
