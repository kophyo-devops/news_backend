const express = require("express");
const { body } = require("express-validator");
const NewsController = require("../controllers/NewsController");
const HandleValidationRequest = require("../validations/HandleValidationRequest")

const router = express.Router();

router.get("/", NewsController.index);

router.post("/", [
    body('title').notEmpty(),
    body('description').notEmpty(),
    body('author').notEmpty(),
    body('type').notEmpty(),
], HandleValidationRequest ,NewsController.store);

router.patch("/:id", NewsController.update);
router.get("/:id", NewsController.show);
router.delete("/:id", NewsController.destory);
module.exports = router;