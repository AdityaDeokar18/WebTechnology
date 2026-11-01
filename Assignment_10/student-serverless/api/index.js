const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("../models/Student");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
let connectionPromise = null;

async function connectDB(req, res, next) {
    try {
        if (mongoose.connection.readyState !== 1) {
            if (!connectionPromise) {
                connectionPromise = mongoose.connect(process.env.MONGO_URI)
                    .catch((error) => {
                        connectionPromise = null;
                        throw error;
                    });
            }

            await connectionPromise;
        }

        next();
    } catch (error) {
        res.status(500).json({
            message: "Database connection failed",
            error: error.message
        });
    }
}

app.use(connectDB);

// Home route
app.get("/", (req, res) => {
    res.send("Student API Server is Running!");
});

// GET all students
app.get("/api/students", async(req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET student by ID
app.get("/api/students/:id", async(req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);
    } catch (error) {
        res.status(400).json({ message: "Invalid student ID" });
    }
});

// POST new student
app.post("/api/students", async(req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student added successfully",
            student: savedStudent
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT update student
app.put("/api/students/:id", async(req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body, {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully",
            student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE student
app.delete("/api/students/:id", async(req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: "Invalid student ID" });
    }
});

// Local development server
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// Export Express app for Vercel serverless deployment
module.exports = app;