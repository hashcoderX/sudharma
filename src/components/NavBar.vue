<template>
  <nav class="nav-root">
    <div class="nav-inner">
      <div class="brand">Sudharma Hewavitharana</div>

      <div class="nav-right">
        <ul class="nav-links">
          <li v-for="(l,i) in links" :key="i"><a :href="l.href" @click.prevent="go(l.href)">{{ l.label }}</a></li>
        </ul>

        <ul class="nav-socials" aria-label="Social links">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener noreferrer" :aria-label="s.label" :title="s.label">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path :d="s.icon" />
              </svg>
            </a>
          </li>
        </ul>

        <button class="hamburger" @click="toggleMenu" :aria-expanded="menuOpen" aria-label="Open menu">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>

    <!-- radial overlay menu -->
    <div class="radial-overlay" :class="{ open: menuOpen }" @click.self="toggleMenu">
      <div class="radial-inner">
        <ul class="radial-links">
          <li v-for="(l, i) in links" :key="i"><a :href="l.href" @click.prevent="go(l.href)">{{ l.label }}</a></li>
        </ul>
        <ul class="radial-socials" aria-label="Social links">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener noreferrer" :aria-label="s.label" :title="s.label">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path :d="s.icon" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { navigate } from '../router'
const menuOpen = ref(false)
const links = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Products', href: '/products' },
  { label: 'Skills', href: '/skills' },
  { label: 'Contact', href: '/contact' }
]

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/hashcoderX',
    icon: 'M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58l-.02-2.05c-3.34.73-4.04-1.61-4.04-1.61-.54-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.8 1.31 3.48 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.35-5.47-6a4.7 4.7 0 0 1 1.24-3.26c-.12-.3-.54-1.55.12-3.22 0 0 1-.32 3.3 1.24a11.3 11.3 0 0 1 6 0c2.3-1.56 3.3-1.24 3.3-1.24.66 1.67.24 2.92.12 3.22a4.7 4.7 0 0 1 1.24 3.26c0 4.66-2.81 5.68-5.49 5.98.43.38.82 1.12.82 2.27l-.02 3.37c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sudharma-hewavitharana-319864227/',
    icon: 'M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.48 1s2.5 1.12 2.5 2.5ZM.5 8h4V23h-4V8Zm7 0h3.84v2.05h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.81 2.67 4.81 6.14V23h-4v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23h-4V8Z'
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/sudharma.sac',
    icon: 'M13.5 8H16V4.5h-2.5C10.46 4.5 9 6.34 9 9v2H6v3.5h3V23h3.5v-8.5H15L15.5 11h-3V9c0-.66.34-1 1-1Z'
  }
]

const toggleMenu = () => { menuOpen.value = !menuOpen.value }
const go = (href) => { navigate(href); menuOpen.value = false }
</script>

<style scoped>
.nav-root { position: fixed; inset: 18px 24px auto 24px; z-index: 1200; pointer-events: auto }
.nav-inner { display:flex; align-items:center; justify-content:space-between; backdrop-filter: blur(10px) saturate(120%); background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02)); border-radius: 14px; padding: 8px 14px; box-shadow: 0 8px 24px rgba(2,6,23,0.4) }
.brand { color: #fff; font-weight: 600; letter-spacing: 0.6px }
.nav-right { display:flex; align-items:center; gap: 14px }
.nav-links { display:flex; gap: 18px; list-style:none; margin:0; padding:0 }
.nav-links a { color: rgba(255,255,255,0.9); text-decoration:none; padding:6px 8px; border-radius:8px; font-weight:500 }
.nav-links a:hover { background: rgba(255,255,255,0.04) }
.nav-socials { display:flex; gap: 8px; list-style:none; margin:0; padding:0 }
.nav-socials a { width: 34px; height: 34px; display:flex; align-items:center; justify-content:center; color:#ffffff; text-decoration:none; border-radius:10px; background: rgba(255,255,255,0.06); transition: background 180ms ease, transform 180ms ease }
.nav-socials a:hover { background: rgba(255,255,255,0.14); transform: translateY(-1px) }
.hamburger { display:none; background: transparent; border: none; color: #fff; padding: 8px; border-radius:8px; cursor:pointer }

/* radial overlay */
.radial-overlay { position: fixed; inset: 0; pointer-events: none; display:flex; align-items:center; justify-content:center }
.radial-overlay::before { content: ''; position:absolute; inset:0; backdrop-filter: blur(6px) saturate(120%); background: radial-gradient(circle at var(--cx, 50%) var(--cy, 50%), rgba(34,193,195,0.12), rgba(4,32,39,0.6)); opacity:0; transition: opacity 0.45s ease }
.radial-inner { position: relative; width: 0; height: 0; transition: width 0.5s cubic-bezier(.22,.9,.35,1), height 0.5s cubic-bezier(.22,.9,.35,1); pointer-events: none }
.radial-links { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:18px; align-items:center; transform: scale(0.7); opacity:0; transition: transform 0.45s cubic-bezier(.22,.9,.35,1), opacity 0.35s }
.radial-links a { color:#fff; font-size:1.25rem; text-decoration:none; background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03)); padding:10px 18px; border-radius:10px }
.radial-socials { list-style:none; padding:0; margin:16px 0 0 0; display:flex; gap:12px; justify-content:center; transform: scale(0.7); opacity:0; transition: transform 0.45s cubic-bezier(.22,.9,.35,1), opacity 0.35s }
.radial-socials a { width: 42px; height: 42px; display:flex; align-items:center; justify-content:center; color:#fff; background: linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.05)); border-radius:12px; text-decoration:none }

.radial-overlay.open { pointer-events: auto }
.radial-overlay.open::before { opacity:1 }
.radial-overlay.open .radial-inner { width: 60vmin; height: 60vmin; pointer-events:auto }
.radial-overlay.open .radial-links { transform: scale(1); opacity:1 }
.radial-overlay.open .radial-socials { transform: scale(1); opacity:1 }

/* small screens */
@media (max-width: 900px) {
  .nav-links { display:none }
  .nav-socials { display:none }
  .hamburger { display:block }
  .nav-root { inset: 12px 16px auto 16px }
}
</style>
