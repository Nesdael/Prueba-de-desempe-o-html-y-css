# The Shattered Riffs

Static and responsive website for the band The Shattered Riffs. Developed as a performance test for module 2 of html and css with focus on semantic HTML5 structure, modern layout with Flexbox and CSS Grid, and mobile-friendly design.

---

## 📁 Project structure

```
Prueba-html-css/
│
├── index.html              ← Home page
├── README.md               ← Project documentation
│
└── assets/
    ├── images/             ← Images of the band and concerts
    └── icons/              ← social media icons and main logo
    ├── JS/
    │   └── script.js           ← Hamburger menu (toggle active class)
    │
    ├── css/
    │   ├── styles.css          ← Main sheet — imports all CSS
    │   ├── root.css            ← Global variables: colors, fonts, radii
    │   ├── header.css          ← Fixed navigation bar with backdrop filter
    │   ├── hero.css            ← Full-screen welcome section
    │   ├── events.css          ← Table of upcoming dates by city
    │   ├── about.css           ← "About me" section and list of experiences
    │   ├── multimedia.css      ← Photo gallery with zoom hover effect and grid
    │   ├── footer.css          ← Footer with 4-column grid
```

---

## 🗂️ Page sections

| Sección | Selector | Descripción |
|---|---|---|
| Header | `.header` | Fixed navigation with `position: fixed` and blur effect |
| Hero | `#hero` | Full screen with gradient background + image and CTA button |
| Eventos | `#events` | Table with upcoming dates in Madrid, Barcelona and Valencia |
| Experiencias | `#about` | Image + text + two-column list |
| Galería | `#multimedia` | 6 photos of the band or concert in a grid with zoom when hovering over the cursor |
| Footer | `#contact` | links and social networks |

---

## 🎨Design System

### Color Palette

| CSS Variables | Value |
|---|---|
|`--negro` | `#0b0b0f` |
|`--blanco` | `#f5f5f5` |
|`--rojo-oscuro` | `#470000` |
|`--gris` | `#a0a4c0` |
|`--gris-oscuro` | `#191717` |
|`--rojo-oscuro`| `#7A2727` |

### Typography
| CSS Variables | Font |
|---|---|---|
|`--fuente1` | "Eater", serif |

> Fonts are loaded from **Google Fonts**. The link is included in the `<head>` section of `index.html`. An internet connection is required.

--

## 📱 Responsive Design

Defined in `style.css` with one breakpoint:

| Breakpoint | Device | Main Changes |
|---|---|---|
| `max-width: 768px` | Mobile | Active toggle menu (`#menu-toggle`), grids to 2–3 columns, footer to 2 columns, nav menu hidden by default |

---

## ⚙️ JavaScript — Hamburger Menu (`main.js`)

This script handles the opening and closing of the menu in the mobile version:

1. Detects the click on `#menu-toggle`
2. Toggles the `active` class on the button (animates the three lines to a checkmark using CSS)
3. Toggles the `active` class on `#nav-menu` (displays it with `display: block`)
4. Automatically closes any menu link when it is clicked

```js
const boton = document.getElementById('menu-toggle');
const menu = document.getElementById('nav-menu');

boton.addEventListener('click', () => {
    boton.classList.toggle('activo');
    menu.classList.toggle('activo');
});
```

---

## 🚀 How to Run the Project

### Option 1 — Open directly in the browser (easiest)

1. Download or clone the repository:
```bash
git clone https://github.com/your-username/festijapones.git
```
2. Open the project folder
3. Double-click on `index.html` or right-click → *Open with browser*

> No server or dependency installation required.

---

### Option 2 — Live Server in VS Code (recommended for development)

1. Install the **Live Server** extension in VS Code
2. Open the project folder in VS Code
3. Right-click on `index.html`
4. Select **"Open with Live Server"**

The page will automatically reload with each saved change.

---

### Option 3 — Local Server with Python

If you have Python installed, open the terminal in your project folder and type:

```bash
python -m http.server
```

Then open your browser to:
```
http://localhost:8000
```

---

## 👨‍💻 Author

**Nestor D Duran F** — HTML and CSS Performance Testing