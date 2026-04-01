<template>
  <section class="social-work section" aria-labelledby="social-heading">
    <div class="social-inner">
      <h2 id="social-heading" class="social-title">My Social Work</h2>
      <p class="social-desc">Projects I maintain to help communities. Lifelink is the priority; it receives a larger spotlight below. You can donate to support development.</p>

      <div class="social-grid">
        <article class="primary">
          <div class="primary-content">
            <h3 class="proj-title">Lifelink — Kidney Transplant Support System</h3>
            <p class="proj-lead">A comprehensive support platform for kidney transplant patients, donors, and caregivers. Lifelink connects patients with resources, schedules transplant logistics, and offers a community support network.</p>
            <div class="primary-media">
              <div class="video-wrap">
                <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
              </div>
              <div v-if="proposalUrl" class="proposal">
                <a :href="proposalUrl" target="_blank" rel="noopener" class="proposal-link">Download project proposal (PDF)</a>
              </div>
            </div>

            <ul class="proj-features">
              <li>Patient & donor registry and matching</li>
              <li>Appointment & medication reminders</li>
              <li>Community support & resource directory</li>
              <li>Secure data handling & privacy-focused</li>
            </ul>

            <div class="proj-actions">
              <a class="donate" :href="donateHref('Lifelink')">Donate to Lifelink</a>
              <a class="visit" href="https://www.lifelink.lk" target="_blank" rel="noopener">Visit site</a>
              <a class="learn" href="/contact" @click.prevent="goContact">Contact for collaboration</a>
            </div>

            <p class="note">Your support helps with hosting, development, and outreach. Lifelink is the priority project and has larger resource needs.</p>
          </div>
        </article>

        <article class="secondary">
          <h4 class="proj-title">Adum's Peak — Official Website</h4>
          <p class="proj-lead">Building the official website for Adum's Peak to promote local tourism and community events.</p>
          <div class="sample-img"><img :src="sampleImg" alt="Adum's Peak sample"/></div>
          <div class="proj-actions">
            <a class="donate small" :href="donateHref('Adum\'s Peak')">Donate for Adum's Peak</a>
            <a class="visit small" href="https://www.adumspeak.lk" target="_blank" rel="noopener">Visit site</a>
            <a class="learn" href="/contact" @click.prevent="goContact">Discuss sponsorship</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { navigate } from '../router'
import sampleImg from '../assets/images/cloud_pos.png'

// discover any pdfs placed in src/assets/pdf (eager import as URL). If the
// specific proposal file exists, we'll show a download link. This is safe if
// the file is not present (object will be empty).
const pdfs = import.meta.glob('../assets/pdf/*.pdf', { as: 'url', eager: true })
let proposalUrl = null
for (const k in pdfs) {
  if (k.endsWith('lifelink_project_proposal.pdf')) {
    proposalUrl = pdfs[k]
    break
  }
}

function donateHref(project) {
  const subject = encodeURIComponent(`${project} — Donation for development`)
  const body = encodeURIComponent(`I would like to donate to ${project}. Please contact me with details.`)
  return `mailto:?subject=${subject}&body=${body}`
}

function goContact(e) {
  // use router navigate to avoid full reload
  navigate('/contact')
}
</script>

<style scoped>
.social-inner { max-width:1100px; margin: 0 auto; padding: 0 20px }
.social-title { color: #fff; margin: 0 0 8px 0 }
.social-desc { color: #d6d6d6; margin: 0 0 18px 0 }

.social-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 18px }
.primary { background: linear-gradient(180deg, rgba(34,193,195,0.06), rgba(4,32,39,0.06)); padding: 22px; border-radius: 12px }
.primary-content { color: #fff }
.primary .proj-title { margin: 0 0 8px 0; font-size: 1.4rem }
.primary .proj-lead { color: #e8f7f7; margin-bottom: 12px }
.proj-features { list-style: disc; margin-left: 18px; color: #d6f1f0 }
.proj-actions { margin-top: 14px; display:flex; gap:10px }
.donate { background: #ffd166; color: #042027; padding:10px 14px; border-radius:8px; text-decoration:none; font-weight:600 }
.donate.small { padding:8px 12px }
.learn { background: transparent; color: #cfeff0; border:1px solid rgba(255,255,255,0.08); padding:8px 12px; border-radius:8px; text-decoration:none }
.note { margin-top:12px; color:#bfe9e8 }

.visit { background: #0ea5a4; color: #042027; padding:10px 14px; border-radius:8px; text-decoration:none; font-weight:600 }
.visit.small { padding:8px 12px; font-size:0.95rem }

.primary-media { margin: 12px 0 }
.primary-media .video-wrap { position: relative; padding-top: 56.25%; border-radius:8px; overflow:hidden }
.primary-media iframe { position:absolute; top:0; left:0; width:100%; height:100%; border:0 }
.sample-img { margin: 12px 0 }
.sample-img img { width:100%; border-radius:8px }
.proposal { margin-top:10px }
.proposal-link { display:inline-block; background:#042027; color:#fff; padding:8px 12px; border-radius:8px; text-decoration:none }

.secondary { background:#0f1724; padding:16px; border-radius:12px; color:#fff }
.secondary .proj-title { margin:0 0 6px 0 }
.secondary .proj-lead { color:#d6d6d6 }

@media (max-width: 900px) {
  .social-grid { grid-template-columns: 1fr }
  .primary { order: 0 }
}
</style>