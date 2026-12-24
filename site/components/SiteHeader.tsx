import Link from 'next/link';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" prefetch={false}>
        Pantry Notes
      </Link>
      <nav aria-label="Main">
        <Link href="/" prefetch={false}>Recipes</Link>
        <Link href="/seasonal/" prefetch={false}>Seasonal</Link>
        <Link href="/collections/one-pot/" prefetch={false}>One-pot</Link>
      </nav>
    </header>
  );
}
