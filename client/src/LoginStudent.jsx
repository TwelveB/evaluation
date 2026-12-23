import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import './App.css'

function App() {
  const navigate = useNavigate();
  const [Status, setStatus] = useState("");
  const [Form, setForm] = useState({
    student_code: "",
    password: "",
  });
  const Login = async () => {
    try {
      const res = await axios.post(`http://localhost:5000/api/login/student`,Form);

      const data = await res.data;
      localStorage.setItem("studentToken", data.Token);
      localStorage.setItem("id", data.id);
      console.log(data);
    } catch (err) {
      console.log(err);
    } finally {
      console.log(Form);

      if (!localStorage.getItem("studentToken")) {
        setStatus("สถานะ: ไม่พบข้อมูลของผู้ใช้โปรดลองใหม่อีกครั้ง");
        return 
      }else {
        console.log(localStorage.getItem("studentToken"));
        navigate(`/student/EvaluateListStudent/${localStorage.getItem("id")}`);
      }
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

  return (
    <>
      <section id="center">
        <button type="button" onClick={() => navigate(-1)}>ย้อนกลับ</button>
        <div>
          <h1>Login Student</h1>
          <p>
            <strong>{Status}</strong>
          </p>
        </div>

        <ul>
            <li>ชื่อ:<input
              name="student_code"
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
        </ul>

        <button
          type="button"
          className="counter"
          onClick={() => Login()}
        >
          Login
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">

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
