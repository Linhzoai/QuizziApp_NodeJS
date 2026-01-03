const questionController = require("../app/controller/QuestonController");
const express = require("express");
const router = express.Router();

router.get("/:id/add", questionController.add);
router.post("/:id/add", questionController.store);
router.get("/:id/list", questionController.show);
router.delete("/:id/delete/:questionId", questionController.destroy);
router.get("/:id/update", questionController.update);
router.put("/:id/update", questionController.updatePut);
router.get("/:id/play", questionController.play);
router.post("/:id/add-multiple", questionController.addMultiple);
module.exports = router;