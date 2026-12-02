<script setup lang="ts">
import { hasShowcase } from '~/data/showcase'

const links = [
  { label: 'Home', href: '/#top' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Showcase', href: '/#showcase' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' }
].filter((link) => link.href !== '/#showcase' || hasShowcase)

const menuOpen = ref(false)
const scrolled = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const closeMenu = () => (menuOpen.value = false)

// Transparent only over the home-page hero; solid when scrolled,
// when the mobile menu is open, or on any other page (privacy, terms...)
const route = useRoute()
const solid = computed(() => scrolled.value || menuOpen.value || route.path !== '/')
</script>

<template>
  <nav
    class="navbar navbar-expand-lg fixed-top site-nav"
    :class="solid ? 'is-solid navbar-light' : 'navbar-dark'"
    aria-label="Main navigation"
  >
    <div class="container">
      <a class="navbar-brand p-0" href="/#top" aria-label="ANGONESOL home" @click="closeMenu">
        <span class="brand-logo" role="img" aria-label="ANGONESOL"></span>
      </a>

      <button
        class="navbar-toggler border-0 shadow-none"
        type="button"
        aria-controls="mainNav"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="mainNav" class="collapse navbar-collapse" :class="{ show: menuOpen }">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1 gap-xl-2 py-3 py-lg-0">
          <li v-for="link in links" :key="link.href" class="nav-item">
            <a class="nav-link fw-semibold px-lg-2 px-xl-3" :href="link.href" @click="closeMenu">
              {{ link.label }}
            </a>
          </li>
          <li class="nav-item ms-lg-2 mt-2 mt-lg-0">
            <a href="/#contact" class="btn btn-brand text-nowrap px-4" @click="closeMenu">Discuss a Project</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.site-nav {
  padding-top: 1rem;
  padding-bottom: 1rem;
  background-color: transparent;
  transition: background-color 0.3s ease, padding 0.3s ease, box-shadow 0.3s ease;
}

.site-nav.is-solid {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  background-color: #fff;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
}

/* The logo file is a square with lots of padding, so show only the
   centre band where the mark + wordmark sit. */
.brand-logo {
  display: block;
  width: 170px;
  height: 44px;
  background: url('/angonesol-transparent-logo.png') center / 186px no-repeat;
  /* White version while over the dark hero */
  filter: brightness(0) invert(1);
  transition: filter 0.3s ease;
}
.is-solid .brand-logo {
  filter: none;
}

.navbar-dark .nav-link {
  color: rgba(255, 255, 255, 0.85);
}
.navbar-dark .nav-link:hover,
.navbar-dark .nav-link:focus-visible {
  color: #fff;
}
.navbar-light .nav-link {
  color: #3b4048;
}
.navbar-light .nav-link:hover,
.navbar-light .nav-link:focus-visible {
  color: var(--brand);
}

</style>
