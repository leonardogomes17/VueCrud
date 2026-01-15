<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <header>
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div class="container">
          <RouterLink class="navbar-brand fw-bold" to="/">
             <i class="bi bi-heart-pulse-fill me-2"></i>Patient Manager
          </RouterLink>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <RouterLink class="nav-link" to="/">List</RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink class="nav-link" to="/create">Add New</RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>

    <main class="flex-grow-1 bg-light py-4">
      <RouterView />
    </main>

    <footer class="bg-dark text-white text-center py-3 mt-auto">
      <div class="container">
        <small>&copy; 2024 Patient Manager. All rights reserved.</small>
      </div>
    </footer>
  </div>
</template>


