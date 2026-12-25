const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const message = [
      'Assalomu alaykum, PROWIN.UZ!',
      '',
      'Ism: ' + data.get('name'),
      'Telefon: ' + data.get('phone'),
      'Xizmat: ' + data.get('service'),
      'Izoh: ' + (data.get('message') || 'Kiritilmagan')
    ].join('\n');
    const telegramUrl = 'https://t.me/PRO_WIN_UZ?text=' + encodeURIComponent(message);
    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
  });
}