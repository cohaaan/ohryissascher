import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Rav",
};

export default function AboutPage() {
  return (
    <main className="section wrap">
      <p className="kicker" style={{ textAlign: "left" }}>
        24 Adar Beis 5782
      </p>
      <h2>A paradigm of dveikus</h2>
      <p className="lede">
        Remembering Rav Yissochor Weissberg zt”l — son of Rav Shlomo Weissberg
        shlita, grandson of Rav Yaakov Weissberg zt”l.
      </p>

      <div className="split">
        <div className="prose">
          <p>
            On 24 Adar Beis 5782, Klal Yisrael lost a crown jewel whose ohr
            haTorah had already filled a short lifetime. In the world he is
            known for, he lived thirty-six years and put out thirty-six seforim.
            His Rosh Yeshiva, Rav Elya Ber Wachtfogel, described him as a yachid
            b’mino — one of the yechidei segulah of the generation — clearly
            mekushar to the maayan of Torah, which is how so much was given over
            in so little time.
          </p>
          <p>
            He grew as a masmid in Belmar and then among the yungerleit of Beis
            Medrash Govoha in Lakewood. His grandfather, Rav Yaakov, had been
            among the early talmidim of the yeshiva, close to Rav Aharon Kotler
            zt”l, and a talmid of Rav Gedalia Schorr and Rav Shlomo Heiman. That
            chain sat in the room with him.
          </p>
          <h3>Ameilus</h3>
          <p>
            He kept a daily seder in Nefesh HaChayim. He learned Rambam while
            walking. In a Chayeinu tribute, Yaakov Nussbaum wrote that over one
            bein hazmanim he stayed in the beis medrash to finish a sefer on
            Yevamos, living on little more than a loaf of bread so the sugya
            would not let him go. His last sefer, Achas B’Shanah, was closed
            while he was learning Megillah in depth during his final illness,
            and printed only weeks before the petirah.
          </p>
          <h3>Shabbos</h3>
          <p>
            Shabbos was the makom where lomdus, halachah, and pnimiyus met in
            his writing. Yoma DeNishmasa treats the day as a neshama — tefillos,
            zemiros, hanhagos of gedolim, and the inner meaning of even the
            “small” mitzvos of Erev Shabbos. A biweekly sheet, Shabbos
            Illuminated, was later adapted from those seforim so a family table
            could taste the same Torah. His own shiurim on Shabbos can still be
            heard on the Chayeinu hotline, option 1-1-32.
          </p>
          <p>
            He loved Yom Tov with the same heat. He composed niggunim. People
            remembered a tremendous anavah, a calm yishuv hadaas even in
            illness, and the way he could make another Yid feel seen — a letter
            to a chassan on his wedding day, a word about how an ehrliche Yid
            davens.
          </p>
          <h3>The Machon</h3>
          <p>
            Machon Ohr Yissachar continues to bring his seforim to light —
            expanded editions of Yoma DeNishmasa, Mafteach HaBeracha, Milli
            DeSidra, Milli DeBris, and the kuntres Bonei Olam on the romemus of
            a kollel yungerman. Haskamos from Rav Yisrael Tzvi Newman, Rav Aryeh
            Malkiel Kotler, and Rav Elya Ber Wachtfogel stand at the front of
            the volumes.
          </p>
          <h3>In print about him</h3>
          <p>
            <a href="/articles/chayeinu-hesped.pdf" target="_blank" rel="noreferrer">
              Chayeinu, Shavuos 5782 — “A Paradigm of Dveikus”
            </a>
            <br />
            <a href="/articles/seforim-shrank.pdf" target="_blank" rel="noreferrer">
              Yated Ne’eman, Seforim Shrank — on Yoma DeNishmasa
            </a>
            <br />
            <a href="/articles/shabbos-illuminated.pdf" target="_blank" rel="noreferrer">
              Shabbos Illuminated, adapted from his seforim
            </a>
          </p>
          <p>
            <Link href="/seforim">Learn the seforim →</Link>
          </p>
        </div>
        <div>
          <figure className="photo-frame">
            <img
              src="/portraits/color.png"
              alt="Rav Yissochor Weissberg zt&quot;l"
            />
          </figure>
          <ul className="timeline">
            <li>
              <strong>Lakewood</strong>
              <br />
              Yungerman in BMG; seforim written at 428 1st Street and later
              published by the Machon.
            </li>
            <li>
              <strong>5771–5781</strong>
              <br />
              Volume after volume: Yevamos, Taaniyos, Pesach, Purim, Shabbos,
              tefillah, and the moadim.
            </li>
            <li>
              <strong>24 Adar Beis 5782</strong>
              <br />
              Niftar at thirty-six, after an illness he received with ahavah.
            </li>
            <li>
              <strong>5783–</strong>
              <br />
              Machon Ohr Yissachar reprints and expands the library. Yoma
              DeNishmasa reaches the stores and is learned widely.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
