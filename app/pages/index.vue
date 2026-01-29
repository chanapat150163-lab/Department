<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

/* ===== FLOATING ICON ===== */
const icons = ['HTML', 'CSS', 'JS', 'Python', 'Nuxt']
const elements = []
let rafId = null

const createIcon = (container, text) => {
  const el = document.createElement('div')
  el.className = 'floating-icon'
  el.textContent = text

  const size = Math.random() * 18 + 14
  const x = Math.random() * 100
  const y = Math.random() * 100
  const speed = Math.random() * 0.2 + 0.1

  el.style.left = `${x}%`
  el.style.top = `${y}%`
  el.style.fontSize = `${size}px`
  el.dataset.speed = speed

  container.appendChild(el)
  return el
}

const animate = () => {
  elements.forEach(el => {
    let y = parseFloat(el.style.top)
    y -= el.dataset.speed
    if (y < -10) y = 110
    el.style.top = `${y}%`
  })
  rafId = requestAnimationFrame(animate)
}

/* ===== SLIDE ===== */
const slides = [
  '/images/slide-1.jpg',
  '/images/slide-2.jpg'
]

const currentSlide = ref(0)
let slideInterval = null

onMounted(() => {
  const container = document.querySelector('.floating-bg')
  if (container) {
    for (let i = 0; i < 22; i++) {
      const icon = icons[Math.floor(Math.random() * icons.length)]
      elements.push(createIcon(container, icon))
    }
    animate()
  }

  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 4500)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  clearInterval(slideInterval)
})
</script>


<template>
  <section class="hero">
    <!-- background layers -->
    <div class="grid"></div>
    <div class="scanline"></div>
    <div class="floating-bg"></div>
    <div class="hud-frame"></div>

    <!-- CONTENT -->
    <div class="content">
      <h1 class="title">IT DEPARTMENT</h1>

      <!-- SLIDE -->
     <div class="slide-wrapper">
  <img
    v-for="(img, index) in slides"
    :key="img"
    :src="img"
    class="slide-img"
    :class="{ active: index === currentSlide }"
  />
  <div class="slide-overlay"></div>
</div>


      <button class="cyber-btn">Explore Department</button>
    </div>
  </section>
</template>

<style scoped>
/* ===== HERO ===== */
.hero {
  position: relative;
  min-height: 100vh;
  background: radial-gradient(circle at top, #0f172a, #020617 75%);
  overflow: hidden;
}

/* ===== GRID ===== */
.grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(90deg, rgba(20,255,200,.06) 1px, transparent 1px),
    linear-gradient(180deg, rgba(20,255,200,.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle, black 50%, transparent 85%);
  z-index: 0;
}

/* ===== SCANLINE ===== */
.scanline {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    rgba(255,255,255,.03) 0px,
    rgba(255,255,255,.03) 1px,
    transparent 3px,
    transparent 6px
  );
  pointer-events: none;
  z-index: 4;
}

/* ===== FLOATING BACKGROUND (ไม่ทับ content) ===== */
.floating-bg {
  position: absolute;
  inset: 80px;
  z-index: 1;
  pointer-events: none;
}

.floating-icon {
  position: absolute;
  font-weight: 800;
  color: #14f1d9;
  text-shadow:
    0 0 10px #14f1d9,
    0 0 24px rgba(20,255,200,.6);
  opacity: .7;
}

/* ===== HUD FRAME ===== */
.hud-frame {
  position: absolute;
  inset: 32px;
  border: 2px solid rgba(20,255,200,.45);
  box-shadow:
    0 0 28px rgba(20,255,200,.35),
    inset 0 0 22px rgba(20,255,200,.25);
  z-index: 2;
}

/* ===== CONTENT ===== */
.content {
  position: relative;
  z-index: 5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

/* ===== TITLE ===== */
.title {
  font-family: 'Cyber2077', system-ui;
  font-size: 4.6rem;
  letter-spacing: 8px;
  color: #e5ffff;
  text-shadow:
    0 0 25px #14f1d9,
    0 0 60px rgba(20,255,200,.7);
}

/* ===== SLIDE ===== */
/* ===== SLIDE (ปรับใหม่ให้ใหญ่ + cinematic) ===== */
/* ===== SLIDE ===== */
.slide-wrapper {
  position: relative;
  width: 90%;
  max-width: 1400px;
  height: 500px;
  margin: 56px 0 48px;
  border: 2px solid rgba(20,255,200,.45);
  box-shadow:
    0 0 60px rgba(20,255,200,.45),
    inset 0 0 40px rgba(20,255,200,.25);
  overflow: hidden;
  z-index: 5;
}

/* รูปทุก slide */
.slide-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 0;
  transform: scale(1.08);
  transition:
    opacity 1.2s ease,
    transform 2.2s ease;
  filter: brightness(.85) contrast(1.2) saturate(1.1);
}

/* รูปที่ active */
.slide-img.active {
  opacity: 1;
  transform: scale(1);
  z-index: 1;
}

/* overlay */
.slide-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to top,
      rgba(2,6,23,.9),
      rgba(2,6,23,.25),
      rgba(2,6,23,.9)
    );
  z-index: 2;
  pointer-events: none;
}



/* ===== SUBTITLE ===== */
.subtitle {
  font-size: 1.25rem;
  letter-spacing: 3px;
  color: #7df9e9;
  text-shadow: 0 0 14px rgba(20,255,200,.6);
  margin-bottom: 42px;
}

/* ===== BUTTON ===== */
.cyber-btn {
  padding: 16px 46px;
  font-weight: 900;
  letter-spacing: 1px;
  color: #14f1d9;
  background: transparent;
  border: 2px solid #14f1d9;
  box-shadow:
    inset 0 0 14px rgba(20,255,200,.4),
    0 0 28px rgba(20,255,200,.6);
  transition: .3s;
}

.cyber-btn:hover {
  transform: scale(1.12);
  box-shadow:
    0 0 40px #14f1d9,
    0 0 90px rgba(20,255,200,.85);
}
</style>
