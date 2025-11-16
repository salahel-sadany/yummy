import API from './API.js';

export async function loadCategories() {
  const { categories } = await API.fetchCategories();
  app.store.categories = [...categories];
}

export async function getCategoryMealsByName(name) {
  const { meals } = await API.fetchCategoryMeals(name);
  return meals.slice(0, 20);
}
