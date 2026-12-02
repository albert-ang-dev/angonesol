<template>
  <header class="hero d-flex align-items-center text-center text-white">
    <div class="hero-overlay" aria-hidden="true"></div>

    <div class="container position-relative py-5">
      <div class="row justify-content-center">
        <div class="col-lg-10 col-xl-9">
          <h1 class="hero-title fw-bold mb-4">
            Websites &amp; Web Apps for Growing Businesses &amp; Ambitious Founders.
          </h1>
          <p class="hero-subtitle lead mb-5 mx-auto">
            ANGONESOL helps small-to-medium businesses win customers with fast, modern
            websites, eliminates manual bottlenecks with custom web apps, and collaborates
            with founders to turn bold product ideas into reality.
          </p>
          <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a href="#contact" class="btn btn-brand btn-lg px-4">Discuss a Project</a>
            <a href="#solutions" class="btn btn-outline-light btn-lg px-4">Explore Solutions</a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero {
  --overlay: rgba(33, 37, 41, 0.78); /* grey filter: raise/lower alpha to taste */

  position: relative;
  min-height: 100vh;
  background: url('/angonesol-logo.png') center / cover no-repeat;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: var(--overlay);
}

.hero-title {
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  line-height: 1.15;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}

.hero-subtitle {
  max-width: 46rem;
  color: rgba(255, 255, 255, 0.88);
  font-size: clamp(1.05rem, 1.6vw, 1.3rem);
}

</style>
