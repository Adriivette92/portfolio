const translations = JSON.parse(document.getElementById('case-translations').textContent);
const buttons = document.querySelectorAll('[data-lang]');

function setLanguage(lang) {
  const copy = translations[lang];
  document.documentElement.lang = lang;
  document.title = copy.title + ' | Adrivette';
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = copy[element.dataset.copy];
  });
  document.querySelectorAll('[data-copy-html]').forEach(element => {
    element.innerHTML = copy[element.dataset.copyHtml];
  });
  document.querySelectorAll('[data-copy-label]').forEach(element => {
    element.setAttribute('aria-label', copy[element.dataset.copyLabel]);
  });
  buttons.forEach(button => {
    const selected = button.dataset.lang === lang;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // Switching languages still works when storage is unavailable.
  }
}

let initialLanguage = 'es';
try {
  if (localStorage.getItem('lang') === 'en') initialLanguage = 'en';
} catch {
  // The initial Spanish content is available without storage.
}
buttons.forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
setLanguage(initialLanguage);
