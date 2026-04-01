<template>
  <div v-if="gig" class="gig-detail" @click.self="close">
    <div class="detail-card">
        <button class="close" @click="close">×</button>
        <div class="card-inner">
          <div class="media"><img :src="gig.src" :alt="gig.title" /></div>
          <h3>{{ gig.title }}</h3>
          <p class="full-desc">{{ gig.description }}</p>

          <div class="extra">
            <h4>What this gig includes</h4>
            <div v-if="gig && gig.includes && gig.includes.length">
              <ul>
                <li v-for="(inc, i) in gig.includes" :key="i">{{ inc }}</li>
              </ul>
            </div>
            <slot v-else name="includes">
              <ul>
                <li>Requirement analysis and scope</li>
                <li>Implementation / development</li>
                <li>1 round of minor revisions</li>
                <li>Deployment assistance</li>
              </ul>
            </slot>
          </div>

          <div class="actions">
            <a
                :href="'https://wa.me/94710857227?text=' + encodeURIComponent('Hello! I am interested in ' + (gig ? gig.title : 'your gig') )"
                target="_blank"
                rel="noopener noreferrer"
                class="order-now"
            >
                Start Online Chat
            </a>
          </div>
        </div>
      </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { onRoute } from '../router'
import { gigs } from '../data/gigs'

const gig = ref(null)
const prevActive = ref(null)
const closeBtn = ref(null)

function handleRoute(r) {
  const id = r.params && r.params.id
  if (id) {
    // Save currently focused element so we can restore focus when closing
    try { prevActive.value = document.activeElement } catch (e) { prevActive.value = null }
    gig.value = gigs.find(g => g.id === id) || null
    // focus the close button for keyboard users
    nextTick(() => { closeBtn.value && closeBtn.value.focus && closeBtn.value.focus() })
  } else {
    gig.value = null
  }
}

onMounted(() => {
  onRoute(handleRoute)
  // initial route handled by router's emit
})

onUnmounted(() => {
  // no-op for now
})

const close = () => {
  // Hide modal immediately
  gig.value = null
  // Remove the hash from the URL without causing a scroll
  try {
    const url = location.pathname + location.search
    history.replaceState(null, document.title, url)
  } catch (e) {
    // noop: can't reliably remove hash
  }
  // restore prior focus
  try { prevActive.value && prevActive.value.focus && prevActive.value.focus() } catch (e) {}
}
</script>

<style scoped>
.gig-detail { position: fixed; inset: 0; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.6); z-index: 1500 }
.detail-card { background:#fff; color:#000; padding:20px; border-radius:12px; width: min(820px, 94%); position: relative }
.detail-card .close { position:absolute; top:8px; right:8px; background:transparent; border:none; font-size:22px; cursor:pointer }
.detail-card .media img { width:100%; height:auto; border-radius:8px; margin-bottom:12px }
.detail-card h3 { margin:0 0 8px 0 }
.full-desc { margin:0 0 12px 0; color:#333 }
.extra h4 { margin: 12px 0 6px 0 }
.actions { display:flex; gap:8px; justify-content:flex-end }
.order-now { background:#22c1c3; color:#042027; border:none; padding:10px 14px; border-radius:8px; cursor:pointer }
  .gig-detail { position: fixed; inset: 0; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.6); z-index: 1500 }
  .detail-card { background:#fff; color:#000; padding:20px; border-radius:12px; width: min(820px, 94%); position: relative }
  .detail-card .close { position:absolute; top:8px; right:8px; background:transparent; border:none; font-size:22px; cursor:pointer; z-index:5 }
  /* Make the inner area scrollable while keeping the card centered and constrained to viewport */
  .detail-card { max-height: 80vh; display:flex; flex-direction:column }
  .card-inner { overflow-y: auto; padding-right:6px; /* space for scrollbar */ }
  .detail-card .media { display:flex; align-items:center; justify-content:center; margin-bottom:12px }
  /* Scale down the image so it doesn't dominate the modal */
  .detail-card .media img { width: auto; max-width: 100%; max-height: 36vh; object-fit: contain; border-radius:8px }
  .detail-card h3 { margin:0 0 8px 0 }
  .full-desc { margin:0 0 12px 0; color:#333 }
  .extra h4 { margin: 12px 0 6px 0 }
  .actions { display:flex; gap:8px; justify-content:flex-end }
  .order-now { background:#22c1c3; color:#042027; border:none; padding:10px 14px; border-radius:8px; cursor:pointer }

  /* Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .card-inner { scroll-behavior: auto }
  }
</style>