const mongoose = require("mongoose");
require('dotenv').config();

async function connectMongoDB() {
    try {
        await mongoose.connect(
            `mongodb://${process.env.MONGO_HOST}:${process.env.MONGO_PORT}`,
            {
                user: process.env.MONGO_USERNAME,
                pass: process.env.MONGO_PASSWORD,
                dbName: process.env.MONGO_DATABASE,
                authSource: process.env.MONGO_AUTH_SOURCE,
            }
        );
        
        console.log("MongoDB connected successfully");

        
    } catch (error) {
        console.error("MongoDB connection failed => [error message] :", error.errorResponse.errmsg);
        process.exit(1);
    }
}

module.exports = connectMongoDB;