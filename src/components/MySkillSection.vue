<template>
  <section class="myskills section" aria-labelledby="skills-heading">
    <div class="container">
  <h2 id="skills-heading" class="skills-title animate-rugged">My Key Skills</h2>
      <p class="skills-sub">Technologies, tools and platforms I use regularly</p>

      <div class="skills-grid" role="list">
        <button v-for="(s, i) in skills" :key="i" class="skill-chip" role="listitem" tabindex="0">
          <span class="skill-icon" v-html="iconFor(s)"></span>
          <span class="skill-label">{{ s }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const skills = ref([
  'PHP', 'HTML5', 'CSS', 'JavaScript', 'TypeScript', 'Vue.js', 'Laravel', 'CodeIgniter', 'GIT', 'Cloud Hosting', 'SEO', 'Contabo Hosting', 'CI/CD', 'Web Deployment','Mysql','Java','Web Security','APIs','RESTful Services','Agile Methodologies','Problem Solving','Team Collaboration','Communication','Time Management','Critical Thinking','Adaptability','Creativity','Attention to Detail','Project Management'
])

// simple color palette for icons
const palette = {
  default: '#4b5563',
  PHP: '#777bb4',
  HTML5: '#e34f26',
  CSS: '#264de4',
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  'Vue.js': '#42b883',
  Laravel: '#ff2d20',
  CodeIgniter: '#ee2a24',
  GIT: '#f05032',
  'Cloud Hosting': '#06b6d4',
  SEO: '#f59e0b',
  'Contabo Hosting': '#0ea5a4',
  'CI/CD': '#10b981',
  'Web Deployment': '#6366f1',
  Mysql: '#00758f',
  Java: '#5382a1',
  'Web Security': '#ef4444',
  APIs: '#8b5cf6',
  'RESTful Services': '#8b5cf6',
  'Agile Methodologies': '#f97316',
  'Problem Solving': '#6b7280',
  'Team Collaboration': '#0ea5a4',
  Communication: '#06b6d4',
  'Time Management': '#f59e0b',
  'Critical Thinking': '#ef4444',
  Adaptability: '#10b981',
  Creativity: '#f43f5e',
  'Attention to Detail': '#64748b',
  'Project Management': '#0f172a'
}

const abbrev = (s) => {
  // predefined abbreviations for common techs
  const map = {
    'JavaScript': 'JS',
    'TypeScript': 'TS',
    'HTML5': 'HTML',
    'CSS': 'CSS',
    'Vue.js': 'Vue',
    'CodeIgniter': 'CI',
    'GIT': 'GIT',
    'CI/CD': 'CI/CD',
    'Web Deployment': 'DEP',
    'Cloud Hosting': 'CLOUD',
    'Contabo Hosting': 'CONTABO',
    'Web Security': 'SEC',
    'RESTful Services': 'REST',
    'Agile Methodologies': 'AGILE',
    'Attention to Detail': 'AD',
    'Project Management': 'PM',
    'Problem Solving': 'PS',
    'Team Collaboration': 'TEAM',
    'Time Management': 'TIME',
    'Critical Thinking': 'CT',
    'Adaptability': 'ADP',
    'Creativity': 'CR',
    'Communication': 'COMM'
  }
  if (map[s]) return map[s]
  // otherwise take 1-2 chars from words
  const parts = s.split(/\s|\.|\//).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 3).toUpperCase()
  return (parts[0][0] + (parts[1][0] || '')).toUpperCase()
}

const iconFor = (s) => {
  const color = palette[s] || palette.default
  const text = abbrev(s)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="${color}" /><text x="12" y="15" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#fff" font-weight="700">${text}</text></svg>`
}
</script>

<style scoped>
.myskills {
  width: 100%;
  background: #ffffff;
  color: #111111; /* black text on white background */
  padding: 0 20px;
}
.myskills .container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}
.skills-title {
  font-size: 2.25rem;
  margin: 0 0 0.5rem 0;
  color: #ffffff;
  font-weight: 600;
}
.skills-sub {
  margin: 0 0 1.5rem 0;
  color: #ffffff;
  font-size: 1rem;
}
.skills-grid {
  display: grid;
  /* Force 6 columns on wide screens, collapse responsively via media queries */
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
  align-items: start;
}
.skill-chip {
  background: #f7f7f7;
  border: 1px solid #e6e6e6;
  color: #111111;
  padding: 14px 16px;
  border-radius: 10px;
  font-weight: 600;
  text-align: left;
  box-shadow: 0 6px 18px rgba(18,18,18,0.04);
  cursor: default;
  transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease;
  display: flex;
  gap: 12px;
  align-items: center;
}
.skill-chip:focus,
.skill-chip:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(18,18,18,0.08);
  background: #fff;
  outline: none;
}

.skill-icon svg {
  width: 36px;
  height: 36px;
  display: block;
  flex: 0 0 36px;
  border-radius: 8px;
  overflow: hidden;
}
.skill-label { display:block; color: #111; }

@media (max-width: 1200px) {
  .skills-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

@media (max-width: 900px) {
  .skills-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 768px) {
  .myskills { padding: 40px 16px }
  .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px }
}

@media (max-width: 420px) {
  .skills-grid { grid-template-columns: repeat(1, minmax(0, 1fr)); }
}

/* Rugged continuous subtle shake for the heading */
.animate-rugged {
  display: inline-block;
  transform-origin: center;
  animation: ruggedShake 900ms infinite ease-in-out;
  will-change: transform;
}
@keyframes ruggedShake {
  0%   { transform: translateY(0) rotate(0deg) scale(1); }
  12%  { transform: translateY(-2px) rotate(-1.2deg) scale(1.01); }
  25%  { transform: translateY(1px)  rotate(1deg)   scale(0.99); }
  38%  { transform: translateY(-1px) rotate(-2deg)  scale(1.02); }
  50%  { transform: translateY(0px)  rotate(0.6deg)  scale(0.995); }
  62%  { transform: translateY(-1px) rotate(-0.8deg) scale(1.01); }
  75%  { transform: translateY(1px)  rotate(0.8deg)  scale(0.99); }
  88%  { transform: translateY(-1px) rotate(-0.6deg) scale(1.005); }
  100% { transform: translateY(0)     rotate(0deg)    scale(1); }
}
</style>
