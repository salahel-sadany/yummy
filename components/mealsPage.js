export class MealsPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('meals-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    window.addEventListener('appmealsloaded', () => {
      this.render();
    });
    this.render();
  }

  render() {
    if (app.store.meals.length == 0) {
      this.querySelector('#meals').innerHTML = '<h1>LOADING...</h1>';
      return;
    }

    this.querySelector('#meals').innerHTML = '';
    for (let meal of app.store.meals) {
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

customElements.define('meals-page', MealsPage);
