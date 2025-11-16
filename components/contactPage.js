export class ContactPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('contact-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    this.form = this.querySelector('#contact');
    this.inputs = this.querySelectorAll('input');

    this.validationRules = {
      name: {
        regex: /^[A-Za-z\s]+$/,
        errorMessage: 'Special characters and numbers not allowed',
      },
      email: {
        regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        errorMessage: 'Email not valid *exemple@yyy.zzz',
      },
      phone: {
        regex: /^\+?\d{10,15}$/,
        errorMessage: 'Enter valid Phone Number',
      },
      age: {
        regex: /^(?:[1-9]|[1-9][0-9]|1[0-1][0-9]|120)$/,
        errorMessage: 'Enter valid age',
      },
      password: {
        regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        errorMessage:
          'Enter valid password *Minimum eight characters, at least one letter and one number:*',
      },
    };

    this.inputs.forEach((input, index) => {
      const inputNames = [
        'name',
        'email',
        'phone',
        'age',
        'password',
        'repassword',
      ];
      input.dataset.name = inputNames[index];

      input.addEventListener('input', () => this.validateInput(input));
    });
  }

  validateInput(input) {}
}

customElements.define('contact-page', ContactPage);
