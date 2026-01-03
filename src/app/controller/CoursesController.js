
const Course = require("../models/Courses");
class CoursesController {
  async show(req, res) {
    try {
      const course = await Course.findOne({ slug: req.params.slug });
      res.render("courses/chitiet", { course });
    } catch (err) {
      console.log(err);
      res.status(404).render("404");
    }
  }
  async index(req, res, next) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 6;
      Promise.all([Course.find().skip((page-1)*limit).limit(limit).lean(), Course.countDocuments()])
      .then(([listCourse, total])=>{
        res.render("courses/danhsach", { listCourse, total, limit });
      })
      .catch((err)=>{
        console.log(err);
        res.status(500).render("404");
      })
    } catch (err) {
      console.log(err);
      res.status(500).render("404");
    }
  }
}
module.exports = new CoursesController();
