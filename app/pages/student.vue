<script setup>
import { ref, onMounted } from 'vue'
import { useRuntimeConfig } from '#imports'

const config = useRuntimeConfig()
const API_URL = `${config.public.apiURL}/students`

/* ===== STATE ===== */
const students = ref([])
const isEdit = ref(false)

/* เก็บ student_id เดิมไว้ใช้ PUT / DELETE */
const editingId = ref(null)

const form = ref({
  student_id: '',
  full_name: '',
  class_year: '',
  phone: ''
})

/* ===== LOAD DATA ===== */
const fetchStudents = async () => {
  const res = await fetch(API_URL)
  const json = await res.json()
  students.value = json.data || []
}

/* ===== ADD / UPDATE ===== */
const submitForm = async () => {
  if (!form.value.student_id) return

  const method = isEdit.value ? 'PUT' : 'POST'
  const url = isEdit.value
    ? `${API_URL}/${editingId.value}`
    : API_URL

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form.value)
  })

  resetForm()
  fetchStudents()
}

/* ===== EDIT ===== */
const editStudent = (s) => {
  editingId.value = s.student_id
  form.value = {
    student_id: s.student_id,
    full_name: s.full_name,
    class_year: s.class_year,
    phone: s.phone
  }
  isEdit.value = true
}

/* ===== DELETE ===== */
const deleteStudent = async (student_id) => {
  if (!confirm('ยืนยันการลบข้อมูลนักเรียน')) return
  await fetch(`${API_URL}/${student_id}`, { method: 'DELETE' })
  fetchStudents()
}

/* ===== RESET ===== */
const resetForm = () => {
  form.value = {
    student_id: '',
    full_name: '',
    class_year: '',
    phone: ''
  }
  editingId.value = null
  isEdit.value = false
}

onMounted(fetchStudents)
</script>

<template>
  <section class="student-page">
    <h1 class="title">STUDENT INFORMATION</h1>

    <!-- ===== FORM ===== -->
    <div class="cyber-card">
      <button class="btn add" @click="resetForm">
        ➕ เพิ่มข้อมูล
      </button>

      <form class="form" @submit.prevent="submitForm">
        <!-- ❗ ห้ามแก้ student_id ตอน edit -->
        <input
          v-model="form.student_id"
          placeholder="รหัสนักศึกษา"
          :disabled="isEdit"
        />

        <input v-model="form.full_name" placeholder="ชื่อ - สกุล" />
        <input v-model="form.class_year" placeholder="ชั้น - ปี" />
        <input v-model="form.phone" placeholder="เบอร์โทรศัพท์" />

        <div class="form-actions">
          <button class="btn save" type="submit">
            {{ isEdit ? 'แก้ไขข้อมูล' : 'บันทึกข้อมูล' }}
          </button>
        </div>
      </form>
    </div>

    <!-- ===== TABLE ===== -->
    <div class="table">
      <div class="row header">
        <div>รหัสนักศึกษา</div>
        <div>ชื่อ-สกุล</div>
        <div>ชั้น-ปี</div>
        <div>เบอร์โทร</div>
        <div>จัดการ</div>
      </div>

      <div
        class="row"
        v-for="s in students"
        :key="s.student_id"
      >
        <div>{{ s.student_id }}</div>
        <div>{{ s.full_name }}</div>
        <div>{{ s.class_year }}</div>
        <div>{{ s.phone }}</div>
        <div class="actions">
          <button class="btn edit" @click="editStudent(s)">✏️</button>
          <button class="btn delete" @click="deleteStudent(s.student_id)">🗑</button>
        </div>
      </div>
    </div>
  </section>
</template>


<style scoped>
  /* ===== CYBER BACKGROUND ===== */
