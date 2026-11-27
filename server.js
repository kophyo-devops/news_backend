const express = require("express");
const morgan = require("morgan");
const newsRoute = require("./src/routes/news")
const connectMongoDB = require("./src/database/mongodb")
require('dotenv').config();

const app = express();

const data = process.env.NODE_ENV === "production" ? "combine" : "dev"

app.use(morgan(data));
app.use(express.json());

app.get("/", (req, res) => {
    return res.status(200).json({ message: 'hello mern stack' })
});

app.use("/openapi/v1/news", newsRoute);

async function startServer() {
    await connectMongoDB();

    app.listen(process.env.PORT, () => {
        console.log(`app is running on PORT ${process.env.PORT}`);
    
    });
}

startServer();