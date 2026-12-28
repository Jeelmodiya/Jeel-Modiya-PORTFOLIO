import Link from "next/link";

export default function NotFound() {
  return (
    <main className="hero">
      <div className="wrap">
        <p className="eyebrow">Page not found</p>
        <h1>Jeel Modiya</h1>
        <p className="lede">That page does not exist. My work is on the home page.</p>
        <div className="cta">
          <Link className="btn primary" href="/">View my work</Link>
        </div>
      </div>
    </main>
  );
}
