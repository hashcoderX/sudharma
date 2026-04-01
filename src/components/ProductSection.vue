<template>
  <section class="products section" aria-labelledby="product-heading">
    <div class="products-inner">
      <h2 id="product-heading" class="product-title">Products</h2>

        <div class="carousel" @mouseenter="pause" @mouseleave="resume">
            <div class="carousel-viewport" ref="viewport">
              <div class="carousel-track">
                <div class="carousel-item" v-for="p in products" :key="p.id">
                  <div class="product-card">
                    <div class="product-media">
                      <img :src="p.src" :alt="p.title" />
                    </div>
                    <div class="product-body">
                      <h4 class="product-name">{{ p.title }}</h4>
                      <p class="product-desc">{{ p.description }}</p>
                      <button class="product-buy" @click="onBuy(p.id)">Buy</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="carousel-dots">
              <button v-for="(p, idx) in products" :key="p.id" :class="['dot', { active: idx === current }]" @click="goTo(idx)"></button>
            </div>
          </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { products as productsData } from '../data/products'
import { navigate } from '../router'

const products = productsData

const visible = 3
const current = ref(0)
const viewport = ref(null)
let timer = null

const maxIndex = () => Math.max(0, products.length - visible)

const startAutoplay = () => {
  stopAutoplay()
  timer = setInterval(() => {
    const next = current.value >= maxIndex() ? 0 : current.value + 1
    goTo(next)
  }, 3000)
}

const stopAutoplay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const pause = () => stopAutoplay()
const resume = () => startAutoplay()

function scrollToIndex(i) {
  const vp = viewport.value
  if (!vp) return
  const itemWidth = vp.clientWidth / visible
  vp.scrollTo({ left: Math.round(i * itemWidth), behavior: 'smooth' })
}

const goTo = (i) => {
  current.value = i
  scrollToIndex(i)
}

const onBuy = (id) => {
  navigate(`/product/${id}`)
}

onMounted(() => {
  // ensure starting at 0
  if (viewport.value) viewport.value.scrollLeft = 0
  startAutoplay()
  window.addEventListener('resize', () => scrollToIndex(current.value))
})
onUnmounted(() => { stopAutoplay(); window.removeEventListener('resize', () => scrollToIndex(current.value)) })
</script>

<style scoped>
.products { padding: 20px 0; background: transparent }
.products.section { min-height: auto }
.products-inner { max-width: 1100px; margin: 0 auto; padding: 0 20px }
.product-title { color: #fff; margin: 0 0 12px 0; padding-top: 4px }

.carousel { position: relative; overflow: hidden; border-radius: 12px }
.carousel-viewport { overflow-x: auto; scroll-behavior: smooth }
.carousel-track { display: flex; gap: 18px; padding: 8px }
.carousel-item { flex: 0 0 calc((100% - 36px) / 3); display: flex; align-items: stretch; justify-content: center }
.product-card { background: #111111; border-radius: 10px; padding: 14px; display:flex; flex-direction:column; align-items:center; gap: 10px }
.product-media { width: 300px; height: 300px; display:flex; align-items:center; justify-content:center; background: #06122a; border-radius:8px; overflow:hidden }
.product-media img { width: 100%; height: 100%; object-fit: contain }
.product-body { text-align: center; color: #fff }
.product-name { margin: 6px 0 4px 0; font-size: 1rem }
.product-desc { margin: 0 0 8px 0; font-size: 0.9rem; color: #cfcfcf }
.product-buy { background: #22c1c3; color: #042027; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer }

.carousel-dots { display:flex; gap:8px; justify-content:center; padding: 10px 0 }
.dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.25); border: none; cursor: pointer }
.dot.active { background: #fff }

@media (max-width: 1024px) {
  .carousel-item { flex: 0 0 calc((100% - 36px) / 2) }
  .product-media { width: 220px; height: 220px }
}

@media (max-width: 768px) {
  .products { padding: 26px 0 }
  .carousel-item { flex: 0 0 100% }
  .product-media { width: 260px; height: 260px }
}
</style>
