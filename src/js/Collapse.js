export default class Collapse {
  constructor(elem) {
    this.init(elem);
  }

  init(elem) {
    const container = document.createElement('div');
    container.className = 'collapsed-container';

    const data = document.createElement('div');
    data.className = 'collapsed-data';
    data.textContent =
      'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid.' +
      ' Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.';

    container.appendChild(data);

    this.el = container;
    elem.parentNode.insertBefore(container, elem.nextSibling);
  }

  toggle() {
    if (this.el.classList.contains('show')) {
      this.el.style.height = '0';
      this.el.addEventListener(
        'transitionend',
        () => {
          this.el.classList.remove('show');
        },
        { once: true },
      );
    } else {
      this.el.classList.add('show');
      this.el.style.height = this.el.scrollHeight + 'px';
    }
  }
}
