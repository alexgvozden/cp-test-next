import Image from 'next/image';
import Link from 'next/link';
import { recipes } from '../lib/recipes';
import { asset } from '../lib/site';

export default function HomePage() {
  return (
    <>
      <section className="panel hero">
        <h1>Everyday recipes, kept simple</h1>
        <p className="lead">
          Seasonal ingredients, short ingredient lists and methods you can follow on a weeknight.
        </p>
        <Link className="button-link" href="/seasonal/" prefetch={false}>
          What&apos;s in season
        </Link>
      </section>

      <section className="recipes" aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured recipes</h2>
        <ul className="recipe-grid">
          {recipes.map((recipe) => (
            <li key={recipe.slug} className="recipe-card">
              <Link href={`/recipes/${recipe.slug}/`} prefetch={false}>
                <Image
                  src={asset(recipe.image)}
                  alt=""
                  width={640}
                  height={360}
                />
                <span className="recipe-card-title">{recipe.title}</span>
                <span className="recipe-card-summary">{recipe.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
