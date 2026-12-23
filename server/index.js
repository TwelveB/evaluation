const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const db = require('./db.js');
const app = express();

require('dotenv').config();

const secret_key = process.env.SECRET_KEY;

app.use(cors());
app.use(express.json());


//ทดสอบ --start--
app.get('/', async (req, res) => {
    try {
        res.json("IT WORK!");
    } catch (err) {
        res.status(500).json({Error: err})
    }
})

app.get('/check-db', async (req, res) => {
    try {
        const [result] = await db.query('SELECT NOW()');
        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})
//ทดสอบ --end--

//ดึงข้อมูล --start--
app.get('/api/evaluations', async (req, res) => {
    try {
        const [result] = await db.query('SELECT evaluation_id, title FROM evaluations');
        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})

app.get('/api/evaluations/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const [result] = await db.query('SELECT evaluation_id, title FROM evaluations WHERE student_id = ?', id);
        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})

app.get('/api/students', async (req, res) => {
    try {
        const [result] = await db.query('SELECT * FROM students');
        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})
//ดึงข้อมูล --end--

//admin --start--
app.post('/api/admin/addAssessor', async (req, res)=>{
    try {
        const {username, password, first_name, last_name} = req.body;
        const [result] = await db.query('INSERT INTO assessors (username, password, first_name, last_name) VALUES (?,?,?,?)',
            [username, password, first_name, last_name]
        );

        res.json("Added Assessor:"+ result.insertId);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})

app.post('/api/admin/addStudent', async (req, res)=>{
    try {
        const {student_code, password, first_name, last_name} = req.body;
        const [result] = await db.query('INSERT INTO students (student_code, password, first_name, last_name) VALUES (?,?,?,?)',
            [student_code, password, first_name, last_name]
        );

        res.json("Added Student:"+ result.insertId);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})

app.post('/api/admin/addCriteria', async (req, res)=>{
    try {
        const {evaluation_id, title, min_score, max_score} = req.body;
        const [result] = await db.query('INSERT INTO criteria (evaluation_id, title, min_score, max_score) VALUES (?,?,?,?)',
            [evaluation_id, title, min_score, max_score]
        );

        res.json("Added Criteria:"+ result.insertId);
    } catch (err) {
        res.status(500).json({Error: err})
    }
})
//admin --end--

//assessor --start--
app.get('/api/assessor/showEvaluations/:id', async (req, res)=>{
    try {
        const student_id = parseInt(req.params.id);
        const [result] = await db.query(`SELECT evaluation_id, title FROM evaluations WHERE student_id = ?`,
            [student_id]
        );

        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err});
    }
})

app.get('/api/assessor/showEvaluations/:id', async (req, res)=>{
    try {
        const student_id = parseInt(req.params.id);
        const [result] = await db.query(`SELECT evaluation_id, title FROM evaluations WHERE student_id = ?`,
            [student_id]
        );

        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err});
    }
})

app.get('/api/assessor/showCriteria/:id', async (req, res)=>{
    try {
        const evaluation_id = parseInt(req.params.id);
        const [result] = await db.query(`SELECT criterion_id, title, min_score, max_score FROM criteria WHERE evaluation_id = ?`,
            [evaluation_id]
        );
        
        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err});
    }
})

//ระบบให้คะแนน 
app.get('/api/assessor/getScore/:id', async (req, res)=>{
    try {
        const evaluation_id = parseInt(req.params.id);
        const [result] = await db.query(`SELECT c.criterion_id, c.title, c.min_score, c.max_score, s.score FROM criteria c
            LEFT JOIN evaluation_scores s ON s.criterion_id = c.criterion_id AND s.evaluation_id = c.evaluation_id
            WHERE c.evaluation_id = ?`,
            [evaluation_id]
        );
        
        res.json(result);
    } catch (err) {
        res.status(500).json({Error: err});
    }
})

app.put('/api/assessor/updateScore/', async (req, res)=>{
    try {
        const {evaluation_id, scores} = req.body;
        const queryCmd = `INSERT INTO evaluation_scores (criterion_id, score, evaluation_id) VALUES (?,?,?)
        ON DUPLICATE KEY UPDATE score = VALUES(score)`;

        for (let item of scores) {
            await db.query(queryCmd,
                [
                    item.criterion_id,
                    item.score,
                    evaluation_id
                ]
            )
        }

        res.json("Saved Score!");
    } catch (err) {
        res.status(500).json({Error: err});
    }
})
//assessor --end--

//login --start--
app.post('/api/login/student', async (req, res)=>{
    try {
        const {student_code, password} = req.body;
        const queryCmd = `SELECT student_id, student_code FROM students WHERE student_code = ? AND password = ?`;
        const form = [student_code, password];

        const [result] = await db.query(queryCmd, form);
        if (result.length === 0) {
            res.json("รหัสผ่านหรือชื่อผิด");
            return;
        }

        const Token = jwt.sign(result[0], secret_key);
        res.json({
            id: result[0].student_id,
            Token: Token
        });
    } catch (err) {
        res.status(500).json({Error: err + " อาจจะเกิดจากรหัสผ่านหรือชื่อผิด"});
    }
})


app.post('/api/login/admin', async (req, res)=>{
    try {
        const {username, password} = req.body;
        const queryCmd = `SELECT admin_id, username FROM admins WHERE username = ? AND password = ?`;
        const form = [username, password];

        const [result] = await db.query(queryCmd, form);

        if (result.length === 0) {
            res.json("รหัสผ่านหรือชื่อผิด");
            return;
        }

        const Token = jwt.sign(result[0], secret_key);
        res.json({
            Token: Token
        });
    } catch (err) {
        res.status(500).json({Error: err});
    }
})

app.post('/api/login/assessor', async (req, res)=>{
    try {
        const {username, password} = req.body;
        const queryCmd = `SELECT assessor_id, username FROM assessors WHERE username = ? AND password = ?`;
        const form = [username, password];

        const [result] = await db.query(queryCmd, form);

        if (result.length === 0) {
            res.json("รหัสผ่านหรือชื่อผิด");
            return;
        }

        const Token = jwt.sign(result[0], secret_key);
        res.json({
            Token: Token
        });
    } catch (err) {
        res.status(500).json({Error: err + " อาจจะเกิดจากรหัสผ่านหรือชื่อผิด"});
    }
})
//login --end--

// ตรงนี้สำคัญ เอาไว้เปิดรันเว็บฝั่ง server หรือ api 
app.listen(5000, ()=>{
    console.log("server is running");
})