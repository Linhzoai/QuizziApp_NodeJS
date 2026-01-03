const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const CoursesSchema = new Schema({
    name: {type: String, required: true},
    slug: {type: String, required: true},
    desc: {type: String},
    thumb: {type: String},
    totalQuestions: {type: Number, default: 0},
    difficulty: {type: String, enum: ["easy", "medium", "hard"], default: "easy"},
    tags: {type: Array, default: []},
    isPublic: {type: Boolean, default: true},
},{
    timestamps: true,
    collection: "Courses"
})

module.exports = mongoose.model("Courses", CoursesSchema);