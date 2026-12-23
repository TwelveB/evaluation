import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

function App() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [evaluations, setEvaluations] = useState([]);
  const [form, setForm] = useState({
    evaluation_id: '',
    title: '',
    min_score: '',
    max_score: '',
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/evaluations');
      const list = await res.data;
      setEvaluations(list);
    } catch (err) {
      console.error('Fetch evaluations error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const changeInput = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveData = async () => {
    if (!form.evaluation_id || !form.title.trim()) {
      alert('กรุณาเลือกการประเมินและกรอกชื่อตัวชี้วัด');
      return;
    }

    try {
      const token = localStorage.getItem('assessorToken');
      const res = await axios.post('http://localhost:5000/api/admin/addCriteria', form);

      const data = await res.data;
      console.log('Saved criteria:', data);
    } catch (err) {
      console.error('Save criteria error:', err);
    }
  };

  const changePage = (target) => {
    navigate(target);
  };

  const logout = () => {
    localStorage.removeItem('assessorToken');
    navigate('/');
  };

  return (
    <section id="center">
      <h1>Add Criteria</h1>

      <ul>
        <li>
          title:
          <input
            name="title"
            value={form.title}
            onChange={changeInput}
            type="text"
          />
        </li>
        <li>
          คะแนนขั้นต่ำ:
          <input
            name="min_score"
            value={form.min_score}
            onChange={changeInput}
            type="number"
          />
        </li>
        <li>
          คะแนนสูงสุด:
          <input
            name="max_score"
            value={form.max_score}
            onChange={changeInput}
            type="number"
          />
        </li>
        <li>
          การประเมิน:
          <select
            name="evaluation_id"
            value={form.evaluation_id}
            onChange={changeInput}
          >
            {loading ? (
              <option value="">loading...</option>
            ) : (
              <>
                <option value="">กรุณาเลือกการประเมิน</option>
                {evaluations.map((item) => (
                  <option key={item.evaluation_id} value={item.evaluation_id}>
                    {item.title}
                  </option>
                ))}
              </>
            )}
          </select>
        </li>
      </ul>

      <button type="button" className="counter" onClick={saveData}>
        ยืนยัน
      </button>

      <div style={{ marginTop: '1rem' }}>
        <button type="button" onClick={() => changePage('/admin/AddCriteria')}>
          ไปยังเพิ่มตัวชี้วัด
        </button>
        <button type="button" onClick={() => changePage('/admin/AddAssessor')}>
          เพิ่มผู้ประเมิน
        </button>
        <button type="button" onClick={() => changePage('/admin/AddStudent')}>
          เพิ่มนักเรียน
        </button>
        <button type="button" onClick={logout}>
          ออกจากระบบ
        </button>
      </div>
    </section>
  );
}

export default App;