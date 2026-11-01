const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: "Aditya", course: "Computer Engineering", age: 20 },
    { id: 2, name: "Rahul", course: "IT", age: 21 },
    { id: 3, name: "Priya", course: "Computer Science", age: 19 }
];

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student REST API Server");
});

// GET - Display all students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// GET - Display student by ID
app.get("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === parseInt(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// POST - Add new student
app.post("/api/students", (req, res) => {
    const { name, course, age } = req.body;

    if (!name || !course || age === undefined) {
        return res.status(400).json({
            message: "Name, course and age are required"
        });
    }

    const student = {
        id: students.length ?
            Math.max(...students.map(s => s.id)) + 1 :
            1,
        name,
        course,
        age: Number(age)
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

// PUT - Update student
app.put("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === parseInt(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, course, age } = req.body;

    if (!name || !course || age === undefined) {
        return res.status(400).json({
            message: "Name, course and age are required"
        });
    }

    student.name = name;
    student.course = course;
    student.age = Number(age);

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE - Remove student
app.delete("/api/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});