const CoursesController = require("../app/controller/CoursesController");
const express = require("express");
const router = express.Router();

router.get("/:slug", CoursesController.show);
router.get('/', CoursesController.index);

module.exports = router;
