"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SEFORIM, TOPICS, type Topic } from "@/lib/seforim";

export default function SeforimGrid() {
  const [topic, setTopic] = useState<Topic | "All">("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return SEFORIM.filter((s) => {
      if (topic !== "All" && s.topic !== topic) return false;
      if (!query) return true;
      const hay = `${s.titleHe} ${s.titleEn} ${s.subtitle} ${s.blurb}`.toLowerCase();
      return hay.includes(query);
    });
  }, [topic, q]);

  return (
    <>
      <div className="filters">
        <input
          className="search"
          type="search"
          placeholder="Search titles…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search seforim"
        />
        <button
          className="chip"
          type="button"
          aria-pressed={topic === "All"}
          onClick={() => setTopic("All")}
        >
          All
        </button>
        {TOPICS.map((t) => (
          <button
            key={t}
            className="chip"
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="empty">No sefer matches that search.</p>
      ) : (
        <div className="grid">
          {list.map((s) => (
            <Link key={s.slug} href={`/seforim/${s.slug}`} className="volume">
              <p className="volume-kind">
                {s.kind} · {s.topic}
              </p>
              <h2 lang="he" dir="rtl">
                {s.titleHe}
              </h2>
              <p className="volume-en">{s.titleEn}</p>
              <p>{s.subtitle}</p>
              <div className="volume-meta">
                <span>{s.pages} pages</span>
                <span>{s.year ?? ""}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
