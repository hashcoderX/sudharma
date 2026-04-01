<template>
  <div class="chat-root" :class="{ open: open }">
    <button class="chat-toggle" @click="toggle" :aria-expanded="open" aria-label="Open chat">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span v-if="unread" class="badge">{{ unread }}</span>
    </button>

    <div class="chat-box" role="dialog" aria-label="Chat with us" v-if="open">
      <header class="chat-header">
        <div class="title">Chat with us</div>
        <button class="close" @click="toggle" aria-label="Close chat">×</button>
      </header>

      <div class="chat-body" ref="body">
        <div v-for="(m, i) in messages" :key="i" :class="['msg', m.from === 'me' ? 'me' : 'them']">
          <div class="msg-text" v-html="m.text"></div>
          <div class="msg-time">{{ m.time }}</div>
        </div>
        <div v-if="!messages.length" class="empty">Hi 👋 — send a message and I'll get back to you.</div>
      </div>

      <form class="chat-input" @submit.prevent="send">
        <input v-model="draft" placeholder="Type a message..." aria-label="Message" />
        <button type="submit">Send</button>
      </form>

      <footer class="chat-footer">
        <button class="transcript" @click="emailTranscript">Email transcript</button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'

const open = ref(false)
const draft = ref('')
const messages = ref([])
const unread = ref(0)
const body = ref(null)

const STORAGE_KEY = 'site_chat_messages'

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) messages.value = JSON.parse(raw)
  } catch (e) {}
})

watch(messages, (v) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)) } catch (e) {}
  scrollToBottom()
})

function toggle() {
  open.value = !open.value
  if (open.value) unread.value = 0
  nextTick(() => scrollToBottom())
}

function send() {
  if (!draft.value.trim()) return
  const now = new Date().toLocaleString()
  messages.value.push({ from: 'me', text: escapeHtml(draft.value), time: now })
  draft.value = ''
  // simulate a reply after a short delay
  setTimeout(() => {
    messages.value.push({ from: 'them', text: 'Thanks — I received your message and will reply shortly.', time: new Date().toLocaleString() })
    if (!open.value) unread.value += 1
  }, 900)
}

function scrollToBottom() {
  if (!body.value) return
  nextTick(() => { body.value.scrollTop = body.value.scrollHeight })
}

function emailTranscript() {
  const subject = encodeURIComponent('Chat transcript')
  const bodyTxt = messages.value.map(m => `[${m.time}] ${m.from}: ${stripHtml(m.text)}`).join('\n')
  const href = `mailto:?subject=${subject}&body=${encodeURIComponent(bodyTxt)}`
  window.location.href = href
}

function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]) }
function stripHtml(s) { return s.replace(/<[^>]*>/g,'') }
</script>

<style scoped>
.chat-root { position: fixed; right: 18px; bottom: 18px; z-index: 2200 }
.chat-toggle { width:56px; height:56px; border-radius:50%; background: linear-gradient(90deg,#22c1c3,#042027); color:#fff; border:none; display:flex; align-items:center; justify-content:center; position:relative; box-shadow: 0 8px 24px rgba(2,6,23,0.4); cursor:pointer; transform-origin: center; }
.chat-toggle::after, .chat-toggle::before { content: ''; position: absolute; border-radius:50%; left:50%; top:50%; transform: translate(-50%, -50%); }
/* subtle floating movement */
.chat-toggle { animation: chatFloat 6s ease-in-out infinite }
.chat-toggle::before { width: 56px; height: 56px; box-shadow: 0 0 0 0 rgba(34,193,195,0.24); animation: pulseRing 2.6s infinite cubic-bezier(.21,.95,.5,1) }
.chat-toggle::after { width: 80px; height: 80px; box-shadow: 0 0 30px 6px rgba(34,193,195,0.06); opacity:0.7 }
.chat-toggle .badge { position:absolute; top:6px; right:8px; background:#ff5757; color:#fff; border-radius:999px; padding:2px 6px; font-size:12px }

.chat-box { width:320px; max-width: calc(100vw - 40px); background:#fff; color:#000; border-radius:12px; box-shadow: 0 14px 40px rgba(2,6,23,0.45); overflow:hidden; display:flex; flex-direction:column }
.chat-header { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-bottom:1px solid #eee }
.chat-header .title { font-weight:600 }
.chat-header .close { background:transparent; border:none; font-size:18px; cursor:pointer }

.chat-body { padding:12px; max-height:300px; overflow-y:auto; display:flex; flex-direction:column; gap:8px }
.msg { max-width:85%; padding:8px 10px; border-radius:10px; font-size:14px }
.msg.me { align-self:flex-end; background:#22c1c3; color:#042027 }
.msg.them { align-self:flex-start; background:#f1f1f1; color:#111 }
.msg-time { font-size:11px; color:#666; margin-top:6px }
.empty { color:#666; font-size:13px }

.chat-input { display:flex; gap:8px; padding:10px; border-top:1px solid #eee }
.chat-input input { flex:1; padding:8px 10px; border-radius:8px; border:1px solid #ddd }
.chat-input button { background:#042027; color:#fff; border:none; padding:8px 12px; border-radius:8px; cursor:pointer }

.chat-footer { padding:8px 10px; border-top:1px solid #eee; display:flex; justify-content:flex-end }
.chat-footer .transcript { background:transparent; border:none; color:#067; cursor:pointer }

@media (max-width: 420px) {
  .chat-box { width: 100%; right: 0; left: 0; margin: 0 10px }
}

@keyframes pulseRing {
  0% { box-shadow: 0 0 0 0 rgba(34,193,195,0.24); opacity: 0.9 }
  70% { box-shadow: 0 0 0 18px rgba(34,193,195,0); opacity: 0 }
  100% { box-shadow: 0 0 0 18px rgba(34,193,195,0); opacity: 0 }
}

@keyframes chatFloat {
  0% { transform: translateY(0) }
  50% { transform: translateY(-6px) }
  100% { transform: translateY(0) }
}

@media (prefers-reduced-motion: reduce) {
  .chat-toggle { animation: none }
  .chat-toggle::before { animation: none }
}
</style>