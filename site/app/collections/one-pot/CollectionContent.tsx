'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { recipes } from '../../../lib/recipes';
import { asset } from '../../../lib/site';

const LAYOUT_SETTLE_MS = 4500;

export default function CollectionContent() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), LAYOUT_SETTLE_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) {
    return <p className="loading">Setting the table…</p>;
  }

  const picks = recipes.filter((recipe) => recipe.collection === 'one-pot');

  return (
    <>
      <h1>One-pot dinners</h1>
      <p className="collection-lead">
        Fewer pans to wash and more time at the table. These dinners come together in a single pot
        or pan, with ingredients you can find in any shop.
      </p>
      <ul className="collection-grid">
        {picks.map((recipe) => (
          <li key={recipe.slug} className="collection-card">
            <Link href={`/recipes/${recipe.slug}/`} prefetch={false}>
              <Image src={asset(recipe.image)} alt="" width={640} height={360} />
              <h2>{recipe.title}</h2>
              <p>{recipe.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
