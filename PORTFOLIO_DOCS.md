# Portfolio Project — Full Documentation

> A beginner-friendly React portfolio built with Vite and plain CSS.
> Every file, every line, every concept explained.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Folder Structure](#2-folder-structure)
3. [How to Run the Project](#3-how-to-run-the-project)
4. [Color System (Design Tokens)](#4-color-system-design-tokens)
5. [File-by-File Documentation](#5-file-by-file-documentation)
   - [index.html](#indexhtml)
   - [src/main.jsx](#srcmainjsx)
   - [src/App.jsx](#srcappjsx)
   - [src/index.css](#srcindexcss)
   - [Nav component](#nav-component)
   - [Home component](#home-component)
   - [About component](#about-component)
   - [Skills component](#skills-component)
   - [Projects component](#projects-component)
   - [Contact component](#contact-component)
   - [Footer component](#footer-component)
6. [How to Customize](#6-how-to-customize)
7. [CSS Concepts Explained](#7-css-concepts-explained)
8. [React Concepts Explained](#8-react-concepts-explained)
9. [Common Mistakes & Fixes](#9-common-mistakes--fixes)

---

## 1. Project Overview

This is a personal portfolio website built using:

| Tool | What it does |
|------|-------------|
| **React** | JavaScript library for building the UI as reusable components |
| **Vite** | The build tool that runs the development server (`npm run dev`) |
| **Plain CSS** | Each component has its own `.css` file for styles |
| **Google Fonts** | Loads the Poppins font from the internet |

The page is made of **7 sections**, each a separate React component:

```
Nav → Home → About → Skills → Projects → Contact → Footer
```

---

## 2. Folder Structure

```
Portfolio/
│
├── index.html                    ← The single HTML page React mounts into
├── package.json                  ← Lists all npm packages and scripts
├── vite.config.js                ← Vite configuration (you don't need to touch this)
│
└── src/
    ├── main.jsx                  ← Entry point — connects React to index.html
    ├── App.jsx                   ← Root component — assembles all sections
    ├── index.css                 ← Global styles applied to the whole site
    │
    ├── assets/                   ← All images, icons, and files
    │   ├── haya1.png             ← Profile photo
    │   ├── CV.pdf                ← Downloadable CV
    │   ├── bg-texture.png        ← Hero background texture
    │   ├── portfolio1-6.jpg/png  ← Project screenshot images
    │   ├── react.svg             ← Skill icons
    │   ├── javascript.svg
    │   ├── css3.svg
    │   ├── nodejs.svg
    │   ├── expressjs.svg
    │   ├── mongodb.svg
    │   ├── tailwindcss.svg
    │   └── figma.svg
    │
    └── components/
        ├── nav/
        │   ├── Nav.jsx           ← Navigation bar component
        │   └── nav.css           ← Navigation bar styles
        ├── home/
        │   ├── Home.jsx          ← Hero section component
        │   └── home.css          ← Hero section styles
        ├── about/
        │   ├── About.jsx         ← About me component
        │   └── about.css         ← About me styles
        ├── skills/
        │   ├── Skills.jsx        ← Skills grid component
        │   └── skills.css        ← Skills grid styles
        ├── projects/
        │   ├── Projects.jsx      ← Projects grid component
        │   └── projects.css      ← Projects grid styles
        ├── contact/
        │   ├── Contact.jsx       ← Contact section component
        │   └── contact.css       ← Contact section styles
        └── footer/
            ├── Footer.jsx        ← Footer component
            └── footer.css        ← Footer styles
```

---

## 3. How to Run the Project

Open your terminal inside the Portfolio folder and run:

```bash
# Install all packages (only needed once)
npm install

# Start the development server
npm run dev
```

Then open your browser and go to: `http://localhost:5173`

To stop the server: press `Ctrl + C` in the terminal.

To build for production (before deploying):
```bash
npm run build
```

---

## 4. Color System (Design Tokens)

All colors are defined once in `src/index.css` as **CSS variables**.
This means you only need to change them in ONE place and the whole site updates.

```css
:root {
  --color-bg: #1e1e1e;                         /* Main dark grey background */
  --color-bg-variant: #2a2a2a;                 /* Slightly lighter grey for cards */
  --color-primary: #4ecdc4;                    /* Teal accent color */
  --color-primary-light: rgba(78,205,196,0.15); /* Very faint teal for hover backgrounds */
  --color-white: #ffffff;                      /* Pure white for headings */
  --color-light: rgba(255,255,255,0.60);       /* Dimmed white for body/description text */
  --transition: all 0.4s ease;                /* Smooth animation for hover effects */
  --border-radius: 12px;                      /* Rounded corners on cards */
  --container-width: 75%;                     /* Max width of page content */
}
```

**To change the accent color** from teal to something else:
Just change `--color-primary` and `--color-primary-light`. Every button, border, and highlight updates automatically.

Example — switch to a warm amber:
```css
--color-primary: #f4a261;
--color-primary-light: rgba(244, 162, 97, 0.15);
```

---

## 5. File-by-File Documentation

---

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>portfolio</title>
  </head>
  <body>
    <div id="root"></div>                        <!-- React renders here -->
    <script type="module" src="/src/main.jsx" /> <!-- Entry point -->
  </body>
</html>
```

**What it does:**
- This is the only real HTML file. React takes over the `<div id="root">` and fills it with your components.
- You can change `<title>portfolio</title>` to your name — it shows in the browser tab.

---

### `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'      // loads global styles
import App from './App.jsx'

// Finds <div id="root"> in index.html and renders the App inside it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**What it does:**
- `createRoot` connects React to your HTML page.
- `StrictMode` is a helper that warns you about potential mistakes during development. It has no effect on the final site.
- You should never need to edit this file.

---

### `src/App.jsx`

```jsx
import Home from './components/home/Home'
import Nav from './components/nav/Nav'
import About from './components/about/About'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'

function App() {
  return (
    <>
      <Home />
      <Nav />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App
```

**What it does:**
- Imports every section component and places them one after another on the page.
- The order here is the order they appear on the page.
- `<>...</>` is a React Fragment — it groups elements without adding an extra `<div>` to the HTML.

**Note:** `<Nav />` is placed after `<Home />` in the file but appears on top of the page because it uses `position: fixed` in CSS — it's visually fixed at the top regardless of its position in the JSX.

---

### `src/index.css`

The global stylesheet. Applies to every component.

**Key sections:**

#### CSS Reset
```css
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  list-style: none;
  text-decoration: none;
}
```
Removes all default browser styles so the site looks the same in Chrome, Firefox, Edge, etc.

#### Smooth Scrolling
```css
html {
  scroll-behavior: smooth;
}
```
Makes clicking a nav link (e.g. `#about`) scroll smoothly instead of jumping instantly.

#### Container
```css
.container {
  width: 75%;
  max-width: 1100px;
  margin: 0 auto;
}
```
A centered wrapper used inside every section. `margin: 0 auto` centers it horizontally. `max-width` prevents it from being too wide on very large screens.

#### Button Styles
```css
.btn { ... }           /* shared base styles */
.btn-primary { ... }   /* filled teal button */
.btn-outline { ... }   /* transparent with teal border */
```
These classes are used by multiple components (Home, About, Contact). Defined once here so they're consistent everywhere.

---

### Nav Component

**File:** `src/components/nav/Nav.jsx`
**File:** `src/components/nav/nav.css`

#### What it does:
- Stays fixed at the top of the screen while the user scrolls.
- Highlights the nav link for whichever section is currently on screen.

#### Key React concepts used:

**useState** — stores which section is currently active:
```jsx
const [activeSection, setActiveSection] = useState('home')
// activeSection = current value
// setActiveSection = function to update it
```

**useEffect** — listens to scroll events after the page loads:
```jsx
useEffect(() => {
  const handleScroll = () => { /* checks which section is visible */ }
  window.addEventListener('scroll', handleScroll) // start listening
  return () => window.removeEventListener('scroll', handleScroll) // stop when done
}, []) // [] = only run once when the component first appears
```

**Conditional className** — adds the `active` class when a section matches:
```jsx
className={activeSection === 'home' ? 'active' : ''}
// If activeSection is 'home', class = 'active', otherwise class = ''
```

#### Key CSS concepts used:

```css
nav {
  position: fixed;          /* stays at top while scrolling */
  z-index: 100;             /* sits above all other content */
  backdrop-filter: blur(12px); /* frosted glass effect */
}
```

---

### Home Component

**File:** `src/components/home/Home.jsx`
**File:** `src/components/home/home.css`

#### What it does:
- Full-screen hero section — the first thing visitors see.
- Shows profile photo, name, title, bio, and two buttons.
- Has a background texture image with a dark overlay for readability.

#### Key parts:

**Importing assets:**
```jsx
import CV from '../../assets/CV.pdf'
import profilePhoto from '../../assets/haya1.png'
// Vite processes these imports so the browser finds them correctly.
// Always import images/files this way instead of writing the path directly in JSX.
```

**Download CV button:**
```jsx
<a href={CV} download className="btn btn-primary">Download CV</a>
// The `download` attribute tells the browser to download the file, not open it.
```

#### Key CSS concepts used:

```css
.home-section {
  min-height: 100vh;  /* vh = viewport height. 100vh = full screen height */
  background-image: url('../../assets/bg-texture.png');
  background-size: cover;     /* scales image to fill the whole area */
  background-position: center; /* centers the image */
}

.home-bg-overlay {
  position: absolute;
  inset: 0;                          /* shorthand for top/right/bottom/left: 0 */
  background: rgba(30, 30, 30, 0.80); /* dark layer over the texture */
}

.home-content {
  position: relative;
  z-index: 1; /* sits on top of the overlay */
}
```

---

### About Component

**File:** `src/components/about/About.jsx`
**File:** `src/components/about/about.css`

#### What it does:
- Two-column layout: photo on the left, text on the right.
- Shows 3 stat cards (experience, projects, technologies).
- Has a bio paragraph and a Download CV button.

#### Key CSS concepts used:

**CSS Grid — two columns:**
```css
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr; /* left column slightly narrower */
  gap: 4rem;
}
```

**Stats row — three equal columns:**
```css
.about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* repeat(3, 1fr) = 3 equal columns */
  gap: 1rem;
}
```

**Hover lift effect:**
```css
.stat-card:hover {
  transform: translateY(-4px); /* moves the card up by 4px on hover */
}
```

---

### Skills Component

**File:** `src/components/skills/Skills.jsx`
**File:** `src/components/skills/skills.css`

#### What it does:
- Displays a responsive grid of skill cards.
- Each card shows a technology icon, name, and experience level.
- Cards glow and lift on hover.

#### Key React concepts used:

**Data array + .map():**
```jsx
// Store all skill data in an array
const skillsData = [
  { name: 'React', icon: reactIcon, level: 'Intermediate' },
  // ...more skills
]

// Loop over the array and create a card for each item
{skillsData.map((skill) => (
  <div key={skill.name} className="skill-card">
    <img src={skill.icon} alt={skill.name} />
    <h4>{skill.name}</h4>
    <span>{skill.level}</span>
  </div>
))}
```
This is the React way to build repeating UI — instead of copy-pasting the same JSX, you store data in an array and loop over it.

**Why `key`?**
React requires a unique `key` prop on each item in a list so it can track which item is which when the list changes.

#### To add a new skill:
Just add a new object to `skillsData`:
```jsx
{ name: 'TypeScript', icon: typescriptIcon, level: 'Beginner' }
```
And import the icon at the top of the file.

#### Key CSS concepts used:

**Auto-responsive grid:**
```css
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
}
/* auto-fill = fit as many columns as possible
   minmax(140px, 1fr) = each column is at least 140px, max is equal share */
```
This grid automatically adjusts columns based on screen width — no media queries needed.

---

### Projects Component

**File:** `src/components/projects/Projects.jsx`
**File:** `src/components/projects/projects.css`

#### What it does:
- Responsive grid of 6 project cards.
- Each card has a screenshot image, title, and description.
- On hover: an overlay appears with GitHub and Live Demo buttons.
- The image zooms slightly on hover.

#### Key CSS concepts used:

**Hover overlay (appears on mouse-over):**
```css
.project-overlay {
  position: absolute;
  inset: 0;
  opacity: 0;           /* hidden by default */
  transition: all 0.4s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;           /* visible when the card is hovered */
}
```

**Image zoom on hover:**
```css
.project-image {
  transition: all 0.4s ease;
}

.project-card:hover .project-image {
  transform: scale(1.05); /* zooms in by 5% */
}
```

#### To update a project:
Edit the `projectsData` array in `Projects.jsx`:
```jsx
{
  id: 1,
  image: p1,
  title: 'Your Project Name',
  description: 'What this project does.',
  github: 'https://github.com/yourusername/repo',
  live: 'https://your-deployed-site.com',
}
```

---

### Contact Component

**File:** `src/components/contact/Contact.jsx`
**File:** `src/components/contact/contact.css`

#### What it does:
- Centered card with a short message and 3 contact option boxes (Email, LinkedIn, GitHub).
- A large "Say Hello" button at the bottom.

#### To update your contact links:
In `Contact.jsx`, find and replace these values:

```jsx
/* Email */
<a href="mailto:your@email.com">     ← replace with your email

/* LinkedIn */
<a href="https://linkedin.com/in/yourname">   ← replace with your LinkedIn URL

/* GitHub */
<a href="https://github.com/yourusername">    ← replace with your GitHub URL
```

---

### Footer Component

**File:** `src/components/footer/Footer.jsx`
**File:** `src/components/footer/footer.css`

#### What it does:
- Simple footer with logo, quick nav links, and copyright.
- Copyright year updates automatically every year.

#### Auto-updating year:
```jsx
const currentYear = new Date().getFullYear()
// Returns the current year as a number, e.g. 2025
// So you never need to manually update the copyright
```

---

## 6. How to Customize

### Change your name
Search for `Haya` across all files and replace with your name. Files to update:
- `Nav.jsx` — logo text
- `Home.jsx` — `<h1>` heading
- `About.jsx` — `alt` text on the image
- `Footer.jsx` — logo text and copyright

### Change the accent color
In `src/index.css`, update `--color-primary`:
```css
:root {
  --color-primary: #your-color-here;
  --color-primary-light: rgba(r, g, b, 0.15); /* same color, very transparent */
}
```

### Add a new section
1. Create a new folder: `src/components/mysection/`
2. Create `MySection.jsx` and `mysection.css` inside it
3. Import and add it in `App.jsx`

### Change the profile photo
Replace `haya1.png` in `src/assets/` with your photo (keep the same filename), or update the import in `Home.jsx` and `About.jsx`.

### Add/remove skills
Edit the `skillsData` array in `Skills.jsx`. Each item needs:
```jsx
{ name: 'Skill Name', icon: importedIcon, level: 'Beginner' }
```

### Add/remove projects
Edit the `projectsData` array in `Projects.jsx`. Each item needs:
```jsx
{ id: 7, image: p7, title: 'Name', description: 'Details', github: '...', live: '...' }
```

---

## 7. CSS Concepts Explained

### CSS Variables
```css
:root { --color-primary: #4ecdc4; }  /* define */
color: var(--color-primary);          /* use */
```
Store a value once, use it everywhere. Change it once, updates everywhere.

### Flexbox
Used for one-dimensional layouts (row or column):
```css
display: flex;
align-items: center;    /* vertical alignment */
justify-content: center; /* horizontal alignment */
gap: 1rem;              /* space between items */
flex-direction: column;  /* stacks items vertically */
```

### CSS Grid
Used for two-dimensional layouts (rows AND columns):
```css
display: grid;
grid-template-columns: 1fr 2fr;          /* two columns, second is twice as wide */
grid-template-columns: repeat(3, 1fr);   /* three equal columns */
gap: 2rem;                               /* space between cells */
```

### Position
```css
position: fixed;    /* stays in place while scrolling (used for nav) */
position: relative; /* positioned relative to itself — needed for absolute children */
position: absolute; /* positioned relative to its nearest relative parent */
```

### Transitions
```css
transition: all 0.4s ease;
/* "all" = animate all properties that change */
/* "0.4s" = over 0.4 seconds */
/* "ease" = starts fast, slows at the end */
```

### Transform
```css
transform: translateY(-6px);  /* move up by 6px (used for hover lift) */
transform: scale(1.05);       /* zoom in by 5% (used for image zoom) */
```

### Viewport Units
```css
100vh  /* 100% of the browser window height */
100vw  /* 100% of the browser window width */
```

### z-index
Controls which element appears on top when they overlap:
```css
z-index: 100; /* higher number = on top */
```

### RGBA Colors
```css
rgba(0, 0, 0, 0.5)
/* Red=0, Green=0, Blue=0, Alpha=0.5 (50% transparent black) */
```

---

## 8. React Concepts Explained

### Components
A component is a JavaScript function that returns JSX (HTML-like code):
```jsx
function MyComponent() {
  return <h1>Hello World</h1>
}
```
Think of it as a reusable piece of the UI.

### JSX
Looks like HTML but is actually JavaScript. Rules:
- Use `className` instead of `class`
- Every element must be closed: `<img />` not `<img>`
- JavaScript expressions go inside `{}`: `<p>{2 + 2}</p>` renders `4`

### Props
Data passed into a component from outside:
```jsx
<MyComponent name="Haya" />  // passing data in
function MyComponent({ name }) { return <h1>{name}</h1> } // using it
```

### useState
Stores a value that can change, and re-renders the component when it does:
```jsx
const [count, setCount] = useState(0)  // initial value = 0
setCount(1)  // updates count to 1, component re-renders
```

### useEffect
Runs code after the component renders. The `[]` controls when it runs:
```jsx
useEffect(() => { /* code */ }, [])         // runs once on mount
useEffect(() => { /* code */ }, [value])    // runs when `value` changes
useEffect(() => { /* code */ })             // runs on every render
```

### Imports and Exports
Every file that uses a component or asset must import it:
```jsx
import MyComponent from './MyComponent'   // import a component
import logo from '../assets/logo.png'     // import an image
import './styles.css'                     // import a CSS file (no variable needed)
```

Every component file must export its function:
```jsx
export default MyComponent
```

### .map() for lists
The React way to render a list of items:
```jsx
const fruits = ['Apple', 'Banana', 'Cherry']
{fruits.map((fruit) => (
  <li key={fruit}>{fruit}</li>
))}
// renders: <li>Apple</li> <li>Banana</li> <li>Cherry</li>
```

---

## 9. Common Mistakes & Fixes

| Mistake | Why it happens | Fix |
|---------|---------------|-----|
| White screen, nothing shows | Component returns `null` or has a JS error | Open browser console (F12) and read the error |
| Image not showing | Wrong file path in import | Check the path — `../../assets/` goes up 2 folders |
| CSS not applying | Wrong class name | Make sure `className` in JSX matches exactly what's in the `.css` file |
| Link not scrolling | Section missing `id` | Add `id="sectionname"` to the `<section>` element |
| Nav not highlighting | Section `id` doesn't match the check in Nav.jsx | Make sure the `id` on each section matches the string in `sections` array |
| Buttons not downloading CV | Wrong path to CV file | Make sure `CV.pdf` is inside `src/assets/` and imported correctly |
| `key` warning in console | Missing `key` prop on list items | Add `key={uniqueValue}` to the outermost element inside `.map()` |

---

*Built with React + Vite. Styled with plain CSS. No frameworks, no magic — just clean code.*
