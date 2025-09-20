
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
if (toggle && menu){
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
const form = document.getElementById('contactForm');
if (form){
  form.addEventListener('submit', (e) => {
    let ok = true;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const nameErr = form.querySelector('#nameError');
    const emailErr = form.querySelector('#emailError');
    if (!name.value.trim() || name.value.trim().length < 2){
      nameErr.textContent = 'Введіть імʼя (мінімум 2 символи)';
      ok = false;
    } else { nameErr.textContent = ''; }
    if (!email.validity.valid){
      emailErr.textContent = 'Введіть коректний e-mail';
      ok = false;
    } else { emailErr.textContent = ''; }
    if (!ok){ e.preventDefault(); }
  });
}
