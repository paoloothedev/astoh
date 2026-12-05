import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pg-hero"><div className="wrap">
      <h1 className="h1">404</h1>
      <p className="lead" style={{ marginTop: 20 }}>This page could not be found.</p>
      <p style={{ marginTop: 24 }}><Link className="link" href="/en"><span>ASTOH</span></Link></p>
    </div></section>
  );
}
