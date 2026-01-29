<script setup>
</script>

<template>
  <section class="about">
    <!-- FRAME -->
    <div class="hud-frame"></div>

    <div class="about-container">
      <!-- IMAGE -->
      <div class="profile-img">
        <!-- เปลี่ยนชื่อไฟล์รูปได้ -->
        <img src="/images/student.png" alt="Student Profile" />
      </div>

      <!-- INFO -->
      <div class="info">
        <h1 class="name">ชนะพัฒน์ ว่ามา</h1>
        <p class="class">สทส 1/2</p>
        <p class="id">รหัสนักศึกษา : 68319010006</p>

        <div class="desc">
          <p>
            นักเรียนสาขาเทคโนโลยีสารสนเทศ สนใจด้าน
            <span>Web Development</span>,
            <span>Cyber Technology</span>
            และการพัฒนาเว็บไซต์สมัยใหม่
          </p>
          <p>
            มีความตั้งใจเรียนรู้เทคโนโลยีใหม่ ๆ
            และนำมาประยุกต์ใช้กับงานจริง
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ===== PAGE ===== */
.about {
  min-height: 100vh;
  background: radial-gradient(circle at top, #0f172a, #020617 75%);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
}

/* ===== HUD FRAME ===== */
.hud-frame {
  position: absolute;
  inset: 32px;
  border: 2px solid rgba(20,255,200,.4);
  box-shadow:
    0 0 28px rgba(20,255,200,.35),
    inset 0 0 22px rgba(20,255,200,.25);
  z-index: 1;
}

/* ===== CONTAINER ===== */
.about-container {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 64px;
  max-width: 1100px;
  width: 90%;
  align-items: center;
}

/* ===== IMAGE ===== */
.profile-img {
  width: 320px;
  height: 400px;
  border: 2px solid rgba(20,255,200,.5);
  box-shadow:
    0 0 40px rgba(20,255,200,.45),
    inset 0 0 20px rgba(20,255,200,.3);
  overflow: hidden;
}

.profile-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;       /* พอดีกรอบ */
  filter: brightness(.9) contrast(1.1);
}

/* ===== INFO ===== */
.info {
  color: #e5ffff;
}

.name {
  font-family: 'Cyber2077', system-ui;
  font-size: 3rem;
  letter-spacing: 4px;
  color: #14f1d9;
  text-shadow: 0 0 24px rgba(20,255,200,.8);
  margin-bottom: 16px;
}

.class,
.id {
  font-size: 1.1rem;
  letter-spacing: 1px;
  color: #7df9e9;
  margin-bottom: 8px;
}

.desc {
  margin-top: 24px;
  line-height: 1.8;
  color: #c7f9f0;
}

.desc span {
  color: #14f1d9;
  font-weight: 700;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .about-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .profile-img {
    margin: 0 auto;
  }
}
</style>
