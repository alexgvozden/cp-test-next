'use client';

import { useState } from 'react';
import { scaleIngredient } from '../../../lib/scale';

export default function Ingredients({ ingredients }: { ingredients: string[] }) {
  const [shown, setShown] = useState(ingredients);

  return (
    <>
      <ul>
        {shown.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
      <button type="button" onClick={() => setShown(ingredients.map((ingredient) => scaleIngredient(ingredient, 2)))}>
        Cook for twice as many
      </button>
    </>
  );
}
