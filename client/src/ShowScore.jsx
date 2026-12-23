import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './App.css';

function App() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentData, setCurrentData] = useState([]);
  const [scores, setScores] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/assessor/getScore/${id}`);
      const raw = await res.data;
      const list = Array.isArray(raw) ? raw : raw?.data ?? [];

      const initialScores = {};
      list.forEach((item) => {
        if (item.score !== null && item.score !== undefined) {
          initialScores[item.criterion_id] = item.score;
        }
      });

      setCurrentData(list);
      setScores(initialScores);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const changeInput = (value, criterionId) => {
    setScores((prev) => ({
      ...prev,
      [criterionId]: value === '' ? '' : Number(value),
    }));
  };

  const saveData = async () => {
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:5000/api/assessor/saveScore/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          evaluation_id: id,
          scores,
        }),
      });

      const result = await res.json();
      console.log('Saved:', result);
    } catch (err) {
      console.error('Save error:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="center">
      <button type="button" onClick={() => navigate(-1)}>ย้อนกลับ</button>
      <h1>Evaluate</h1>

      <div>
        <ul>
          {loading ? (
            <li>loading...</li>
          ) : (
            currentData.map((item) => (
              <li key={item.criterion_id}>
                <span>{item.title}: </span>
                <input
                  type="number"
                  min={item.min_score ?? 0}
                  max={item.max_score ?? 100}
                  value={scores[item.criterion_id] ?? ''}
                  onChange={(e) => changeInput(e.target.value, item.criterion_id)}
                />
              </li>
            ))
          )}
        </ul>
      </div>

      <button
        type="button"
        className="counter"
        onClick={saveData}
        disabled={saving}
      >
        {saving ? 'Saving...' : 'Save'}
      </button>
    </section>
  );
}

export default App;
