<template>
  <section class="qualifications section" aria-labelledby="qual-heading">
    <div class="qual-container">
      <div class="qual-left">
        <div class="certificate-card">
          <img :src="certificate" alt="Degree Certificate" />
        </div>
      </div>

      <div class="qual-right">
        <h3 id="qual-heading" style="color: white;">Qualifications & Completed Courses</h3>
        <p class="qual-intro" style="color: white;">Formal degrees and professional courses I have completed.</p>

        <ul class="qual-list">
          <li v-for="(q, idx) in qualifications" :key="idx" class="qual-item">
            <strong>{{ q.title }}</strong>
            <div class="qual-meta">{{ q.institution }} • {{ q.year || '—' }}</div>
          </li>
        </ul>

        
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import cert from '../assets/images/my degree cetificate.jpg'

const certificate = cert

const qualifications = ref([
  { title: 'B.Sc Software Engineering', institution: 'University Of Chamber Of Charted Java professionals', year: '2016' },
  { title: 'Diploma in English for Professionals', institution: 'British Center', year: '2016' },
  { title: 'Diploma in Multimedia & Graphic Designing', institution: 'IPCS', year: '2015' },
  { title: 'G.C.E. (A/L) Biology', institution: 'St. Aloysius College', year: '2012' },
])

const newTitle = ref('')
const newInstitution = ref('')
const newYear = ref('')

const addQualification = () => {
  if (!newTitle.value.trim()) return
  qualifications.value.unshift({ title: newTitle.value.trim(), institution: newInstitution.value.trim() || '—', year: newYear.value.trim() })
  newTitle.value = ''
  newInstitution.value = ''
  newYear.value = ''
}
</script>

<style scoped>
.qualifications { background: #ffffff; color: #000000; padding: 0; position: relative; left: 50%; right: 50%; margin-left: -50vw; margin-right: -50vw; width: 100vw; }
.qual-container { display:flex; gap: 28px; align-items: flex-start; max-width: 1200px; margin: 0 auto; padding: 0 20px }
.qual-left { width: 60%; display:flex; justify-content:center }
.certificate-card { width: 100%; max-width: 1008px; background: #ffffff; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.06); padding: 20px }
.certificate-card img { width: 100%; height: auto; display:block; border-radius:6px }
.qual-right { width: 40% }
.qual-right h3 { margin:0 0 6px 0; font-size: 1.5rem; color: #000 }
.qual-intro { color:#000; margin:0 0 10px 0 }
.qual-list { list-style:none; padding:0; margin:0 0 12px 0 }
.qual-item { padding: 8px 10px; border-radius:8px; background:#ffffff; margin-bottom:8px; box-shadow: 0 5px 14px rgba(2,6,23,0.035); color: #000 }
.qual-meta { color:#222; font-size:0.9rem; margin-top:6px }
.qual-add { display:flex; gap:8px; flex-wrap:wrap }
.qual-add input { padding:8px 10px; border-radius:8px; border:1px solid #ddd; min-width: 180px; color: #000 }
.qual-add button { background:#000; color:#fff; border:none; padding:8px 12px; border-radius:8px; cursor:pointer }
.qual-heading { color: #000; font-size: 1.5rem; margin-bottom: 12px; }

@media (max-width: 900px) {
  .qual-container { flex-direction:column }
  .qual-left, .qual-right { width: 100% }
  /* Keep the certificate reasonably sized on tablet/phone */
  .certificate-card { max-width: 420px }
}
</style>
