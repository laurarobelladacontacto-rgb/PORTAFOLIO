//SELECTOR INGLES ESPAÑOL

const langButtons = document.querySelectorAll('.lang-btn');

function setLanguage(lang) {
  document.documentElement.lang = lang;

  langButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  localStorage.setItem('lang', lang);
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Al cargar, recupera el idioma que la persona eligió la última vez
setLanguage(localStorage.getItem('lang') || 'es');