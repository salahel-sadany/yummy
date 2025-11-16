export class ContactPage extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const template = document.getElementById('contact-page-template');
    const content = template.content.cloneNode(true);
    this.appendChild(content);

    const form = this.querySelector('#contact');
    const inputs = this.querySelectorAll('input');
    const submitBtn = this.querySelector('#submitBtn');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
    });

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

    inputs.forEach((input, index) => {
      const inputNames = [
        'name',
        'email',
        'phone',
        'age',
        'password',
        'repassword',
      ];
      input.dataset.name = inputNames[index];

      input.addEventListener('input', () => {
        this.validateInput(input, index);
        this.toggleSubmitButton();
      });
    });
  }

  validateInput(input, index) {
    const formGroups = this.querySelectorAll('.form-group');
    const msg = formGroups[index].querySelector('.error-message');
    msg.hidden = true;

    if (!this.validationRules[input.dataset.name].regex.test(input.value)) {
      msg.textContent = this.validationRules[input.dataset.name].errorMessage;
      msg.hidden = false;
    } else {
      msg.hidden = true;
    }
  }

  toggleSubmitButton() {
    const submitBtn = this.querySelector('#submitBtn');
    const inputs = this.querySelectorAll('input');

    let allValid = true;

    inputs.forEach((input, index) => {
      const rule = this.validationRules[input.dataset.name];
      if (rule && !rule.regex.test(input.value)) {
        allValid = false;
      }
    });

    submitBtn.setAttribute('disabled', !allValid);
  }
}

customElements.define('contact-page', ContactPage);
