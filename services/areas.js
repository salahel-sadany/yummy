import API from './API.js';

export async function loadAreas() {
  const { meals: areas } = await API.fetchAreas();
  console.log(areas);
  app.store.areas = [...areas];
}

export async function getAreaMealsByName(name) {
  const { meals } = await API.fetchAreaMeals(name);
  console.log(meals);
  return meals.slice(0, 20);
}
