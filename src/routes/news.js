const express = require("express");
const { body } = require("express-validator");
const NewsController = require("../controllers/NewsController");
const HandleValidationRequest = require("../validations/HandleValidationRequest");

const router = express.Router();

/**
 * @openapi
 * /openapi/v1/news:
 *   get:
 *     summary: Get all news items
 *     tags:
 *       - News
 *     responses:
 *       200:
 *         description: List of news items
 */
router.get("/", NewsController.index);

/**
 * @openapi
 * /openapi/v1/news:
 *   post:
 *     summary: Create a new news item
 *     tags:
 *       - News
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - author
 *               - type
 *             properties:
 *               title:
 *                 type: string
 *                 example: Breaking News Title
 *               description:
 *                 type: string
 *                 example: Detailed news content
 *               author:
 *                 type: string
 *                 example: Ko Phyo
 *               type:
 *                 type: string
 *                 example: general
 *     responses:
 *       201:
 *         description: News created successfully
 *       422:
 *         description: Validation failed
 */
router.post(
  "/",
  [
    body("title").notEmpty(),
    body("description").notEmpty(),
    body("author").notEmpty(),
    body("type").notEmpty(),
  ],
  HandleValidationRequest,
  NewsController.store
);

/**
 * @openapi
 * /openapi/v1/news/{id}:
 *   patch:
 *     summary: Update a news item by ID
 *     tags:
 *       - News
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               author:
 *                 type: string
 *               type:
 *                 type: string
 *     responses:
 *       200:
 *         description: News updated successfully
 *       404:
 *         description: News not found
 */
router.patch("/:id", NewsController.update);

/**
 * @openapi
 * /openapi/v1/news/{id}:
 *   get:
 *     summary: Get a single news item by ID
 *     tags:
 *       - News
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: News detail
 *       404:
 *         description: News not found
 */
router.get("/:id", NewsController.show);

/**
 * @openapi
 * /openapi/v1/news/{id}:
 *   delete:
 *     summary: Delete a news item by ID
 *     tags:
 *       - News
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: News deleted successfully
 *       404:
 *         description: News not found
 */
router.delete("/:id", NewsController.destory); // Controller method name အတိုင်း ထားထားပါတယ်

module.exports = router;