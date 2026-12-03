<script setup lang="ts">
type Role = 'website' | 'business' | 'founder' | ''

const roles = [
  { value: 'website', label: 'A Website', hint: 'Win customers online' },
  { value: 'business', label: 'A Web App', hint: 'Streamline operations' },
  { value: 'founder', label: 'An MVP', hint: 'Build a new product' }
] as const

const form = reactive({
  name: '',
  email: '',
  role: '' as Role,
  message: '',
  website: '' // honeypot: real visitors never see or fill this
})

const errors = reactive<Record<string, string>>({})
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
  for (const key of Object.keys(errors)) delete errors[key]
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!emailPattern.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!form.role) errors.role = 'Please choose the option that fits you best.'
  if (form.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).'
  return Object.keys(errors).length === 0
}

// Formspree form ID, e.g. "xyzabcde" from https://formspree.io/f/xyzabcde
const formspreeId = useRuntimeConfig().public.formspreeId

async function submit() {
  if (!validate()) return

  // Bots fill the hidden field: pretend success without sending anything.
  if (form.website) {
    status.value = 'sent'
    return
  }

  status.value = 'sending'
  try {
    if (!formspreeId) throw new Error('Formspree form ID is not configured')

    const lookingFor = roles.find((r) => r.value === form.role)?.label ?? form.role
    await $fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: {
        name: form.name.trim(),
        email: form.email.trim(), // Formspree uses this as the Reply-To address
        lookingFor,
        message: form.message.trim(),
        _subject: `New inquiry (${lookingFor}) from ${form.name.trim()}`
      }
    })
    status.value = 'sent'
    Object.assign(form, { name: '', email: '', role: '', message: '', website: '' })
  } catch (error) {
    console.error('[contact form]', error)
    status.value = 'error'
  }
}
</script>

<template>
  <section id="contact" class="contact py-5">
    <div class="container py-lg-5">
      <div class="row g-5 align-items-start">
        <div class="col-lg-5">
          <p class="eyebrow text-uppercase fw-bold mb-2">Start a Conversation</p>
          <h2 class="fw-bold display-6 mb-4">Let's talk about what you're building.</h2>
          <p class="text-secondary fs-5 mb-4">
            Whether you need a new website, a fix for a workflow that's holding your team
            back, or a product idea brought to life, tell us a little about it and we'll follow up to set up
            a conversation.
          </p>
          <ul class="list-unstyled mb-0 contact-points">
            <li>No-pressure discovery call</li>
            <li>Clear scope before any build begins</li>
            <li>You own everything we create</li>
          </ul>
        </div>

        <div class="col-lg-7">
          <div class="form-card card border-0 p-4 p-md-5">
            <div v-if="status === 'sent'" class="text-center py-5" role="status">
              <div class="success-icon mx-auto mb-4" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </div>
              <h3 class="h4 fw-bold mb-2">Thanks, we've got it!</h3>
              <p class="text-secondary mb-4">We'll review your message and be in touch soon.</p>
              <button type="button" class="btn btn-outline-secondary" @click="status = 'idle'">
                Send another message
              </button>
            </div>

            <form v-else novalidate @submit.prevent="submit">
              <div class="row g-4">
                <div class="col-md-6">
                  <label for="inq-name" class="form-label fw-semibold">Name</label>
                  <input
                    id="inq-name"
                    v-model="form.name"
                    type="text"
                    class="form-control form-control-lg"
                    :class="{ 'is-invalid': errors.name }"
                    autocomplete="name"
                    placeholder="Jane Smith"
                  />
                  <div class="invalid-feedback">{{ errors.name }}</div>
                </div>

                <div class="col-md-6">
                  <label for="inq-email" class="form-label fw-semibold">Email</label>
                  <input
                    id="inq-email"
                    v-model="form.email"
                    type="email"
                    class="form-control form-control-lg"
                    :class="{ 'is-invalid': errors.email }"
                    autocomplete="email"
                    placeholder="jane@company.com"
                  />
                  <div class="invalid-feedback">{{ errors.email }}</div>
                </div>

                <fieldset class="col-12">
                  <legend class="form-label fw-semibold fs-6 mb-2">I'm looking for…</legend>
                  <div class="row g-3">
                    <div v-for="role in roles" :key="role.value" class="col-md-4">
                      <input
                        :id="`inq-role-${role.value}`"
                        v-model="form.role"
                        class="btn-check"
                        type="radio"
                        name="role"
                        :value="role.value"
                      />
                      <label
                        class="role-option w-100 text-start"
                        :class="{ 'has-error': errors.role }"
                        :for="`inq-role-${role.value}`"
                      >
                        <span class="d-block fw-semibold">{{ role.label }}</span>
                        <span class="d-block small text-secondary">{{ role.hint }}</span>
                      </label>
                    </div>
                  </div>
                  <div v-if="errors.role" class="small text-danger mt-2">{{ errors.role }}</div>
                </fieldset>

                <div class="col-12">
                  <label for="inq-message" class="form-label fw-semibold">
                    What problem are you trying to solve or build?
                  </label>
                  <textarea
                    id="inq-message"
                    v-model="form.message"
                    class="form-control form-control-lg"
                    :class="{ 'is-invalid': errors.message }"
                    rows="5"
                    placeholder="e.g. We schedule 40+ jobs a week from a shared spreadsheet and keep double-booking technicians…"
                  ></textarea>
                  <div class="invalid-feedback">{{ errors.message }}</div>
                </div>

                <!-- Honeypot (hidden from people, catches basic spam bots) -->
                <div class="hp" aria-hidden="true">
                  <label for="inq-website">Website</label>
                  <input id="inq-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
                </div>

                <div class="col-12">
                  <div v-if="status === 'error'" class="alert alert-danger py-2" role="alert">
                    Something went wrong sending your message. Please try again in a moment.
                  </div>
                  <button type="submit" class="btn btn-brand btn-lg w-100" :disabled="status === 'sending'">
                    <span v-if="status === 'sending'" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                    {{ status === 'sending' ? 'Sending…' : 'Send Inquiry' }}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background-color: #f6f8f9;
}

.eyebrow {
  color: var(--brand);
  letter-spacing: 0.12em;
  font-size: 0.85rem;
}

.contact-points li {
  position: relative;
  padding-left: 1.75rem;
  margin-bottom: 0.75rem;
  color: var(--ink);
  font-weight: 500;
}
.contact-points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.35rem;
  width: 1rem;
  height: 0.55rem;
  border-left: 2px solid var(--brand);
  border-bottom: 2px solid var(--brand);
  transform: rotate(-45deg);
}

.form-card {
  border-radius: 1rem;
  box-shadow: 0 8px 32px rgba(16, 24, 40, 0.08);
}

.form-control:focus {
  border-color: var(--brand);
  box-shadow: 0 0 0 0.25rem rgba(5, 138, 156, 0.15);
}

.role-option {
  cursor: pointer;
  padding: 0.9rem 1.1rem;
  border: 2px solid #dee2e6;
  border-radius: 0.6rem;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.role-option:hover {
  border-color: #adb5bd;
}
.role-option.has-error {
  border-color: var(--bs-danger);
}
.btn-check:checked + .role-option {
  border-color: var(--brand);
  background-color: var(--brand-soft);
}
.btn-check:focus-visible + .role-option {
  box-shadow: 0 0 0 0.25rem rgba(5, 138, 156, 0.25);
}

.success-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--brand-soft);
  color: var(--brand);
}

.hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
</style>
