<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <h1>Travel Australia and Beyond</h1>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/travel">Travel</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>
  </header>

  <body>
    <RouterView />
  </body>
  <footer>
        <div class="container">
            <div class="col-12">
                <p class="grid-demo">&copy; 2026 Oliver Scott. All rights reserved.</p>
            </div>
        </div>
    </footer>
</template>

<style scoped>
nav {
  display: flex;
  gap: 0;
  padding: 0 1rem;
}

header, footer {
  background-color: darkolivegreen;
}

footer p {
  color: white;
}

nav a {
  color: #fff;
  text-decoration: none;
  font-size: 1rem;
  padding: 0.75rem 1.25rem;
  transition: background-color 0.2s;
}

nav a:hover {
  background-color: cyan;
}

nav a.router-link-exact-active {
  background-color: darkblue;
}
</style>
