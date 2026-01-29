<script setup>
const staff = [
  {
    name: 'ผู้อำนวยการ',
    role: 'ผู้อำนวยการสถานศึกษา',
    img: '/images/staff/director.jpg',
    level: 1
  },
  {
    name: 'รองผอ.',
    role: 'รองผู้อำนวยการ',
    img: '/images/staff/deputy.jpg',
    level: 2
  },
  {
    name: 'หัวหน้าแผนก',
    role: 'หัวหน้าแผนกเทคโนโลยีสารสนเทศ',
    img: '/images/staff/head.jpg',
    level: 3
  },
  {
    name: 'ครูแผนก คนที่ 1',
    role: 'ครูแผนก IT',
    img: '/images/staff/teacher1.jpg',
    level: 4
  },
  {
    name: 'ครูแผนก คนที่ 2',
    role: 'ครูแผนก IT',
    img: '/images/staff/teacher2.jpg',
    level: 4
  },
  {
    name: 'ครูแผนก คนที่ 3',
    role: 'ครูแผนก IT',
    img: '/images/staff/teacher3.jpg',
    level: 4
  }
]
</script>


<template>
  <section class="personals">
    <div class="grid hierarchy">

  <!-- ผู้อำนวยการ -->
  <div class="row top">
    <div class="card big">
      <div class="img-wrap">
        <img src="/images/staff/director.jpg" />
      </div>
      <div class="info">
        <h2>ผู้อำนวยการ</h2>
        <span>ผู้อำนวยการสถานศึกษา</span>
      </div>
      <div class="glow"></div>
    </div>
  </div>

  <!-- รองผอ -->
  <div class="row middle">
    <div
      v-for="p in staff.filter(s => s.role === 'รองผู้อำนวยการ')"
      :key="p.name"
      class="card"
    >
      <div class="img-wrap">
        <img :src="p.img" />
      </div>
      <div class="info">
        <h2>{{ p.name }}</h2>
        <span>{{ p.role }}</span>
      </div>
      <div class="glow"></div>
    </div>
  </div>

  <!-- แผนก -->
  <div class="row bottom">
    <div
      v-for="p in staff.filter(s => s.role !== 'รองผู้อำนวยการ' && s.role !== 'ผู้อำนวยการสถานศึกษา')"
      :key="p.name"
      class="card"
    >
      <div class="img-wrap">
        <img :src="p.img" />
      </div>
      <div class="info">
        <h2>{{ p.name }}</h2>
        <span>{{ p.role }}</span>
      </div>
      <div class="glow"></div>
    </div>
  </div>

</div>

  </section>
</template>

<style scoped>
/* ===== PAGE ===== */
.personals {
  min-height: 100vh;
  background: radial-gradient(circle at top, #0f172a, #020617 75%);
  padding: 120px 5% 80px;
  position: relative;
  overflow: hidden;
}

/* ===== HUD ===== */
.hud-frame {
  position: absolute;
  inset: 32px;
  border: 2px solid rgba(20,255,200,.35);
  box-shadow:
    0 0 28px rgba(20,255,200,.35),
    inset 0 0 22px rgba(20,255,200,.25);
  z-index: 0;
}

/* ===== TITLE ===== */
.title {
  text-align: center;
  font-family: 'Cyber2077', system-ui;
  font-size: 3.6rem;
  letter-spacing: 6px;
  color: #14f1d9;
  text-shadow: 0 0 30px rgba(20,255,200,.8);
}

.subtitle {
  text-align: center;
  margin-top: 8px;
  margin-bottom: 64px;
  letter-spacing: 2px;
  color: #7df9e9;
}

/* ===== GRID ===== */
.grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 42px;
  max-width: 1300px;
  margin: auto;
}

/* ===== CARD ===== */
.card {
  position: relative;
  background: rgba(2,6,23,.75);
  border: 1px solid rgba(20,255,200,.35);
  box-shadow:
    0 0 24px rgba(20,255,200,.25),
    inset 0 0 20px rgba(20,255,200,.15);
  overflow: hidden;
  transition: .4s ease;
}

.card:hover {
  transform: translateY(-12px) scale(1.03);
  box-shadow:
    0 0 40px rgba(20,255,200,.6),
    inset 0 0 28px rgba(20,255,200,.25);
}

/* ===== IMAGE ===== */
.img-wrap {
  height: 300px;
  overflow: hidden;
}

.img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(.9) contrast(1.1);
  transition: .4s;
}

.card:hover img {
  transform: scale(1.1);
}

/* ===== INFO ===== */
.info {
  padding: 22px;
  text-align: center;
}

.info h2 {
  color: #e5ffff;
  font-size: 1.3rem;
  margin-bottom: 6px;
}

.info span {
  color: #7df9e9;
  letter-spacing: 1px;
  font-size: .95rem;
}

/* ===== GLOW EFFECT ===== */
.glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(20,255,200,.25),
    transparent
  );
  opacity: 0;
  transition: .4s;
}

.card:hover .glow {
  opacity: 1;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .title {
    font-size: 2.6rem;
  }
}

/* ===== HIERARCHY ===== */
.hierarchy {
  display: flex;
  flex-direction: column;
  gap: 72px;
}

/* แต่ละชั้น */
.row {
  display: flex;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
}

/* ผู้อำนวยการ */
.row.top .card {
  max-width: 360px;
}

/* การ์ดใหญ่สำหรับตำแหน่งสูง */
.card.big {
  transform: scale(1.08);
  border: 2px solid rgba(20,255,200,.6);
  box-shadow:
    0 0 50px rgba(20,255,200,.6),
    inset 0 0 30px rgba(20,255,200,.3);
}

/* รูปตำแหน่งสูง */
.card.big .img-wrap {
  height: 340px;
}

/* รองผอ */
.row.middle .card {
  max-width: 300px;
}

/* แผนก */
.row.bottom .card {
  max-width: 260px;
}

</style>
