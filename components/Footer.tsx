import { MACHON } from "@/lib/seforim";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h3>{MACHON.nameHe}</h3>
        <p>
          {MACHON.nameEn} publishes the seforim of Rav Yissochor Weissberg zt”l.
          Yehi zichro baruch.
        </p>
        <p>
          <a href={`mailto:${MACHON.email}`}>{MACHON.email}</a>
        </p>
      </div>
      <div>
        <p>{MACHON.jerusalem}</p>
        <p>{MACHON.lakewood}</p>
        <p>{MACHON.phones.join(" · ")}</p>
        <p>{MACHON.family}</p>
      </div>
    </footer>
  );
}
