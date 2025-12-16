import './style.css';
import VanillaTilt from 'vanilla-tilt';

// --- ELEMENTOS DO DOM ---
const body = document.body;
const card = document.querySelector('.login-card');
const tiltElement = document.querySelector(".js-tilt");
const togglePassword = document.querySelector('#togglePassword');
const passwordInput = document.querySelector('#password');
const themeToggleBtn = document.querySelector('#themeToggle');
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');

// 1. Configuração do Tilt 3D
VanillaTilt.init(tiltElement, {
    max: 8,               
    speed: 400,
    glare: true,
    "max-glare": 0.2,
    gyroscope: true,
});

// Variáveis para armazenar posição do mouse
let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;

// Listener ÚNICO e leve apenas para capturar coordenadas
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Loop de animação otimizado (roda a 60fps constantes sem travar a thread)
function updateDisplay() {
    // Isso faz as bolhas "seguirem" o mouse
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    body.style.setProperty('--x', `${mouseX}px`);
    body.style.setProperty('--y', `${mouseY}px`);

    //  Luz do Cartão (Spotlight)
    if (card) {
        const rect = card.getBoundingClientRect();
        const cardX = mouseX - rect.left;
        const cardY = mouseY - rect.top;
        card.style.setProperty('--mouse-x', `${cardX}px`);
        card.style.setProperty('--mouse-y', `${cardY}px`);
    }

    //  Parallax das Orbs 
    if (orb1 && orb2) {
        const moveX = (currentX / window.innerWidth) * 30;
        const moveY = (currentY / window.innerHeight) * 30;
        
        orb1.style.transform = `translate(${moveX}px, ${moveY}px)`;
        orb2.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
    }

    requestAnimationFrame(updateDisplay);
}
updateDisplay();


// 3. Lógica de Mostrar/Ocultar Senha
if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function () {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Alterna classe do ícone
        const icon = this.classList.contains('ph-eye') ? 'ph-eye-slash' : 'ph-eye';
        this.className = `ph ${icon} toggle-password`;
    });
}

// 4. Sistema de Tema (Dark/Light) com Persistência
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggleBtn.querySelector('i');
    if (theme === 'light') {
        icon.classList.replace('ph-moon-stars', 'ph-sun');
    } else {
        icon.classList.replace('ph-sun', 'ph-moon-stars');
    }
}