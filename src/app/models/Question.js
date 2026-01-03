const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const questionSchema = new Schema(
  {
    id_course: { type: mongoose.Schema.Types.ObjectId, ref: "Courses" },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    option: { type: Array, required: true },
  },
  {
    timestamps: true,
    collection: "question",
  }
);
module.exports = mongoose.model("question", questionSchema);
