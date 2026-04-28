const date = new Date()
document.getElementById("year").innerText = date.getFullYear()

const boton = document.getElementById('menu-toggle');
const menu = document.getElementById('nav-menu');
boton.addEventListener('click', () => {
    boton.classList.toggle('activo');
    menu.classList.toggle('activo');
});

document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        boton.classList.remove('activo');
        menu.classList.remove('activo');
    });
});