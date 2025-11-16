import { getMealById } from '../services/meals.js';

export class DetailsPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('details-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    // window.addEventListener('appmealsloaded', () => {
    //   this.render();
    // });
    this.render();
  }

  async render() {
    const id = this.dataset.id;
    const meal = await getMealById(id);
    console.log(meal);

    const imgBox = this.querySelector('.image-box');
    const textBox = this.querySelector('.text-box');

    imgBox.innerHTML = `
      <img src="${meal.strMealThumb}" />
      <h3>${meal.strMeal} </h3>
    `;

    textBox.innerHTML = `
      <h2>Instructions</h2>
      <p>${meal.strInstructions}</p>
      
      <p>
      <strong>Area:</strong> <span>${meal.strArea}</span>
      </p>

      <p>
      <strong>Category:</strong> <span>${meal.strCategory}</span>
      </p>

      <p>
      <strong>Recipes:</strong>
      <ul role="list" class="recipes"></ul>
      </p>

      <strong>Tags:</strong>

      <div>
      <a class="btn btn-src" target="_blank" href="${meal.strSource}">Source</a> 
      <a class="btn btn-ytb" target="_blank" href="${meal.strYoutube}">Youtube</a>
      </div>
    `;

    const recipesList = this.querySelector('.recipes');

    for (let i = 1; i <= 20; i++) {
      const tag = meal['strMeasure' + i] + ' ' + meal['strIngredient' + i];

      if (tag.trim() !== '') {
        console.log(tag);
        const recipeLi = document.createElement('li');
        recipeLi.textContent = tag;
        recipesList.appendChild(recipeLi);
      }
    }
  }
}
customElements.define('details-page', DetailsPage);
