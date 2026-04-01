<template>
  <section class="contact">
    <div class="contact-content">
      <h2 ref="sectionTitle" class="section-title">Where to find me</h2>
      
      <div ref="contactList" class="contact-list">
        <a 
          v-for="contact in contacts" 
          :key="contact.id"
          :href="contact.url"
          class="contact-item"
          target="_blank"
          rel="noopener noreferrer"
          @mouseenter="onContactHover"
          @mouseleave="onContactLeave"
        >
          <span class="contact-label">{{ contact.label }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const sectionTitle = ref(null)
const contactList = ref(null)

const contacts = ref([
  {
    id: 1,
    label: "Github",
    url: "https://github.com/yourusername"
  },
  {
    id: 2,
    label: "LinkedIn",
    url: "https://linkedin.com/in/yourusername"
  },
  {
    id: 3,
    label: "Twitter",
    url: "https://twitter.com/yourusername"
  },
  {
    id: 4,
    label: "CodePen",
    url: "https://codepen.io/yourusername"
  },
  {
    id: 5,
    label: "Mail",
    url: "mailto:your.email@example.com?subject=Hi&body=Hello!"
  }
])

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  // Animate section title
  gsap.fromTo(sectionTitle.value,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: sectionTitle.value,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    }
  )
  
  // Animate contact items
  gsap.fromTo(".contact-item",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      scrollTrigger: {
        trigger: contactList.value,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    }
  )
})

const onContactHover = (event) => {
  gsap.to(event.currentTarget, {
    x: 20,
    duration: 0.3,
    ease: "power2.out"
  })
}

const onContactLeave = (event) => {
  gsap.to(event.currentTarget, {
    x: 0,
    duration: 0.3,
    ease: "power2.out"
  })
}
</script>

<style scoped>
.contact {
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 100px 0;
}

.contact-content {
  width: 100%;
  max-width: 600px;
}

.section-title {
  font-size: 3rem;
  font-weight: 300;
  margin: 0 0 4rem 0;
  color: #ffffff;
  line-height: 1.1;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.contact-item {
  display: inline-block;
  color: #ffffff;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 300;
  border-bottom: 1px solid transparent;
  padding-bottom: 0.5rem;
  transition: all 0.3s ease;
  width: fit-content;
}

.contact-item:hover {
  color: #ffffff;
  border-bottom-color: #ffffff;
}

.contact-label {
  position: relative;
}

.contact-label::before {
  content: "•";
  margin-right: 1rem;
  color: #888;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .contact-item {
    font-size: 1.3rem;
  }
}
</style>