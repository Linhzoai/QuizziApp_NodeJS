const siteRouter = require("./site");
const coursesRouter = require("./courses");
const questionRouter = require("./question");
function router(app) {
  app.use("/courses", coursesRouter);
  app.use("/question", questionRouter);
  app.use("/", siteRouter);
}
module.exports = router;
