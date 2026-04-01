<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-left">
        <h3>Contact</h3>
        <ul class="phones">
          <li><a href="tel:+94702932000">+94 70 293 2000</a></li>
          <li><a href="tel:+94713370393">+94 71 33 70 393</a></li>
          <li><a href="tel:+94710857227">+94 71 0 85 72 27</a></li>
        </ul>
      </div>

      <div class="footer-center">
        <h3>Connect</h3>
        <ul class="socials">
          <li><a href="https://www.facebook.com/sudharma.sac" target="_blank" rel="noopener noreferrer">Facebook</a></li>
          <li><a href="https://www.linkedin.com/in/sudharma-hewavitharana-319864227/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="https://github.com/hashcoderX" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
      </div>

      <div class="footer-right">
        <h3>Get in touch</h3>
        <p>If you'd like to discuss a project, please call or message any of the numbers above or reach out on social media.</p>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="copyright">© <span class="year">2025</span> Sudharma Hewavitharana — All rights reserved.</div>
    </div>
  </footer>
</template>

<script setup>
// nothing dynamic yet
</script>

<style scoped>
.site-footer {
  width: 100%;
  /* frosted glass look */
  background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
  color: #e6eef2;
  padding: 28px 0 18px 0;
  border-top: 1px solid rgba(255,255,255,0.06);
  backdrop-filter: blur(8px) saturate(120%);
  -webkit-backdrop-filter: blur(8px) saturate(120%);
  box-shadow: 0 -10px 30px rgba(2,6,23,0.6);
  /* make sure footer sits above the WebGL loader and other fixed elements */
  position: relative;
  z-index: 3000;
  pointer-events: auto;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 6px 20px;
  display: flex;
  gap: 24px;
  align-items: flex-start;
  justify-content: space-between;
}

.footer-left, .footer-center, .footer-right { flex: 1 }
.footer-left { max-width: 260px }
.footer-center { max-width: 240px }
.footer-right { flex: 1 }

.footer-inner h3 { margin: 0 0 8px 0; font-weight: 600; color: #fff }
.footer-inner p { margin: 0; color: #c7d1d6 }

.phones, .socials { list-style: none; margin: 0; padding: 0 }
.phones li, .socials li { margin: 6px 0 }
.phones a, .socials a { color: #dfe8ea; text-decoration: none; transition: color 160ms ease, transform 120ms ease }
.phones a:hover, .socials a:hover { color: #ffffff; transform: translateX(4px) }

.footer-bottom { margin-top: 18px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 12px }
.copyright { text-align: center; color: #9aa0a6; font-size: 0.95rem }

@media (max-width: 768px) {
  .footer-inner { flex-direction: column; gap: 16px }
  .footer-left, .footer-center, .footer-right { max-width: 100% }
  .site-footer { padding: 20px 0 }
}

@media (prefers-reduced-motion: reduce) {
  .phones a, .socials a { transition: none }
}
</style>