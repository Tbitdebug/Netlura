// Sistema de Dark/Light Mode
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Define tema padrão com base na preferência do sistema
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        // Verifica preferência do sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const defaultTheme = prefersDark ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', defaultTheme);
        localStorage.setItem('theme', defaultTheme);
    }
    
    updateButtonText();
}

// Alterna entre temas
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateButtonText();
}

// Atualiza o texto/ícone do botão
function updateButtonText() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    themeToggle.textContent = currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark';
}

// Event listener do botão
themeToggle.addEventListener('click', toggleTheme);

// Inicializa o tema quando a página carrega
document.addEventListener('DOMContentLoaded', initTheme);
