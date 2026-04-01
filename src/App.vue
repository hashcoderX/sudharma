<script setup>
import { nextTick, onMounted } from 'vue'
import WebglLoaderXyz from './components/WebglLoaderXyz.vue'
import NavBar from './components/NavBar.vue'
import ProductDetail from './components/ProductDetail.vue'
import GigDetail from './components/GigDetail.vue'
import MyGigSection from './components/MyGigSection.vue'
import MySocialWork from './components/MySocialWork.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import MySkillSection from './components/MySkillSection.vue'
import MyQualificationSection from './components/MyQualificationSection.vue'
import ProductSection from './components/ProductSection.vue'
import ChatWidget from './components/ChatWidget.vue'
import Footer from './components/Footer.vue'
import { currentRoute, onRoute } from './router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionMap = {
  '/': 'home',
  '/home': 'home',
  '/skills': 'skills',
  '/projects': 'projects',
  '/products': 'products',
  '/gigs': 'gigs',
  '/social-work': 'social-work',
  '/contact': 'contact'
}

const scrollToRouteSection = async (path) => {
  const cleanPath = (path || '/').split('?')[0]
  if (cleanPath.startsWith('/product/') || cleanPath.startsWith('/gig/')) return

  const targetId = sectionMap[cleanPath] || 'home'
  await nextTick()
  const target = document.getElementById(targetId)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(() => {
  onRoute((r) => scrollToRouteSection(r.path))
  scrollToRouteSection(currentRoute())

  // Initialize smooth scroll animations
  gsap.fromTo('.section', 
    { opacity: 0, y: 50 },
    { 
      opacity: 1, 
      y: 0, 
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.section',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    }
  )
  
  // Fallback: Force hide loading after 3 seconds
  setTimeout(() => {
    const loading = document.getElementById('loading')
    if (loading && loading.style.display !== 'none') {
      console.log('Fallback: Force hiding loading screen')
      gsap.to(loading, { 
        opacity: 0, 
        duration: 0.5, 
        onComplete: () => {
          loading.style.display = 'none'
        }
      })
    }
  }, 3000)
})
</script>

<template>
  <div id="app">
  <WebglLoaderXyz />
  <NavBar />
    
    <div class="content">
  <section id="home" class="route-section"><HeroSection class="section" /></section>
  <section id="skills" class="route-section"><MySkillSection class="section" /></section>
  <section id="qualifications" class="route-section"><MyQualificationSection class="section" /></section>
  <section id="projects" class="route-section"><ProjectsSection class="section" /></section>
  <section id="products" class="route-section"><ProductSection class="section" /></section>
  <section id="gigs" class="route-section"><MyGigSection class="section" /></section>
  <section id="social-work" class="route-section"><MySocialWork class="section" /></section>
    </div>
    
    <!-- Loading indicator (removed rectangle, just text) -->
    <div class="loading" id="loading">
      <div class="loading-text">Loading...</div>
    </div>
      <ProductDetail />
      <GigDetail />
      <ChatWidget />
      <section id="contact" class="route-section"><Footer /></section>
  </div>
</template>

<style scoped>
#app {
  position: relative;
  min-height: 100vh;
  background: #0a0a0a;
  color: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow-x: hidden;
}

.content {
  position: relative;
  z-index: 10;
  padding: 0 40px;
  max-width: 100%;
  margin: 0 auto;
}

.product-gig-row { display:flex; gap: 28px; align-items: flex-start; max-width: 1200px; margin: 0 auto }
.product-col, .gig-col { flex: 1 }
.product-col { max-width: 60% }
.gig-col { max-width: 40% }

.section {
  /* use consistent section vertical spacing instead of forcing full viewport heights */
  min-height: auto;
  padding: 80px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
}

.loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: opacity 0.5s ease;
  pointer-events: none;
}

.loading-text {
  font-size: 18px;
  color: #ffffff;
  opacity: 0.8;
  background: rgba(0, 0, 0, 0.3);
  padding: 10px 20px;
  border-radius: 25px;
  backdrop-filter: blur(10px);
}

@media (max-width: 768px) {
  .content {
    padding: 0 20px;
  }
  
  .section {
    padding: 48px 0;
  }

  .product-gig-row { flex-direction: column }
}
</style>
