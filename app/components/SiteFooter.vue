<script setup lang="ts">
import { hasShowcase } from '~/data/showcase'

const links = [
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Showcase', href: '/#showcase' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' }
].filter((link) => link.href !== '/#showcase' || hasShowcase)
</script>

<template>
  <footer class="site-footer text-white">
    <div class="container py-5">
      <div class="row g-4 align-items-center">
        <div class="col-lg-5">
          <a href="/#top" class="d-inline-block mb-3" aria-label="ANGONESOL home">
            <span class="footer-logo" role="img" aria-label="ANGONESOL"></span>
          </a>
          <p class="footer-tagline mb-0">
            Websites and custom web applications for growing businesses and ambitious founders.
          </p>
        </div>
        <div class="col-lg-7">
          <nav aria-label="Footer navigation">
            <ul class="list-unstyled d-flex flex-wrap justify-content-lg-end gap-3 gap-md-4 mb-0">
              <li v-for="link in links" :key="link.href">
                <a :href="link.href" class="footer-link">{{ link.label }}</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container py-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <p class="small mb-0 footer-muted">&copy; 2026 ANGONESOL LLC. All rights reserved.</p>
        <ul class="list-unstyled d-flex gap-4 mb-0 small">
          <li><NuxtLink to="/privacy" class="footer-link">Privacy Policy</NuxtLink></li>
          <li><NuxtLink to="/terms" class="footer-link">Terms</NuxtLink></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: #2b2f35;
}

.footer-logo {
  display: block;
  width: 170px;
  height: 44px;
  background: url('/angonesol-transparent-logo.png') center / 186px no-repeat;
  filter: brightness(0) invert(1);
}

.footer-tagline {
  color: rgba(255, 255, 255, 0.65);
  max-width: 26rem;
}

.footer-link {
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}
.footer-link:hover,
.footer-link:focus-visible {
  color: #fff;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-muted {
  color: rgba(255, 255, 255, 0.55);
}
</style>
