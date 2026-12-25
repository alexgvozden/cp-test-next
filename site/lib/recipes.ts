export type Step = {
  instruction: string;
};

export type Recipe = {
  slug: string;
  title: string;
  summary: string;
  time: string;
  serves: number;
  image: string;
  ingredients: string[];
  steps: Step[];
  collection?: 'one-pot';
};

export const recipes: Recipe[] = [
  {
    slug: 'lemon-pasta',
    title: 'Lemon pasta',
    summary: 'A bright, creamy pasta that comes together in the time it takes to boil water.',
    time: '20 minutes',
    serves: 2,
    image: '/illustrations/lemon-pasta.svg',
    ingredients: [
      '200 g spaghetti',
      '1 lemon, zest and juice',
      '2 tbsp olive oil',
      '30 g grated hard cheese',
      'Black pepper',
    ],
    steps: [
      { instruction: 'Boil the spaghetti in well-salted water until just tender.' },
      { instruction: 'Whisk the lemon zest and juice with the olive oil and cheese.' },
      { instruction: 'Toss the drained pasta with the lemon mixture and a splash of pasta water.' },
      { instruction: 'Finish with plenty of black pepper and serve straight away.' },
    ],
  },
  {
    slug: 'herb-butter',
    title: 'Herb butter',
    summary: 'A soft compound butter to keep in the fridge for bread, potatoes and grilled vegetables.',
    time: '10 minutes',
    serves: 8,
    image: '/illustrations/herb-butter.svg',
    ingredients: [
      '120 g soft unsalted butter',
      '2 tbsp chopped parsley',
      '1 tbsp chopped chives',
      '1 small garlic clove, crushed',
      'Zest of half a lemon',
    ],
    steps: [
      { instruction: 'Mash the soft butter with a fork until smooth.' },
      { instruction: 'Mix in the parsley, chives, garlic and lemon zest.' },
      { instruction: 'Shape into a log, wrap and chill until firm.' },
    ],
  },
  {
    slug: 'tomato-toast',
    title: 'Tomato toast',
    summary: 'Crunchy toast rubbed with garlic and piled with ripe tomatoes and olive oil.',
    time: '10 minutes',
    serves: 2,
    image: '/illustrations/tomato-toast.svg',
    ingredients: [
      '2 thick slices of sourdough',
      '3 ripe tomatoes, chopped',
      '1 garlic clove, halved',
      '1 tbsp olive oil',
      'A few basil leaves',
    ],
    steps: [
      { instruction: 'Toast the bread until crisp at the edges.' },
      { instruction: 'Rub the warm toast with the cut garlic clove.' },
      { instruction: 'Spoon over the tomatoes, drizzle with olive oil and scatter the basil.' },
    ],
  },
  {
    slug: 'tomato-soup',
    title: 'One-pot tomato soup',
    summary: 'Roasted tomatoes and onions simmered into a smooth soup, all in one pot.',
    time: '45 minutes',
    serves: 4,
    image: '/illustrations/tomato-soup.svg',
    ingredients: [
      '1 kg ripe tomatoes, halved',
      '2 onions, quartered',
      '3 garlic cloves',
      '2 tbsp olive oil',
      '500 ml vegetable stock',
    ],
    steps: [
      { instruction: 'Warm the oil in a large pot and soften the onion and garlic.' },
      { instruction: 'Add the tomatoes and cook until they collapse into a sauce.' },
      { instruction: 'Pour in the stock and simmer for 20 minutes.' },
      { instruction: 'Blend until smooth and season to taste.' },
    ],
    collection: 'one-pot',
  },
  {
    slug: 'chickpea-curry',
    title: 'Chickpea curry',
    summary: 'A quick coconut curry with chickpeas and spinach, made in a single pan.',
    time: '30 minutes',
    serves: 4,
    image: '/illustrations/chickpea-curry.svg',
    ingredients: [
      '2 tins chickpeas, drained',
      '1 tin coconut milk',
      '2 tbsp curry paste',
      '150 g spinach',
      '1 onion, chopped',
    ],
    steps: [
      { instruction: 'Soften the onion in a little oil in a deep pan.' },
      { instruction: 'Stir in the curry paste, chickpeas and coconut milk.' },
      { instruction: 'Simmer for 15 minutes, then fold through the spinach.' },
    ],
    collection: 'one-pot',
  },
];

export function findRecipe(slug: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.slug === slug);
}
