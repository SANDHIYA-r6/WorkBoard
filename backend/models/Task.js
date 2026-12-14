const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    priority: {
        type: String,
        enum: ["High", "Medium", "Low"],
        default: "Medium"
    }
    ,
    status: {
    type: String,
    default: "To Do"
}
});



const Task = mongoose.model("Task", taskSchema);

module.exports = Task;