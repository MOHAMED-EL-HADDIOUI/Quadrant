import { Link } from "@tanstack/react-router";

/**
 * Branded 404. Without this the router falls back to its generic
 * `<p>Not Found</p>` and logs a console warning on every unmatched URL.
 */
export function NotFoundComponent() {
  return (
    <main className="notfound">
      <span className="notfound-code" aria-hidden="true">
        404
      </span>
      <h1 className="notfound-title">
        Cette page n&apos;existe pas
        <span className="notfound-alt">This page doesn&apos;t exist</span>
      </h1>
      <Link className="notfound-home" to="/">
        ← Retour à Quadrant · Back to Quadrant
      </Link>
    </main>
  );
}