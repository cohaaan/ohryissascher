import Link from "next/link";
import { LIFETIME_SEFORIM, LIFETIME_YEARS } from "@/lib/seforim";

export default function HomePage() {
  return (
    <main>
      <section className="shaar">
        <img className="shaar-logo" src="/logo.png" alt="מכון אור יששכר" />
        <p className="kicker">Machon Ohr Yissachar</p>
        <div className="portrait-oval">
          <img
            src="/portraits/studio.png"
            alt="Rav Yissochor Weissberg zt&quot;l"
          />
        </div>
        <h1 className="name-he" lang="he" dir="rtl">
          רבי יששכר ווייסבערג זצ״ל
        </h1>
        <p className="name-en">Rav Yissochor Weissberg zt”l</p>
        <hr className="rule" />
        <p className="epitaph">
          In the world he is known for: {LIFETIME_YEARS} years, and{" "}
          {LIFETIME_SEFORIM} seforim. Niftar 24 Adar Beis 5782. His Torah still
          sits on the table.
        </p>
        <div className="stats">
          <div className="stat">
            <b>{LIFETIME_YEARS}</b>
            <span>Years in this world</span>
          </div>
          <div className="stat">
            <b>{LIFETIME_SEFORIM}</b>
            <span>Seforim he put out</span>
          </div>
          <div className="stat">
            <b>5782</b>
            <span>24 Adar Beis</span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="split">
          <div>
            <h2>A neshama still speaking</h2>
            <p className="lede">
              Rav Elya Ber Wachtfogel called him one of the yechidei segulah of
              the generation — a yungerman mekushar to the maayan of Torah, who
              reached clarity in many makomos before his thirty-seventh year.
            </p>
            <blockquote className="quote">
              Never satisfied with a cursory understanding, he showed how each
              chelek of Torah can be appreciated on so many levels.
              <cite>Yated Ne’eman, Seforim Shrank · Nissan 5783</cite>
            </blockquote>
            <div className="btn-row">
              <Link className="btn btn-gold" href="/seforim">
                Open the seforim
              </Link>
              <Link className="btn btn-ghost" href="/about">
                His life
              </Link>
            </div>
          </div>
          <figure className="photo-frame">
            <img
              src="/portraits/color.png"
              alt="Rav Yissochor Weissberg speaking at a simcha"
            />
            <figcaption className="caption">
              The joy he carried into a room
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section wrap">
        <div className="split">
          <figure className="photo-frame">
            <img
              src="/portraits/seforim.png"
              alt="Seforim of Machon Ohr Yissachar standing and lying on a table"
            />
            <figcaption className="caption">
              Seforim of Machon Ohr Yissachar
            </figcaption>
          </figure>
          <div>
            <h2>The shrank</h2>
            <p>
              His great sefer on Shabbos,{" "}
              <em>Yoma DeNishmasa</em> — the day of the soul — reached seforim
              stores in Lakewood and sold hundreds of copies in days. Around it
              stand volumes on the moadim, on Shas, on tefillah, and on the
              inner avodah of a ben aliyah.
            </p>
            <p>
              Open any title to read the PDF in the browser, or download it.
              Printed volumes are available from the Machon.
            </p>
            <div className="btn-row">
              <Link className="btn btn-gold" href="/seforim">
                Browse the seforim
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
