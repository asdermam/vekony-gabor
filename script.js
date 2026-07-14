const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = `Ajánlatkérés – ${data.get('service')} – ${data.get('city')}`;
  const body = [
    `Kedves Gábor!`,
    ``,
    `Ajánlatot szeretnék kérni.`,
    ``,
    `Név: ${data.get('name')}`,
    `Település: ${data.get('city')}`,
    `Telefonszám: ${data.get('phone') || 'nincs megadva'}`,
    `Munka típusa: ${data.get('service')}`,
    ``,
    `Részletek:`,
    `${data.get('details')}`
  ].join('\n');
  window.location.href = `mailto:vekonygabor32@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
