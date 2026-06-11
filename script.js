const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

const storedTheme = localStorage.getItem('preferred-theme');
if (storedTheme) {
  htmlElement.dataset.theme = storedTheme;
  updateThemeButton(storedTheme);
}

themeToggle.addEventListener('click', () => {
  const current = htmlElement.dataset.theme === 'light' ? 'dark' : 'light';
  htmlElement.dataset.theme = current;
  localStorage.setItem('preferred-theme', current);
  updateThemeButton(current);
});

function updateThemeButton(theme) {
  themeToggle.textContent = theme === 'light' ? 'Modo oscuro' : 'Modo claro';
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
