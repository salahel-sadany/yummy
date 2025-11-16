export class AreaPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('area-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    window.addEventListener('appareasloaded', () => {
      this.render();
    });
    this.render();
  }

  render() {
    if (app.store.areas.length == 0) {
      this.querySelector('#areas').innerHTML = '<h1>LOADING...</h1>';
      return;
    }

    this.querySelector('#areas').innerHTML = '';
    for (let area of app.store.areas) {
      const liArea = document.createElement('li');
      liArea.innerHTML = `
        <a  href="/area-${area.strArea}">
        <i class="fa-solid fa-house-laptop"></i>
        <h3>${area.strArea}</h3>
        </a>
      `;
      this.querySelector('#areas').appendChild(liArea);
    }
  }
}

customElements.define('area-page', AreaPage);
