import Collapse from './Collapse';

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.collapse-btn');
  const collapse = new Collapse(btn);

  btn.addEventListener('click', () => {
    collapse.toggle();
  });
});
