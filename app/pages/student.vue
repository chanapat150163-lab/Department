<script setup>
import { ref, onMounted } from 'vue'

/* ===== FORM STATE ===== */
const form = ref({
  student_id: '',
  fullname: '',
  class_year: '',
  phone: ''
})

/* ===== STUDENT DATA ===== */
const students = ref([])

/* ===== API URL (เปลี่ยนเป็น backend จริงภายหลังได้) ===== */
const API_URL = 'http://localhost:3000/students'

/* ===== LOAD DATA ===== */
const fetchStudents = async () => {
  try {
    const res = await fetch(API_URL)
    students.value = await res.json()
  } catch (e) {
    console.error(e)
  }
}

/* ===== SUBMIT FORM ===== */
const submitForm = async () => {
  if (!form.value.student_id || !form.value.fullname) return

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })

    form.value = {
      student_id: '',
      fullname: '',
      class_year: '',
      phone: ''
    }

    fetchStudents()
  } catch (e) {
    console.error(e)
  }
}

onMounted(fetchStudents)
</script>

<template>
  <section class="student-page">
    <div class="hud-frame"></div>

    <h1 class="title">STUDENT INFORMATION</h1>
    <p class="subtitle">Cyber Technology & Data Management</p>

    <!-- ===== FORM ===== -->
    <form class="form" @submit.prevent="submitForm">
      <input v-model="form.student_id" placeholder="รหัสนักศึกษา" />
      <input v-model="form.fullname" placeholder="ชื่อ - สกุล" />
      <input v-model="form.class_year" placeholder="ชั้น - ปี" />
      <input v-model="form.phone" placeholder="เบอร์โทรศัพท์" />

      <button type="submit" class="cyber-btn">บันทึกข้อมูล</button>
    </form>

    <!-- ===== TABLE ===== -->
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รหัสนักศึกษา</th>
            <th>ชื่อ - สกุล</th>
            <th>ชั้น - ปี</th>
            <th>เบอร์โทรศัพท์</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(s, i) in students" :key="i">
            <td>{{ s.student_id }}</td>
            <td>{{ s.fullname }}</td>
            <td>{{ s.class_year }}</td>
            <td>{{ s.phone }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.student-page {
  min-height: 100vh;
  padding: 120px 6% 80px;
  background: radial-gradient(circle at top, #0f172a, #020617 75%);
  position: relative;
  color: #e5ffff;
}

/* HUD */
.hud-frame {
  position: absolute;
  inset: 32px;
  border: 2px solid rgba(20,255,200,.35);
  box-shadow: 0 0 28px rgba(20,255,200,.35);
  pointer-events: none;
}

/* TITLE */
.title {
  text-align: center;
  font-family: 'Cyber2077', system-ui;
  font-size: 3.2rem;
  letter-spacing: 6px;
  color: #14f1d9;
  text-shadow: 0 0 30px rgba(20,255,200,.8);
}

.subtitle {
  text-align: center;
  margin-bottom: 64px;
  color: #7df9e9;
  letter-spacing: 2px;
}

/* FORM */
.form {
  max-width: 900px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  margin-bottom: 64px;
}

.form input {
  padding: 14px;
  background: rgba(2,6,23,.8);
  border: 1px solid rgba(20,255,200,.45);
  color: #e5ffff;
  outline: none;
}

.form input::placeholder {
  color: #7df9e9;
}

.cyber-btn {
  grid-column: 1 / -1;
  padding: 16px;
  background: transparent;
  border: 2px solid #14f1d9;
  color: #14f1d9;
  font-weight: 900;
  letter-spacing: 1px;
  box-shadow: 0 0 22px rgba(20,255,200,.6);
  transition: .3s;
}

.cyber-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 48px #14f1d9;
}

/* TABLE */
.table-wrap {
  max-width: 1100px;
  margin: auto;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: rgba(20,255,200,.15);
}

th, td {
  padding: 14px;
  border-bottom: 1px solid rgba(20,255,200,.25);
  text-align: center;
}

tbody tr:hover {
  background: rgba(20,255,200,.08);
}
</style>
