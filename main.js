import Store from './services/Store.js';
import API from './services/API.js';
import { loadMeals } from './services/meals.js';
import Router from './services/Router.js';
import { MealsPage } from './components/mealsPage.js';
import { DetailsPage } from './components/detailsPage.js';
import { CategoriesPage } from './components/categoriesPage.js';
import { CategoryMealsPage } from './components/categoryMealsPage.js';
import { AreaPage } from './components/areaPage.js';
import { AreaMealsPage } from './components/areaMealsPage.js';
import { IngredientsPage } from './components/ingredientsPage.js';
import { IngredientMealsPage } from './components/ingredientMealsPage.js';
import { SearchPage } from './components/searchPage.js';
import { ContactPage } from './components/contactPage.js';
import { loadCategories } from './services/categories.js';
import { loadAreas } from './services/areas.js';
import { loadIngredients } from './services/ingredients.js';

window.app = {};
app.store = Store;
app.router = Router;

addEventListener('DOMContentLoaded', () => {
  app.router.init();
  loadMeals();
  loadCategories();
  loadAreas();
  loadIngredients();
  initNav();
  console.log(app);
});

function initNav() {
  const hamburgerBtn = document.querySelector(
    '[aria-controls="site-navigation"]'
  );

  hamburgerBtn.addEventListener('click', function toggleNavigation() {
    let isNavOpened = this.getAttribute('aria-expanded');

    if (isNavOpened == 'true') this.setAttribute('aria-expanded', 'false');
    else this.setAttribute('aria-expanded', 'true');
  });
}
