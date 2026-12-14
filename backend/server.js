const express = require("express");
const cors = require("cors");
const app = express();




require("dotenv").config();
const mongoose = require("mongoose");

const Task = require("./models/Task");
const Column = require("./models/Column");

app.use(express.json());
app.use(cors());

app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post("/tasks", async (req, res) => {
    try {
        const newTask = new Task(req.body);
        const savedTask = await newTask.save();

        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.delete("/tasks/:id", async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        if (!deletedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put("/tasks/:id", async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.get("/columns", async (req, res) => {
    try {
        let columns = await Column.find();

        if (columns.length === 0) {
            columns = await Column.insertMany([
                { name: "To Do" },
                { name: "In Progress" },
                { name: "Done" }
            ]);
        }

        res.json(columns);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post("/columns", async (req, res) => {
    try {
        const newColumn = new Column({
            name: req.body.name
        });

        const savedColumn = await newColumn.save();
        res.status(201).json(savedColumn);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

        app.listen(5000, () => {
            console.log("Server is running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });