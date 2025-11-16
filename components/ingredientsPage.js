export class IngredientsPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('ingredients-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    window.addEventListener('appingredientsloaded', () => {
      this.render();
    });
    this.render();
  }

  render() {
    if (app.store.ingredients.length == 0) {
      this.querySelector('#ingredients').innerHTML = '<h1>LOADING...</h1>';
      return;
    }

    this.querySelector('#ingredients').innerHTML = '';
    for (let ingred of app.store.ingredients) {
      const liIngred = document.createElement('li');
      liIngred.innerHTML = `
        <a class="text-center" href="/ingredients-${ingred.strIngredient}">
        <i class="fa-solid fa-drumstick-bite"></i>
        <h3>${ingred.strIngredient}</h3>
        <p>${ingred.strDescription.split(' ').slice(0, 20).join(' ')}</p>
        </a>
      `;
      this.querySelector('#ingredients').appendChild(liIngred);
    }
  }
}

customElements.define('ingredients-page', IngredientsPage);
