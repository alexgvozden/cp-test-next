/** An ingredient for more people: "200 g spaghetti" for twice as many is "400 g spaghetti". */
export function scaleIngredient(ingredient: string, times: number): string {
  const amount = ingredient.match(/^\d+/);
  if (!amount) return ingredient;
  return `${Number(amount[0]) * times}${ingredient.slice(amount[0].length)}`;
}
