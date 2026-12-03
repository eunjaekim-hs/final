const root = document.documentElement;
const themeBtn = document.querySelector('#theme');

function setTheme(dark) {
  root.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? '라이트 모드' : '다크 모드';
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved === 'dark');

themeBtn.addEventListener('click', () => {
  const dark = !root.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

const filters = document.querySelectorAll('[data-filter]');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('.card').forEach((card) => {
      card.hidden = btn.dataset.filter !== 'all' && card.dataset.cat !== btn.dataset.filter;
    });
  });
});
