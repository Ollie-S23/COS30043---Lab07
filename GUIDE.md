# Vue 3 + Vite + Vue Router + Bootstrap Guide

---

## Project Structure

```
project/
├── index.html              ← Entry point — has <div id="app"> that Vue mounts onto
├── public/                 ← Static files served as-is (images, JSON)
│   ├── image.jpg           ← Reference as src="/image.jpg"
│   └── data.json           ← Reference as fetch("/data.json")
├── src/
│   ├── main.js             ← Creates Vue app, registers router and plugins, mounts to #app
│   ├── App.vue             ← Root shell — nav bar + <RouterView /> live here
│   ├── router/
│   │   └── index.js        ← Maps URL paths to components
│   ├── components/
│   │   ├── Home.vue        ← Page component for "/"
│   │   ├── Travel.vue      ← Page component for "/travel"
│   │   └── About.vue       ← Page component for "/about"
│   └── assets/
│       ├── main.css        ← Global CSS (body, html, #app layout)
│       └── base.css        ← CSS variables / design tokens (imported by main.css)
├── package.json
└── vite.config.js
```

---

## How the Files Link Together

```
index.html
  └─ mounts #app
        └─ src/main.js          creates app, registers router
              └─ src/App.vue    always visible shell
                    ├─ <nav>    RouterLinks render the navigation bar
                    └─ <RouterView />  ← page component swaps in here
                          ↑
                    src/router/index.js
                          ├─ "/"        → components/Home.vue
                          ├─ "/travel"  → components/Travel.vue
                          └─ "/about"   → components/About.vue
```

---

## Setting Up Vue Router

### Install
```bash
npm install vue-router
```

### src/router/index.js
```js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',        name: 'home',   component: HomeView },
    { path: '/travel',  name: 'travel', component: () => import('../components/Travel.vue') },
    { path: '/about',   name: 'about',  component: () => import('../components/About.vue') },
  ],
})

export default router
```

- The first route imports eagerly (loaded upfront).
- The others use `() => import(...)` — lazy loaded, only fetched when that route is visited.

### src/main.js
```js
import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)       // registers the router
app.mount('#app')     // attaches to index.html's <div id="app">
```

### src/App.vue — Nav bar and RouterView
```vue
<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/travel">Travel</RouterLink>
    <RouterLink to="/about">About</RouterLink>
  </nav>
  <RouterView />   <!-- page component renders here -->
</template>
```

- `<RouterLink>` renders as an `<a>` tag but navigates without a full page reload.
- `router-link-exact-active` class is automatically added to the active link — use it in CSS to style the current page.

---

## Installing and Using Bootstrap

### Install via npm (not CDN)
```bash
npm install bootstrap
```

Bootstrap is now physically in `node_modules/bootstrap/` and bundled by Vite at build time. No internet required to run the app.

### Import in src/main.js
```js
import 'bootstrap/dist/css/bootstrap.min.css'   // Bootstrap styles
import 'bootstrap/dist/js/bootstrap.bundle.min.js' // Bootstrap JS (modals, carousels etc.)
```

Import these once here and Bootstrap is available across every component in the project.

### Bootstrap vs Custom CSS
| Where | What goes there |
|---|---|
| Bootstrap classes on HTML elements | Layout, spacing, typography, components |
| `src/assets/main.css` | Global rules — body, html, #app layout |
| `src/assets/base.css` | CSS custom properties (colour tokens, fonts) |
| `<style scoped>` in a component | Styles specific to that component only |

**Note:** `base.css` sets `color: var(--color-text)` on `body` which overrides Bootstrap's default colours. Use `!important` in scoped CSS when Bootstrap's colour utilities don't win:
```css
.carousel-caption h5,
.carousel-caption p {
    color: white !important;
}
```

---

## CSS — Where to Put What

### Global layout → src/assets/main.css
```css
html, body {
  height: 100%;
  margin: 0;
  display: flex;
  flex-direction: column;
}

#app {
  flex: 1;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding: 1rem;
}
```

### Component-specific → <style scoped> inside the .vue file
```vue
<style scoped>
.carousel {
  width: 60%;
}
</style>
```

`scoped` means these rules only apply to elements in this component — they won't leak out and affect other pages.

---

## Static Files — Images and JSON

Place files in the `public/` folder. They are served at the root path `/`.

```
public/
  image.jpg       → src="/image.jpg"
  data.json       → fetch("/data.json")
```

Always use a leading `/` in the path. Without it the path is relative to the current URL and can break on nested routes.

---

## Vue SFC Structure

Every page component follows this structure:

```vue
<template>
  <!-- HTML goes here — only one root element -->
</template>

<script>
export default {
  name: 'ComponentName',
  data() {
    return {
      // reactive variables
    }
  },
  computed: {
    // derived values that auto-update when data changes
  },
  methods: {
    // functions
  },
  mounted() {
    // runs once when the component is added to the page (good for fetch calls)
  }
}
</script>

<style scoped>
/* CSS only for this component */
</style>
```

---

## Key Vue Directives

| Directive | Purpose | Example |
|---|---|---|
| `v-model` | Two-way bind input to data | `<input v-model="name">` |
| `v-if` | Conditionally render element | `<p v-if="name">Hello {{ name }}</p>` |
| `v-for` | Loop over an array | `<tr v-for="item in items" :key="item.id">` |
| `{{ }}` | Display data in template | `<p>{{ firstName }}</p>` |

**Important:** `v-model` only works on `data()` properties — not `props`. Props are read-only (passed in from a parent). If a user types into a field, that value belongs in `data()`.

---

## Loading JSON with fetch

```js
data() {
  return { items: [] }
},
methods: {
  loadData() {
    fetch("/data.json")
      .then(response => {
        if (response.ok) return response.json();
        throw new Error("Could not load file");
      })
      .then(data => {
        this.items = data;
      })
      .catch(error => console.error(error));
  }
},
mounted() {
  this.loadData();  // called automatically when component loads
}
```

---

## Filtering with Computed Properties

Computed properties re-run automatically whenever the data they depend on changes — perfect for live search:

```js
computed: {
  filteredItems() {
    return this.items.filter(item => {
      return item.name.toLowerCase().startsWith(this.search.name.toLowerCase());
    });
  }
}
```

- Use `.startsWith()` to match from the beginning of the string.
- Use `.includes()` to match anywhere in the string.

---

## Bootstrap Responsive Utilities

### Flex direction by breakpoint
```html
<!-- stacked on small, side-by-side on large (≥992px) -->
<div class="d-flex flex-column flex-lg-row gap-3">
```

### Breakpoints
| Class suffix | Screen size |
|---|---|
| (none) | All sizes |
| `-sm` | ≥576px |
| `-md` | ≥768px |
| `-lg` | ≥992px |
| `-xl` | ≥1200px |

### Responsive columns
```html
<img class="col-12 col-md-6 col-lg-3">
<!-- full width on small, half on medium, quarter on large -->
```

### Bootstrap radio buttons (styled)
```html
<div class="form-check">
  <input class="form-check-input" type="radio" id="opt1" v-model="selected" value="Option1">
  <label class="form-check-label" for="opt1">Option 1</label>
</div>
```

### Bootstrap form inputs
```html
<div class="mb-3">
  <label class="form-label">Field Name</label>
  <input type="text" class="form-control" v-model="fieldValue">
</div>
```

---

## Running the Project

```bash
npm run dev      # start dev server with hot reload
npm run build    # build for production (output goes to dist/)
npm run preview  # preview the production build locally
```
