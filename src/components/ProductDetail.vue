<template>
  <div v-if="product" class="product-detail" @click.self="close">
    <div class="detail-card">
      <button class="close" @click="close">×</button>
      <div class="media">
        <template v-if="product.video">
          <div class="video-wrap">
            <iframe :src="'https://www.youtube.com/embed/' + product.video + '?rel=0&showinfo=0'" frameborder="0" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
          </div>
        </template>
        <template v-else>
          <img :src="product.src" :alt="product.title" />
        </template>
      </div>
      <h3>{{ product.title }}</h3>
      <div class="description">
        <template v-if="product.descriptionHtml">
          <!-- Rendering raw HTML from product data. IMPORTANT: ensure data is sanitized if content is user-provided (e.g., use DOMPurify) -->
          <div class="html-desc" v-html="product.descriptionHtml"></div>
        </template>
        <template v-else>
          <p>{{ product.description }}</p>
        </template>
      </div>
      <div class="price" v-if="product.price">Price: <strong>{{ product.price }}</strong></div>
      <button class="buy-now">Proceed to buy</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { onRoute } from '../router'
import { products } from '../data/products'

const product = ref(null)

function updateRoute(r) {
  const id = r.params && r.params.id
  if (id) {
    product.value = products.find(p => p.id === id) || null
    nextTick(() => {})
  } else {
    product.value = null
  }
}

onMounted(() => {
  onRoute(updateRoute)
  // router will emit initial route
})

onUnmounted(() => {
  // no-op (router handles listeners globally in this minimal setup)
})

const close = () => {
  product.value = null
  try {
    const url = location.pathname + location.search
    history.replaceState(null, document.title, url)
  } catch (e) {
    // noop: can't reliably remove hash
  }
}
</script>

<style scoped>
.product-detail { position: fixed; inset: 0; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.6); z-index: 1400 }
.detail-card { background:#fff; color:#000; padding:20px; border-radius:12px; width: min(720px, 92%); position: relative }
.detail-card .close { position:absolute; top:8px; right:8px; background:transparent; border:none; font-size:22px; cursor:pointer }
.detail-card .media img { width:100%; height:auto; border-radius:8px; margin-bottom:12px }
.detail-card h3 { margin:0 0 8px 0 }
.detail-card p { margin:0 0 12px 0 }
.buy-now { background:#22c1c3; color:#042027; border:none; padding:10px 14px; border-radius:8px; cursor:pointer }
.video-wrap { position: relative; padding-top: 56.25%; /* 16:9 ratio */ }
.video-wrap iframe { position: absolute; top:0; left:0; width:100%; height:100%; border:0; border-radius:8px }
 .description { margin: 12px 0 }
 .html-desc { color: #222; line-height: 1.45 }
 .html-desc h4 { margin-top: 0 }
</style>
