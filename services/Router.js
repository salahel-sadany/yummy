const Router = {
  init() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link) {
        const url = link.getAttribute('href');

        if (!url || url.startsWith('http') || url.startsWith('#')) return;

        event.preventDefault();
        Router.go(url);
      }
    });

    window.addEventListener('popstate', (event) => {
      Router.go(event.state.route, false);
    });

    Router.go(location.pathname);
  },

  go(route, addToHistory = true) {
    console.log('Navigating to:', route);

    if (addToHistory) {
      history.pushState({ route }, null, route);
    }

    let pageElement = null;

    switch (route) {
      case '/':
        pageElement = document.createElement('meals-page');
        break;
      case '/search':
        pageElement = document.createElement('search-page');
        break;
      case '/categories':
        pageElement = document.createElement('categories-page');
        break;
      case '/area':
        pageElement = document.createElement('area-page');
        break;
      case '/ingredients':
        pageElement = document.createElement('ingredients-page');
        break;
      case '/contact':
        pageElement = document.createElement('contact-page');
        break;
      default:
        if (route.startsWith('/meal-')) {
          pageElement = document.createElement('details-page');

          const paramId = route.substring(route.lastIndexOf('-') + 1);
          pageElement.dataset.id = paramId;
        }

        if (route.startsWith('/category-')) {
          pageElement = document.createElement('category-meals-page');

          const paramId = route.substring(route.lastIndexOf('-') + 1);
          pageElement.dataset.id = paramId;
        }

        if (route.startsWith('/area-')) {
          pageElement = document.createElement('area-meals-page');

          const paramId = route.substring(route.lastIndexOf('-') + 1);
          pageElement.dataset.id = paramId;
        }

        if (route.startsWith('/ingredients-')) {
          pageElement = document.createElement('ingredient-meals-page');

          const paramId = route.substring(route.lastIndexOf('-') + 1);
          pageElement.dataset.id = paramId;
        }
        break;
    }

    if (pageElement) {
      document.querySelector('.content').innerHTML = '';
      document.querySelector('.content').appendChild(pageElement);
    }

    window.scrollTo(0, 0);
  },
};

export default Router;
