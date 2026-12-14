const mongoose = require("mongoose");

const columnSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    }
});

const Column = mongoose.model("Column", columnSchema);

module.exports = Column;