const Store = {
  meals: [],
  categories: [],
  areas: [],
  ingredients: [],
};

const proxiedStore = new Proxy(Store, {
  set(target, property, value) {
    target[property] = value;

    if (property === 'meals') window.dispatchEvent(new Event('appmealsloaded'));

    if (property === 'categories')
      window.dispatchEvent(new Event('appcategoriesloaded'));

    if (property === 'areas') window.dispatchEvent(new Event('appareasloaded'));

    if (property === 'ingredients')
      window.dispatchEvent(new Event('appingredientsloaded'));

    return true;
  },

  get(target, property) {
    return target[property];
  },
});

export default proxiedStore;
