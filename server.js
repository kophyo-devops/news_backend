const express = require("express");
const morgan = require("morgan");
const newsRoute = require("./src/routes/news")
const connectMongoDB = require("./src/database/mongodb")
require('dotenv').config();
const { setupSwagger } = require("./src/swagger");
const cors = require("cors");

const app = express();

const data = process.env.NODE_ENV === "production" ? "combine" : "dev"

app.use(morgan(data));
app.use(express.json());
app.use(cors())

setupSwagger(app);

/**
 * @openapi
 * /openapi/v1/health:
 *   get:
 *     summary: Health check endpoint
 *     tags:
 *       - System
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
app.get("/openapi/v1/health", (req, res) => {
    return res.status(200).json({ 
        status: 'ok',
        message: 'News Media API server is good.'
     })
});

app.use("/openapi/v1/news", newsRoute);

async function startServer() {
    await connectMongoDB();

    app.listen(process.env.PORT, () => {
        console.log(`app is running on PORT ${process.env.PORT}`);
        console.log(`Swagger UI: http://localhost:${process.env.PORT}/openapi/v1/api-docs`)
    });
}

startServer();