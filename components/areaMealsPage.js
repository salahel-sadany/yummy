import { getAreaMealsByName } from '../services/areas.js';

export class AreaMealsPage extends HTMLElement {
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
    const meals = await getAreaMealsByName(name);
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

customElements.define('area-meals-page', AreaMealsPage);
