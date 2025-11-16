export class CategoriesPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('categories-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    window.addEventListener('appcategoriesloaded', () => {
      this.render();
    });
    this.render();
  }

  render() {
    console.log(app);
    if (app.store.categories.length == 0) {
      this.querySelector('#categories').innerHTML = '<h1>LOADING...</h1>';
      return;
    }

    this.querySelector('#categories').innerHTML = '';
    for (let categ of app.store.categories) {
      const liCateg = document.createElement('li');
      liCateg.innerHTML = `
        <a href="/category-${categ.strCategory}">
        <img src="${categ.strCategoryThumb}" />
        <div class ="overlay">
        <h3>${categ.strCategory}</h3>
        <p>${categ.strCategoryDescription}</p>
        </div>
        </a>
      `;
      this.querySelector('#categories').appendChild(liCateg);
    }
  }
}

customElements.define('categories-page', CategoriesPage);
