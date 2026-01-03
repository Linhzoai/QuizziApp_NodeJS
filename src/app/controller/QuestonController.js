const Question = require("../models/Question");
class QuestionController {
  async show(req, res) {
    const id = req.params.id;
    const questions = await Question.find({ id_course: id }).lean();
    res.render("question/list-question", { questions});
  }
  add(req, res) {
    const id = req.params.id;
    res.render("question/add-question", { id });
  }
  async store(req, res) {
    const { question, option1, option2, option3, option4, answer } = req.body;
    const option = [option1, option2, option3, option4];
    const data = {
      id_course: req.params.id,
      question,
      option,
      answer,
    };
    const newquestion = new Question(data);
    try {
      await newquestion.save();
      res.redirect(`/question/${req.params.id}/list`);
    } catch (err) {
      console.log(err);
    }
  }
  // [DELETE] /question/:id/delete/:questionId
  async destroy(req, res) {
    const id = req.params.id;
    const questionId = req.params.questionId;
    try {
      await Question.findByIdAndDelete(questionId);
      res.redirect(`/question/${id}/list`);
    } catch (err) {
      console.log(err);
    }
  }
  async update(req,res){
    const id = req.params.id;
    const question = await Question.findById(id).lean();
    res.render("question/update-question", { question,id });
  }
  async updatePut(req,res){
    const id = req.params.id;
    const data = req.body;
    const dataForm = {
      question: data.question,
      option: [data.option1, data.option2, data.option3, data.option4],
      answer: data.answer,
    }
    try {
      const  idcourse = await Question.findByIdAndUpdate(id, dataForm, {select: "id_course"});
      res.redirect(`/question/${idcourse.id_course}/list`);
    } catch (err) {
      console.log(err);
    }
  }
  async play(req,res){
    const id = req.params.id;
    const data = await Question.find({id_course: id}).lean();
    res.render("question/play", {data});
  }
  async addMultiple(req,res){
    const id = req.params.id;
    const questions_data = JSON.parse(JSON.parse(req.body.questions_data));
    try {
      for (const item of questions_data) {
        const newquestion = new Question({
          id_course: id,
          question: item.question,
          option: item.options,
          answer: item.answer,
        });
        await newquestion.save();
      }
      res.redirect(`/question/${id}/list`);
    } catch (err) {
      console.log(err);
    }
  }
}
module.exports = new QuestionController();
