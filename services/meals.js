import API from './API.js';

export async function loadMeals() {
  const { meals } = await API.fetchMeals();
  app.store.meals = [...meals].slice(0, 20);
}

export async function getMealById(id) {
  const {
    meals: [meal],
  } = await API.fetchMealById(id);

  return meal;
}

export async function getMealsByName(name) {
  const { meals } = await API.searchMeals(name);
  console.log(meals);

  if (!meals || meals.length === 0) {
    return null;
  }

  return meals;
}

export async function getMealsByLetter(letter) {
  const { meals } = await API.searchMealsF(letter);
  console.log(meals);

  if (!Array.isArray(meals)) {
    return null;
  }
  return meals;
}
