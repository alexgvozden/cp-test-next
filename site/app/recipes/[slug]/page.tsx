import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { findRecipe, recipes } from '../../../lib/recipes';
import { asset } from '../../../lib/site';
import RecipeActions from './RecipeActions';

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

type RecipePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: RecipePageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = findRecipe(slug);
  return {
    title: recipe ? `${recipe.title} | Pantry Notes` : 'Recipe | Pantry Notes',
  };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { slug } = await params;
  const recipe = findRecipe(slug);
  if (!recipe) {
    notFound();
  }

  return (
    <article className="panel recipe">
      <h1>{recipe.title}</h1>
      <p className="lead">{recipe.summary}</p>
      <p className="meta">
        {recipe.time} · Serves {recipe.serves}
      </p>
      <Image
        className="recipe-image"
        src={asset(recipe.image)}
        alt=""
        width={640}
        height={360}
      />
      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
      <h2>Method</h2>
      <RecipeActions title={recipe.title} steps={recipe.steps} />
    </article>
  );
}
