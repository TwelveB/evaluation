
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import axios from 'axios';

import './App.css'

function App() {
  const navigate = useNavigate();
  const [CurrentData, setCurrentData] = useState([]);
  const [scores, setScores] = useState({});
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get( `http://localhost:5000/api/assessor/getScore/${id}`);

      const data = await res.data;

      const initialScores = {};

      data.forEach((item) => {
        if (item.score !== null && item.score !== undefined) {
          initialScores[item.criterion_id] = item.score; //แยกคะแนนไปเก็บในอีกตัวแปร
          //ไม่ต้องเข้าใจมาก จำให้ได้ก็พอ
        }
      });

      setCurrentData(data); //เซฟข้อมูล
      setScores(initialScores); //เซฟคะแนน

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const saveData = async () => {
    const Payload = CurrentData.map(item => ({ //เซฟคะแนนแต้ละส่วนพร้อมนำส่งไปบันทึกที่เซิฟเวอร์
      criterion_id: item.criterion_id,
      score: scores[item.criterion_id]
    }));

    try {
      const res = await axios.put(
        `http://localhost:5000/api/assessor/updateScore/`,
        {
            evaluation_id: id,
            scores: Payload
        }
      );

      const data = await res.data;
      console.log(data);

    } catch (err) {
      console.log(err);
    }
  };

  const ChangeInput = (value, id) => {
    setScores({
      ...scores,
      [id]: value
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <section id="center">
        <button type="button" onClick={() => navigate(-1)}>ย้อนกลับ</button>


        <div>
          <h1>Evaluate</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>

        <div>
          <ul>
            {loading ? (
              <li>loading...</li>
            ) : (
              CurrentData.map(item => ( //ลูปค่าใน CurrentData หรือข้อมูลที่เราดึงมา
                <li key={item.criterion_id}>
                  {item.title}: 
                  <input
                    value={scores[item.criterion_id] ?? ''} //ดึงคะแนนมาแสดง
                    onChange={(e) =>
                      ChangeInput(e.target.value, item.criterion_id) //นำฟังก์ชั่นส่วนที่เปลีย่นคะแนนมาใส่
                    }
                    type="number"
                  />

                  {scores[item.criterion_id]}
                </li>
              ))
            )}
          </ul>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => saveData()}
        >
          Save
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
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
