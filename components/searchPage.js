import { getMealsByLetter, getMealsByName } from '../services/meals.js';

export class SearchPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('search-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    const searchNameEl = this.querySelector('#searchName');
    const searchLetterEl = this.querySelector('#searchLetter');

    searchLetterEl.addEventListener('input', async (event) => {
      const letter = event.target.value;
      const meals = await getMealsByLetter(letter);

      if (!meals) return;

      document.startViewTransition(() => this.render(meals));
    });

    searchNameEl.addEventListener('input', async (event) => {
      const name = event.target.value;
      const meals = await getMealsByName(name);

      if (!meals) return;

      document.startViewTransition(() => this.render(meals));
    });
  }

  render(meals) {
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

customElements.define('search-page', SearchPage);
