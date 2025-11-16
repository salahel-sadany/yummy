const API = {
  url: 'https://www.themealdb.com/api/json/v1/1/',
  async fetchMeals() {
    const result = await fetch(this.url + 'search.php?s=');
    return await result.json();
  },

  async fetchMealById(id) {
    const result = await fetch(this.url + `lookup.php?i=${id}`);
    return await result.json();
  },

  async fetchCategories() {
    const result = await fetch(this.url + 'categories.php');
    return await result.json();
  },

  async fetchCategoryMeals(name) {
    const result = await fetch(this.url + `filter.php?c=${name}`);
    return await result.json();
  },

  async fetchAreas() {
    const result = await fetch(this.url + 'list.php?a=list');
    return await result.json();
  },

  async fetchAreaMeals(name) {
    const result = await fetch(this.url + `filter.php?a=${name}`);
    return await result.json();
  },

  async fetchIngredients() {
    const result = await fetch(this.url + 'list.php?i=list');
    return await result.json();
  },

  async fetchingredientMeals(name) {
    const result = await fetch(this.url + `filter.php?i=${name}`);
    return await result.json();
  },

  async searchMeals(name) {
    const result = await fetch(this.url + `search.php?s=${name}`);
    return await result.json();
  },

  async searchMealsF(letter) {
    const result = await fetch(this.url + `search.php?f=${letter}`);
    return await result.json();
  },
};

export default API;
