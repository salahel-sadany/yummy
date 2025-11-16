import API from './API.js';

export async function loadIngredients() {
  const { meals: ingredients } = await API.fetchIngredients();
  app.store.ingredients = [...ingredients.slice(0, 20)];
}

export async function getIngredientMealsByName(name) {
  const { meals } = await API.fetchingredientMeals(name);
  return meals.slice(0, 20);
}
