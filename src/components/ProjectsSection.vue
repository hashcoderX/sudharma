<template>
  <section ref="sectionRef" class="projects">
    <div class="projects-content">
      <h2 ref="sectionTitle" class="section-title">A few projects</h2>

      <div ref="projectsList" class="projects-grid">
        <div class="projects-col">
          <h3 class="col-title">Individual Projects</h3>
          <div class="projects-list">
            <div
              v-for="project in individualProjects"
              :key="project.id"
              class="project-item"
              @mouseenter="onProjectHover"
              @mouseleave="onProjectLeave"
            >
              <div class="project-header">
                <h4 class="project-title">{{ project.title }}</h4>
                <span class="project-year">{{ project.year }}</span>
              </div>
              <p class="project-description">{{ project.description }}</p>
              <p class="project-tech">{{ project.tech }}</p>
            </div>
          </div>
        </div>

        <div class="projects-col">
          <h3 class="col-title">Team Projects</h3>
          <div class="projects-list">
            <div
              v-for="project in companyProjects"
              :key="project.id"
              class="project-item"
              @mouseenter="onProjectHover"
              @mouseleave="onProjectLeave"
            >
              <div class="project-header">
                <h4 class="project-title">{{ project.title }}</h4>
                <span class="project-year">{{ project.year }}</span>
              </div>
              <p class="project-description">{{ project.description }}</p>
              <p class="project-tech">{{ project.tech }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sectionTitle = ref(null);
const projectsList = ref(null);
const sectionRef = ref(null);

const individualProjects = ref([
  {
    id: "i1",
    title: "rentway.lk",
    description: "Rentway.lk Official Website",
    tech: "Laravel,Mysql",
    year: "2025",
  },
  {
    id: "i2",
    title: "ceylonearthborn.lk",
    description: "Ceylone Earth Born Website",
    tech: "Vue, Netlify Functions",
    year: "2024",
  },
  {
    id: "i3",
    title: "cecconstructions.com",
    description: "CEC Engineering Website",
    tech: "PHP,Laravel,Mysql",
    year: "2024",
  },
  {
    id: "i4",
    title: "triplesrtravelers.com",
    description: "Triple SR travelers Website",
    tech: "PHP,Laravel,Mysql",
    year: "2025",
  },
  {
    id: "i5",
    title: "Service Station Management System",
    description: "Ishara Motors,LM Auto Works,Shenu Enterprises",
    tech: "PHP,Laravel,Mysql",
    year: "2025",
  },
  {
    id: "i6",
    title: "Micro Credit Solutions",
    description:
      "Nuleen Financial Services,TD Investments Pvt Ltd,Gemisetha Investments,SDN Finance",
    tech: "PHP,Laravel,Mysql",
    year: "2025",
  },
  {
    id: "i7",
    title: "Porning Finance Management System",
    description: "Cash On device Pvt Ltd",
    tech: "PHP,Laravel,Mysql",
    year: "2025",
  },
  {
    id: "i8",
    title: "Show Money Solution",
    description: "Wise International (Pvt) Ltd",
    tech: "PHP,Laravel,Mysql",
    year: "2025",
  },
  {
    id: "i9",
    title: "POS System",
    description: "Micro CCTV Solutions, Techno Vision (Pvt) Ltd,SKT Mobile",
    tech: "PHP,Laravel,Mysql",
    year: "2025",
  },
]);

const companyProjects = ref([
  {
    id: "c1",
    title: "Wayfinder System",
    description: "It is wayfinder system.client is havelock city mall",
    tech: "Anguler, Laravel, Mysql",
    year: "2023",
  },
  {
    id: "c2",
    title: "Paragon Official Website",
    description: "Official Website",
    tech: "Anguler",
    year: "2021",
  },
  {
    id: "c3",
    title: "British Center Website",
    description: "British Center Official Website",
    tech: "React, Node.js, Mysql",
    year: "2022",
  },
  {
    id: "c4",
    title: "Travelopic",
    description: "Travel Agency Official Website",
    tech: "Vue.js, Node.js, Mysql",
    year: "2023",
  },
  {
    id: "c6",
    title: "Europion Expert",
    description: "Europion Expert (Pvt) LTD Official Website",
    tech: "Laravel, Mysql",
    year: "2023",
  },
  {
    id: "c7",
    title: "Hordings.lk",
    description: "Hordings.lk Official Website",
    tech: "Laravel, Mysql",
    year: "2023",
  },
]);

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  // Animate section title
  gsap.fromTo(
    sectionTitle.value,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: sectionTitle.value,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Animate project items
  gsap.fromTo(
    ".projects-list .project-item",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      scrollTrigger: {
        trigger: projectsList.value,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Pause WebGL loader while ProjectsSection is visible using GSAP ScrollTrigger for smooth control
  let st = null;
  try {
    const canvas =
      typeof document !== "undefined"
        ? document.querySelector(".loader-container canvas")
        : null;
    st = ScrollTrigger.create({
      trigger: sectionRef.value,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => {
        // fade out canvas and then pause
        if (canvas)
          gsap.to(canvas, {
            opacity: 0,
            scale: 0.995,
            duration: 0.32,
            ease: "power2.out",
            onComplete: () => {
              if (window.pauseWebglLoaderXyz) window.pauseWebglLoaderXyz();
            },
          });
        else if (window.pauseWebglLoaderXyz) window.pauseWebglLoaderXyz();
      },
      onEnterBack: () => {
        if (canvas)
          gsap.to(canvas, {
            opacity: 0,
            scale: 0.995,
            duration: 0.32,
            ease: "power2.out",
            onComplete: () => {
              if (window.pauseWebglLoaderXyz) window.pauseWebglLoaderXyz();
            },
          });
        else if (window.pauseWebglLoaderXyz) window.pauseWebglLoaderXyz();
      },
      onLeave: () => {
        // resume then fade back in
        if (window.resumeWebglLoaderXyz) window.resumeWebglLoaderXyz();
        if (canvas)
          gsap.to(canvas, {
            opacity: 1,
            scale: 1,
            duration: 0.32,
            ease: "power2.out",
          });
      },
      onLeaveBack: () => {
        if (window.resumeWebglLoaderXyz) window.resumeWebglLoaderXyz();
        if (canvas)
          gsap.to(canvas, {
            opacity: 1,
            scale: 1,
            duration: 0.32,
            ease: "power2.out",
          });
      },
    });
  } catch (e) {
    // ignore if ScrollTrigger creation fails
    st = null;
  }

  // store ScrollTrigger instance for cleanup
  (sectionRef.value || {}).__loaderScrollTrigger = st;
});

onUnmounted(() => {
  if (sectionRef.value && sectionRef.value.__loaderScrollTrigger) {
    try {
      sectionRef.value.__loaderScrollTrigger.kill();
    } catch (e) {}
    sectionRef.value.__loaderScrollTrigger = null;
  }
});

const onProjectHover = (event) => {
  gsap.to(event.currentTarget, {
    x: 20,
    duration: 0.3,
    ease: "power2.out",
  });
};

const onProjectLeave = (event) => {
  gsap.to(event.currentTarget, {
    x: 0,
    duration: 0.3,
    ease: "power2.out",
  });
};
</script>

<style scoped>
.projects {
  width: 100%;
  /* let the global .section padding control vertical spacing */
  min-height: auto;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 0;
}

.projects-content {
  width: 100%;
  max-width: 1200px;
}

.section-title {
  font-size: 2.8rem;
  font-weight: 300;
  margin: 0 0 2.5rem 0;
  color: #ffffff;
  line-height: 1.05;
}

.projects-grid {
  display: flex;
  gap: 36px;
}
.projects-col {
  flex: 1;
  min-width: 260px;
}
.col-title {
  color: #fff;
  font-size: 1.25rem;
  margin: 0 0 1rem 0;
  font-weight: 500;
}
.projects-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project-item {
  padding: 1rem 0.5rem;
  cursor: pointer;
  transition: transform 0.28s ease, box-shadow 0.28s ease;
  margin-bottom: 0;
  border-radius: 8px;
}

.project-item:hover {
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  transform: translateX(6px);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.6rem;
}

.project-title {
  font-size: 1.25rem;
  font-weight: 500;
  margin: 0;
  color: #ffffff;
}

.project-year {
  font-size: 1rem;
  color: #888;
  font-weight: 300;
}

.project-description {
  font-size: 1rem;
  color: #d6d6d6;
  margin: 0.25rem 0 0.5rem 0;
  font-weight: 300;
  line-height: 1.4;
}

.project-tech {
  font-size: 0.95rem;
  color: #aaa;
  margin: 0;
  font-weight: 300;
}

@media (max-width: 900px) {
  .section-title {
    font-size: 1.8rem;
  }
  .projects-grid {
    flex-direction: column;
  }
  .projects-col {
    width: 100%;
  }
  .projects-content {
    padding: 0 18px;
  }
}
</style>