import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const navigate = useNavigate();
  const [Form, setForm] = useState({
    student_code: "",
    password: "",
    first_name: "",
    last_name: ""
  }); //เซฟข้อมูลต่างๆ
  const saveData = async () => {
    try {
      const res = await axios.post(`http://localhost:5000/api/admin/addStudent`,Form);

      const data = await res.data;
      console.log(data);
    } catch (err) {
      console.log(err);
    } finally {
      console.log(Form);
    }
 }

 const changePage = (target) => {
  navigate(target);
 }
  const ChangeInput = (e) =>{
    const target = e.target;  
    setForm({...Form, [target.name]: target.value});
    console.log(Form);
  }

    const logout = () => {
    localStorage.removeItem('assessorToken');
    navigate('/');
  };

  return (
    <>
      <section id="center">
        <div>
          <h1>Add Student</h1>
          <p>
           
          </p>
        </div>

        <ul>
            <li>รหัสนักเรียน:<input
              name="student_code" //ต้องให้ชื่อตรงกับใน Form
              value={Form.student_code} 
              onChange={(e)=> ChangeInput(e)}
              type="text">
            </input>
            </li>
            <li>รหัส:
            <input
              name="password"
              value={Form.password} 
              onChange={(e)=> ChangeInput(e)}
              type="text">
            </input>
            </li>
            <li>ชื่อ:
            <input
              name="first_name"
              value={Form.first_name} 
              onChange={(e)=> ChangeInput(e)}
              type="text">
            </input>
            </li>
             <li>สกุล:
            <input
              name="last_name"
              value={Form.last_name} 
              onChange={(e)=> ChangeInput(e)}
              type="text">
            </input>
            </li>
        </ul>

        <button
          type="button"
          className="counter"
          onClick={() => saveData()}
        >
          ยืนยัน
        </button>
      </section>
             <button
            type="button"
            className="counter"
            onClick={() => changePage('/admin/AddCriteria')}
          >
          ไปยังเพิ่มตัวชี้วัด
        </button>
        <button
            type="button"
            className="counter"
            onClick={() => changePage('/admin/AddAssessor')}
          >
            เพิ่มผู้ประเมิน
        </button>
         <button
            type="button"
            className="counter"
            onClick={() => changePage('/admin/AddStudent')}
          >
          เพิ่มนักเรียน
        </button>
        <button type="button" onClick={logout}>
          ออกจากระบบ
        </button>
      <div className="ticks"></div>


      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
