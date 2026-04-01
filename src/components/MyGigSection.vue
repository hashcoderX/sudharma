<template>
  <section class="gigs section" aria-labelledby="gigs-heading">
    <div class="gigs-inner">
  <h2 id="gigs-heading" class="gigs-title">Gigs</h2>
  <p class="gigs-desc">These gigs are service offerings I provide — small, focused engagements like landing pages, performance tuning, and bug fixes. Each listing shows scope and expected deliverables.</p>

      <div class="carousel" @mouseenter="pause" @mouseleave="resume">
        <div class="carousel-viewport" ref="viewport">
          <div class="carousel-track">
            <div class="carousel-item" v-for="g in gigsList" :key="g.id">
              <div class="gig-card">
                <div class="gig-media"><img :src="g.src" :alt="g.title" /></div>
                <div class="gig-body">
                  <h4 class="gig-name">{{ g.title }}</h4>
                  <p class="gig-desc">{{ g.description }}</p>
                  <button class="gig-buy" @click="onBuy(g.id)">Order</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="carousel-dots">
          <button v-for="(p, idx) in gigsList" :key="p.id" :class="['dot', { active: idx === current }]" @click="goTo(idx)"></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gigs } from '../data/gigs'
import { navigate } from '../router'

const gigsList = gigs
const visible = 2
const current = ref(0)
const viewport = ref(null)
let timer = null

const startAutoplay = () => {
  stopAutoplay()
  timer = setInterval(() => {
    const next = (current.value + 1) % gigsList.length
    goTo(next)
  }, 3500)
}

const stopAutoplay = () => { if (timer) { clearInterval(timer); timer = null } }
const pause = () => stopAutoplay()
const resume = () => startAutoplay()

function scrollToIndex(i) {
  const vp = viewport.value
  if (!vp) return
  const items = vp.querySelectorAll('.carousel-item')
  const el = items[i]
  if (!el) return
  // scroll the viewport so the selected item is aligned to the left
  vp.scrollTo({ left: Math.round(el.offsetLeft), behavior: 'smooth' })
}

const goTo = (i) => { current.value = i; scrollToIndex(i) }
const onBuy = (id) => navigate(`/gig/${id}`)

onMounted(() => { if (viewport.value) viewport.value.scrollLeft = 0; startAutoplay(); window.addEventListener('resize', () => scrollToIndex(current.value)) })
onUnmounted(() => { stopAutoplay(); window.removeEventListener('resize', () => scrollToIndex(current.value)) })
</script>

<style scoped>
.gigs { padding: 18px 0; background: transparent }
.gigs.section { min-height: auto }
.gigs-inner { max-width: 1100px; margin: 0 auto; padding: 0 20px }
.gigs-title { color: #fff; margin: 0 0 12px 0; padding-top: 4px }
.gigs-desc { color: #d6d6d6; margin: 8px 0 16px 0; max-width: 680px }

.carousel { position: relative; overflow: hidden; border-radius: 12px }
.carousel-viewport { overflow-x: auto; scroll-behavior: smooth }
.carousel-track { display: flex; gap: 18px; padding: 8px }
.carousel-item { flex: 0 0 calc((100% - 18px) / 2); display: flex; align-items: stretch; justify-content: center }
.gig-card { background: #131313; border-radius: 10px; padding: 12px; display:flex; flex-direction:column; align-items:center; gap: 10px }
.gig-media { width: 600px; height: auto; display:flex; align-items:center; justify-content:center; background: #06122a; border-radius:8px; overflow:hidden }
.gig-media img { width: 100%; height: auto; object-fit: contain }
.gig-body { text-align: center; color: #fff }
.gig-name { margin: 6px 0 4px 0; font-size: 1rem }
.gig-desc { margin: 0 0 8px 0; font-size: 0.9rem; color: #cfcfcf }
.gig-buy { background: #ffd166; color: #042027; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer }

/* subtle continuous float/tilt animation for gig media */
.gig-media img { transform-origin: 50% 50%; animation: gigFloat 6s ease-in-out infinite }

@keyframes gigFloat {
  0% { transform: translateY(0px) rotateZ(0deg) }
  25% { transform: translateY(-6px) rotateZ(-0.6deg) }
  50% { transform: translateY(0px) rotateZ(0deg) }
  75% { transform: translateY(6px) rotateZ(0.6deg) }
  100% { transform: translateY(0px) rotateZ(0deg) }
}

@media (prefers-reduced-motion: reduce) {
  .gig-media img { animation: none }
}

@media (max-width: 1024px) { .carousel-item { flex: 0 0 calc((100% - 18px) / 2) } .gig-media { width: 220px; height: 180px } }
@media (max-width: 768px) { .carousel-item { flex: 0 0 100% } .gig-media { width: 260px; height: 220px } }
</style>
