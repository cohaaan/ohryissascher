import { MACHON } from "@/lib/seforim";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img
          className="footer-logo"
          src="/logo.png"
          alt={MACHON.nameHe}
        />
        <p>
          {MACHON.nameEn} publishes the seforim of Rav Yissochor Weissberg zt”l.
          Yehi zichro baruch.
        </p>
      </div>
      <div>
        <h3>{MACHON.nameHe}</h3>
        <p>{MACHON.street}</p>
        <p>{MACHON.city}</p>
        <p>{MACHON.phones.join(" | ")}</p>
        <p>
          <a href={`mailto:${MACHON.email}`}>{MACHON.email}</a>
        </p>
      </div>
    </footer>
  );
}
