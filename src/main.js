// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME } from './js/menu.js';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}

function addOrderRow(drink) {
  const item = document.createElement('li');

  item.classList.add('row-pending');
  item.textContent = `☕ ${drink} — у роботі...`;

  orderLog.append(item);

  return item;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(form);

  const drink = formData.get('drink');
  const state = formData.get('state');

  const delay = PREP_TIME[drink];

  const orderItem = addOrderRow(drink);

  makeOrder(delay, state === 'fulfilled')
    .then(() => {
      orderItem.classList.remove('row-pending');
      orderItem.classList.add('row-ok');
      orderItem.textContent = `✅ ${drink} — готово!`;
    })
    .catch(() => {
      orderItem.classList.remove('row-pending');
      orderItem.classList.add('row-err');
      orderItem.textContent = `❌ ${drink} — скасовано`;
    })
    .finally(() => {
      orderItem.textContent += ` • ${new Date().toLocaleTimeString('uk-UA')}`;
    });
});
