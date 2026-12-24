import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="panel">
      <h1>Page not found</h1>
      <p className="lead">That page is not in the recipe box.</p>
      <Link className="button-link" href="/" prefetch={false}>
        Back to recipes
      </Link>
    </section>
  );
}
