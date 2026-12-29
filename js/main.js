/* Add verified contact URLs here when they are available. Leave empty to hide a link. */
const CONTACT_EMAIL = '';
const LINKEDIN_URL = '';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

function closeMenu({ returnFocus = false } = {}) {
  if (!menuButton || !navigation) return;
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  if (returnFocus) menuButton.focus();
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    navigation.classList.toggle('is-open', !isOpen);
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  window.matchMedia('(min-width: 761px)').addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });
}

const emailLink = document.querySelector('#email-link');
if (emailLink && CONTACT_EMAIL.trim()) {
  emailLink.href = `mailto:${CONTACT_EMAIL.trim()}`;
  emailLink.hidden = false;
}

const linkedInLink = document.querySelector('#linkedin-link');
if (linkedInLink && /^https:\/\/(www\.)?linkedin\.com\//i.test(LINKEDIN_URL.trim())) {
  linkedInLink.href = LINKEDIN_URL.trim();
  linkedInLink.hidden = false;
}

const cvLink = document.querySelector('#cv-link');
if (cvLink && window.location.protocol !== 'file:') {
  fetch(cvLink.getAttribute('href'), { method: 'HEAD' })
    .then((response) => {
      if (response.ok && /application\/pdf/i.test(response.headers.get('content-type') || '')) {
        cvLink.hidden = false;
      }
    })
    .catch(() => {});
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
