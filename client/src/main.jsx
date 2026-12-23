import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AddStudent from './AddStudent.jsx'
import AddAssessor from './AddAssessor.jsx'
import AddCriteria from './AddCriteria.jsx'
import StudentList from './studentList.jsx'
import EvaluateList from './EvaluateList.jsx'
import Evaluate from './Evaluate.jsx'
import EvaluateListStudent from './EvaluateListStudent.jsx'
import ShowScore from './ShowScore.jsx'
import LoginAdmin from './LoginAdmin.jsx'
import LoginAssessor from './LoginAssessor.jsx'
import LoginStudent from './LoginStudent.jsx'

// Keep the existing URL map intact.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
        <Route path="/" element={<App />} />

        <Route path="/admin/AddStudent" element={<AddStudent />} />
        <Route path="/admin/AddAssessor" element={<AddAssessor />} />
        <Route path="/admin/AddCriteria" element={<AddCriteria />} />
        
        <Route path="/student/EvaluateListStudent/:id" element={<EvaluateListStudent />} />
        <Route path="/student/ShowScore/:id" element={<ShowScore />} />
        <Route path="/login/admin" element={<LoginAdmin />} />
        <Route path="/login/assessor" element={<LoginAssessor />} />
        <Route path="/login/student" element={<LoginStudent />} />
        <Route path="/StudentList/" element={<StudentList />} />
        <Route path="/EvaluateList/:id" element={<EvaluateList />} />
        <Route path="/Evaluate/:id" element={<Evaluate />} />
    </Routes>
  </BrowserRouter>,
)
