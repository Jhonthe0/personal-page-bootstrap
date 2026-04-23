const toggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const root = document.documentElement;

const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const updateThemeButton = (theme) => {
    const isDark = theme === 'dark';
    themeIcon.className = isDark ? 'bi bi-sun-fill me-2' : 'bi bi-moon-stars-fill me-2';
    themeLabel.textContent = isDark ? 'Tema claro' : 'Tema escuro';
};

const applyTheme = (theme) => {
    root.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeButton(theme);
};

applyTheme(getPreferredTheme());

toggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-bs-theme');
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});
