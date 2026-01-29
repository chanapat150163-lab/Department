<template>
  <header class="navbar">
    <div class="nav-left">
      <span class="logo">IT Department</span>
    </div>

    <nav class="nav-right">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/personals">Personals</a>
      <a href="/Student">Student</a>
    </nav>
  </header>

  <slot />
</template>


<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  height: 68px;
  padding: 0 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(
    to right,
    rgba(2,6,23,.95),
    rgba(2,10,40,.85),
    rgba(2,6,23,.95)
  );
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(34,211,238,.35);
  box-shadow: 0 0 40px rgba(34,211,238,.15);
  z-index: 100;
}

/* LOGO */
.logo {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: .08em;
  color: #22d3ee;
  text-transform: uppercase;
  text-shadow:
    0 0 10px rgba(34,211,238,.9),
    0 0 24px rgba(34,211,238,.6);
}

/* MENU */
.nav-right {
  display: flex;
  gap: 36px; /* แยกเมนู ไม่ติด */
}

.nav-right a {
  position: relative;
  font-size: 14px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #c7f9ff;
  text-decoration: none;
  opacity: .85;
  transition: .3s;
}

/* เส้น cyber ใต้เมนู */
.nav-right a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -10px;
  width: 0;
  height: 2px;
  background: linear-gradient(
    to right,
    #22d3ee,
    #38bdf8
  );
  box-shadow: 0 0 12px #22d3ee;
  transition: .3s;
}

.nav-right a:hover {
  opacity: 1;
  color: white;
  text-shadow: 0 0 12px #22d3ee;
}

.nav-right a:hover::after {
  width: 100%;
}
</style>