.student-page {
  min-height: 100vh;
  padding: 120px 6%;
  background:
    radial-gradient(circle at top, #0fffd420, transparent 40%),
    linear-gradient(180deg, #020617, #020617);
  color: #e5ffff;
}

/* ===== TITLE ===== */
.title {
  text-align: center;
  font-size: 3.2rem;
  letter-spacing: 3px;
  color: #14f1d9;
  margin-bottom: 80px;
  text-shadow:
    0 0 20px #14f1d9,
    0 0 40px #14f1d980;
}

/* ===== CARD ===== */
.cyber-card {
  position: relative;
  max-width: 1000px;
  margin: 0 auto 80px;
  padding: 48px 40px 40px;
  background:
    linear-gradient(180deg, rgba(10,30,40,.95), rgba(2,6,23,.98));
  border: 1px solid rgba(20,255,200,.4);
  box-shadow:
    0 0 40px rgba(20,255,200,.35),
    inset 0 0 30px rgba(20,255,200,.15);
  overflow: hidden;
}

/* Scanline */
.cyber-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(
      to bottom,
      transparent 0px,
      rgba(20,255,200,.05) 1px,
      transparent 3px
    );
  pointer-events: none;
}

/* ===== ADD BUTTON ===== */
.add {
  position: absolute;
  top: -26px;
  right: 28px;
  background: linear-gradient(135deg, #00ff9c, #14f1d9);
  color: #022;
  padding: 12px 22px;
  font-weight: 900;
  letter-spacing: 1px;
  border-radius: 6px;
  box-shadow: 0 0 25px #00ff9c;
}

/* ===== FORM ===== */
.form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px,1fr));
  gap: 22px;
}

/* ===== INPUT ===== */
.form input {
  position: relative;
  padding: 16px;
  background: rgba(2,6,23,.9);
  border: 1px solid rgba(20,255,200,.4);
  color: #e5ffff;
  font-size: 1rem;
  transition: .3s;
  box-shadow: inset 0 0 10px rgba(20,255,200,.15);
}

/* Focus glow */
.form input:focus {
  outline: none;
  border-color: #14f1d9;
  box-shadow:
    0 0 20px #14f1d9,
    inset 0 0 10px rgba(20,255,200,.4);
}

/* Disabled = Locked */
.form input:disabled {
  opacity: .6;
  cursor: not-allowed;
  border-color: #ff4d4d;
  box-shadow: inset 0 0 15px rgba(255,80,80,.4);
}

/* ===== FORM ACTION ===== */
.form-actions {
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

/* ===== BUTTON ===== */
.btn {
  padding: 12px 28px;
  border: none;
  cursor: pointer;
  font-weight: 900;
  letter-spacing: 1px;
  position: relative;
  overflow: hidden;
  transition: .3s;
}

.save {
  background: linear-gradient(135deg, #14f1d9, #00ff9c);
  color: #022;
  box-shadow: 0 0 30px #14f1d9;
}

/* energy bar */
.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(255,255,255,.5),
    transparent
  );
  transform: translateX(-100%);
  transition: .4s;
}

.btn:hover::before {
  transform: translateX(100%);
}

.btn:hover {
  transform: scale(1.08);
}

/* ===== TABLE ===== */
/* ===== TABLE ===== */
.table {
  max-width: 1200px;
  margin: 80px auto 0;
}

/* ===== ROW ===== */
.row {
  display: grid;
  grid-template-columns: 1.2fr 2.5fr 1fr 1.4fr auto;
  padding: 28px 20px; /* ทำให้แถวสูงขึ้น */
  align-items: center; /* จัดกลางแนวตั้ง */
  border-bottom: 1px solid rgba(20,255,200,.25);
  font-size: 1.05rem;
  letter-spacing: 1px; /* เว้นระยะตัวอักษร */
}

/* ===== HEADER ===== */
.header {
  background: linear-gradient(
    90deg,
    rgba(20,255,200,.25),
    rgba(20,255,200,.1)
  );
  font-weight: 800;
  text-align: center;
  color: #14f1d9;
  letter-spacing: 2px;
  text-shadow: 0 0 12px #14f1d9;
}

/* ===== CELL TEXT ALIGN ===== */
.row > div {
  display: flex;
  align-items: center;
}

/* จัดข้อความกลางบางคอลัมน์ */
.row > div:nth-child(1),
.row > div:nth-child(3),
.row > div:nth-child(4) {
  justify-content: center;
}

/* ชื่อ-สกุล ชิดซ้าย ดูอ่านง่าย */
.row > div:nth-child(2) {
  justify-content: flex-start;
}

/* ===== ACTIONS ===== */
.actions {
  display: flex;
  justify-content: center;
  gap: 14px;
}

/* ===== BUTTON SIZE ===== */
.edit,
.delete {
  padding: 12px 18px;
  font-size: 1.1rem;
}

/* ===== ACTIONS ===== */
.actions {
  display: flex;
  gap: 10px;
}

.edit {
  background: #ffb703;
  box-shadow: 0 0 15px #ffb703;
}

.delete {
  background: #ff4d4d;
  color: white;
  box-shadow: 0 0 15px #ff4d4d;
}

</style>