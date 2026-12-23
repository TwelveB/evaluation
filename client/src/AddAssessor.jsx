import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import './App.css'

function App() {
  const navigate = useNavigate();
  const [Form, setForm] = useState({
    username: "",
    password: "",
    first_name: "",
    last_name: ""
  });
  const saveData = async () => {
    try {
      const res = await axios.post(`http://localhost:5000/api/admin/addAssessor`,Form);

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

  const Logout = () => {
    localStorage.removeItem("assessorToken");
    navigate("/");
 }
  const ChangeInput = (e) =>{
    const target = e.target;  
    setForm({...Form, [target.name]: target.value});
    console.log(Form);
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Add Assessor</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>

        <ul>
            <li>ชื่อ user:<input
              name="username"
              value={Form.username} 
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

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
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

          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
