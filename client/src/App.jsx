import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'


function App() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  const changePage = (target) => { //ฟังก์ชั่นไปยังหน้าต่างๆ
    navigate(target)
  }

  return (
    <section className="welcome-panel" aria-labelledby="welcome-title">

      <div className="welcome-copy">
        <span className="eyebrow">EVALUATION</span>
        <h1 id="welcome-title">ยินดีต้อนรับ</h1>
        <p>หน้าเลือกบทบาท</p>
      </div>

      <div className="role-grid">
        {/* ปุ่มหลักๆ ที่ใช้คือ onClick={()=> ชื่อฟังก์ชั่น() } ต้องมีเพราะเอาไว้ใช้เรียกใช้งานฟังก์ชั่นต่างๆ ตอนกด*/}
        <button className="role-card" onClick={() => changePage("/login/admin")}>
          <strong>login as admin</strong>
        </button>
        <button className="role-card" onClick={() => changePage("/login/assessor")}>
          <strong>login as assessor</strong>
        </button>
        <button  onClick={() => changePage("/login/student")}>
          <strong>login as student</strong>
        </button>
      </div>
    </section>
  )
}

export default App
