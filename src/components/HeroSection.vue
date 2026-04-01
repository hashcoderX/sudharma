<template>
  <section class="hero">
    <div class="hero-content">
      <h1 ref="title" class="title game-start" aria-label="Hello,">
        <span class="char" style="--d: 0s">H</span>
        <span class="char" style="--d: 0.06s">e</span>
        <span class="char" style="--d: 0.12s">l</span>
        <span class="char" style="--d: 0.18s">l</span>
        <span class="char" style="--d: 0.24s">o</span>
        <span class="char" style="--d: 0.3s">,</span>
      </h1>
      <div ref="subtitle" class="subtitle">
        <p>
          I'm <span class="highlightx">Sudharma Hewavitharana</span>, a creative
          web developer.
        </p>
        <p style="margin-top: 1rem" class="subpera">
          I’m a passionate Full Stack PHP Developer and the CEO of SoftCodelk
          (Pvt) Ltd, where I combine creativity and technology to build
          powerful, user-friendly digital solutions.
        </p>

        <p style="margin-top: 1rem" class="subpera">
          Over the years, I've developed a deep interest in automating business
          processes and turning complex challenges into smart, efficient
          systems. My focus is on helping businesses move to the next level
          through innovation, design, and technology.
        </p>

        <p style="margin-top: 1rem" class="subpera">
          I enjoy working on both the technical and creative sides of
          development — from designing intuitive interfaces to writing clean,
          scalable code. My goal is to empower companies to grow faster by
          simplifying difficult tasks and bringing automation to everyday
          operations.
        </p>

        <p style="margin-top: 1rem" class="subpera">
          I believe every great idea deserves a great system behind it — and I
          love being the person who builds that system.
        </p>

        <h2 style="color: red;font-weight: 100;font-size: 1.2em;">10 Years Of Experience</h2>
      </div>
    </div>

    <!-- Right side photo (covers the right half of the viewport) -->
    <div class="hero-photo" aria-hidden="false">
      <img :src="photo" alt="Sudharma Hewavitharana" class="hero-photo-image" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
// Import user's photo from assets
import photo from "../assets/images/sudharma.png";

const title = ref(null);
const subtitle = ref(null);

onMounted(() => {
  // Animate hero content
  gsap.fromTo(
    title.value,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 1.2, delay: 2.5, ease: "power2.out" }
  );

  gsap.fromTo(
    subtitle.value.children,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 3,
      stagger: 0.2,
      ease: "power2.out",
    }
  );

  // Rugged continuous jitter for title characters
  // ensure each char is inline-block to animate transforms
  const chars = title.value ? title.value.querySelectorAll(".char") : [];
  if (chars && chars.length) {
    gsap.set(chars, { display: "inline-block", transformOrigin: "50% 50%" });

    // recursive jitter loop for indefinite randomness
    const jitter = () => {
      gsap.to(chars, {
        y: () => gsap.utils.random(-6, 6),
        x: () => gsap.utils.random(-3, 3),
        rotation: () => gsap.utils.random(-5, 5),
        skewX: () => gsap.utils.random(-6, 6),
        duration: 0.14,
        ease: "sine.inOut",
        stagger: { each: 0.03, from: "center" },
        onComplete: jitter,
      });
    };

    // start after initial reveal finishes
    setTimeout(jitter, 3500);
  }
});
</script>

<style scoped>
.hero {
  width: 100%;
  /* reduce full-viewport footprint to tighten gap with next section */
  min-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  /* explicit vertical gap to the next section */
  margin-bottom: 150px;
}

.hero-content {
  max-width: 600px;
  width: 48%;
}

.hero-photo {
  width: 30%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto; /* allow hover if needed */
}

.hero-photo-image {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6);
  object-fit: cover;
}

.title {
  font-size: 4rem;
  font-weight: 300;
  /* reduce bottom spacing to bring next section up */
  margin: 0 0 1.2rem 0;
  color: #ffffff;
  line-height: 1.1;
}

.title .char {
  display: inline-block;
  will-change: transform;
  /* subtle rugged layering via multiple text-shadows */
  text-shadow: 0.5px 0.5px 0 rgba(0, 0, 0, 0.45),
    -0.5px -0.5px 0 rgba(255, 255, 255, 0.03), 1px 1px 8px rgba(0, 0, 0, 0.25);
}

.title.rugged-strong .char {
  text-shadow: 0.8px 0.8px 0 rgba(0, 0, 0, 0.6),
    -0.8px -0.8px 0 rgba(255, 255, 255, 0.04), 2px 2px 12px rgba(0, 0, 0, 0.35);
}

.subtitle {
  font-size: 1.5rem;
  font-weight: 300;
  line-height: 1.6;
  color: #cccccc;
}

.subtitle p {
  margin: 0 0 1rem 0;
}

.highlight {
  color: #ffffff;
  font-weight: 400;
}

@media (max-width: 768px) {
  .title {
    font-size: 2.5rem;
  }

  .subtitle {
    font-size: 1.2rem;
  }

  .hero {
    flex-direction: column;
    justify-content: center;
    padding: 20px;
    /* reduce the large desktop gap on small screens */
    margin-bottom: 48px;
  }

  .hero-content {
    width: 100%;
  }

  .hero-photo {
    width: 100%;
    margin-top: 1.5rem;
  }

  .hero-photo-image {
    max-width: 360px;
    width: 100%;
  }
}
</style>