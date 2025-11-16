import { getIngredientMealsByName } from '../services/ingredients.js';

export class IngredientMealsPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('meals-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    this.render();
  }

  async render() {
    const name = this.dataset.id;
    const meals = await getIngredientMealsByName(name);
    console.log(meals);

    this.querySelector('#meals').innerHTML = '';
    for (let meal of meals) {
      const liMeal = document.createElement('li');
      liMeal.innerHTML = `
        <a href="/meal-${meal.idMeal}">
        <img src="${meal.strMealThumb}" />
        <div class ="overlay">${meal.strMeal}</div>
        </a>
      `;
      this.querySelector('#meals').appendChild(liMeal);
    }
  }
}

customElements.define('ingredient-meals-page', IngredientMealsPage);
