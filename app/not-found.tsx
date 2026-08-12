import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section wrap">
      <h2>This page is not in the shrank</h2>
      <p className="lede">The sefer or page you asked for is not here.</p>
      <Link className="btn btn-gold" href="/seforim">
        Back to the seforim
      </Link>
    </main>
  );
}
