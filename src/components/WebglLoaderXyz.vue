<template>
  <div ref="container" class="loader-container"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const container = ref(null)
let scene, camera, renderer, mesh, animationId
let isPaused = false
const FADE_MS = 320

onMounted(() => {
  init()
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  window.removeEventListener('resize', onResize)
  if (renderer) renderer.dispose()
})

function init() {
  scene = new THREE.Scene()

  const w = window.innerWidth
  const h = window.innerHeight
  camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000)
  camera.position.set(0, 0, 60)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(w, h)
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  if (container.value) container.value.appendChild(renderer.domElement)

  // Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.6)
  scene.add(ambient)
  const point = new THREE.PointLight(0xffffff, 1.2)
  point.position.set(10, 10, 20)
  scene.add(point)

  // Loader mesh (stylized geometry)
  const geo = new THREE.TorusKnotGeometry(6, 1.8, 200, 32)
  const mat = new THREE.MeshStandardMaterial({
    color: 0x66ccff,
    roughness: 0.35,
    metalness: 0.6,
    emissive: 0x003355,
    emissiveIntensity: 0.8
  })
  mesh = new THREE.Mesh(geo, mat)
  mesh.rotation.x = Math.PI * 0.15
  scene.add(mesh)

  // Subtle background glow using a large sphere with gradient-like material
  const bgGeo = new THREE.SphereGeometry(80, 32, 16)
  const bgMat = new THREE.MeshBasicMaterial({ color: 0x05080b, side: THREE.BackSide })
  const bg = new THREE.Mesh(bgGeo, bgMat)
  scene.add(bg)

  animate()
}

function animate() {
  if (isPaused) return
  animationId = requestAnimationFrame(animate)
  const t = performance.now() * 0.001
  if (mesh) {
    mesh.rotation.y += 0.006
    mesh.rotation.x += 0.003
    mesh.material.emissiveIntensity = 0.6 + Math.sin(t * 1.2) * 0.4
    mesh.material.color.setHSL((Math.sin(t * 0.25) + 1) / 2, 0.7, 0.55)
  }
  if (renderer && camera && scene) renderer.render(scene, camera)
}

// Pause/resume helpers
function pauseLoader() {
  if (isPaused) return
  // add paused class to trigger fade-out
  const canvas = container.value && container.value.firstChild
  if (canvas) {
    canvas.classList.add('paused')
    // after fade completes, stop animation
    setTimeout(() => {
      if (animationId) cancelAnimationFrame(animationId)
      isPaused = true
    }, FADE_MS)
  } else {
    // fallback: immediately pause
    if (animationId) cancelAnimationFrame(animationId)
    isPaused = true
  }
}

function resumeLoader() {
  if (!isPaused) return
  const canvas = container.value && container.value.firstChild
  // ensure canvas visible before animating
  if (canvas) {
    // remove paused class to fade in
    canvas.classList.remove('paused')
  }
  isPaused = false
  // start animation loop immediately
  animate()
}

// Expose to window for external control (ProjectsSection will call these)
if (typeof window !== 'undefined') {
  window.pauseWebglLoaderXyz = pauseLoader
  window.resumeWebglLoaderXyz = resumeLoader
}

function onResize() {
  const w = window.innerWidth
  const h = window.innerHeight
  if (!camera || !renderer) return
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  renderer.setSize(w, h)
}
</script>

<style scoped>
.loader-container {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  display: block;
}
.loader-container canvas { width: 100% !important; height: 100% !important; display: block }
/* smooth fade and slight scale for entering/exiting */
.loader-container canvas {
  transition: opacity 320ms ease, transform 320ms ease;
  opacity: 1;
  transform: scale(1);
}
.loader-container canvas.paused {
  opacity: 0;
  transform: scale(0.995);
  pointer-events: none;
}
</style>
