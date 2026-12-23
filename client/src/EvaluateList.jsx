import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';

import './App.css'

function App() {
  const navigate = useNavigate();
  const [CurrentData, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const {id} = useParams();

  const FetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/evaluations/${id}`);

      const data = await res.data;
      setData(data);
    } catch (err) {
      console.log(err);
    } finally {
      console.log(CurrentData);
        setLoading(false);
    }
 }

 useEffect(()=>{
    FetchData();
 },[])

 const changePage = (target) => {
  navigate(target);
 }

 const Logout = () => {
    localStorage.removeItem("assessorToken");
    navigate('/login/assessor');
 }

  return (
    <>
      <section id="center">
        <button type="button" onClick={() => navigate(-1)}>ย้อนกลับ</button>
        <div>
          <h1>Add Student</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>

        <ul>
            {loading ? (
                <li>loading...</li>
            ) :(
                CurrentData.map(item =>(
                    <li key={item.evaluation_id}>{item.title}
                    <button
                        type="button"
                        className="counter"
                        onClick={() => changePage(`/Evaluate/${item.evaluation_id}`)}
                    >
                    go EvaluateList
                    </button>
                    </li>
                ))
            )}
        </ul>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
        <button
            type="button"
            className="counter"
            onClick={() => changePage(-1)}
          >
          ย้อนกลับ
        </button>
        <button
            type="button"
            className="counter"
            onClick={() => Logout()}
          >
          Logout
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
