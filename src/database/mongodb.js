const mongoose = require("mongoose");
const { getMongoSecrets } = require("../config/vault");
require('dotenv').config();


async function connectMongoDB() {
    // try {
    //     await mongoose.connect(
    //         `mongodb://${process.env.MONGO_HOST}:${process.env.MONGO_PORT}`,
    //         {
    //             user: process.env.MONGO_USERNAME,
    //             pass: process.env.MONGO_PASSWORD,
    //             dbName: process.env.MONGO_DATABASE,
    //             authSource: process.env.MONGO_AUTH_SOURCE,
    //         }
    //     );
        
    //     console.log("MongoDB connected successfully");

        
    // } catch (error) {
    //     console.error("MongoDB connection failed => [error message] :", error.errorResponse.errmsg);
    //     process.exit(1);
    // }

    try {

        const config = await getMongoSecrets();

        await mongoose.connect( 
            `mongodb://${config.MONGO_HOST}:${config.MONGO_PORT}`,
            {
                user: config.MONGO_USERNAME,
                pass: config.MONGO_PASSWORD,
                dbName: config.MONGO_DATABASE,
                authSource: config.MONGO_AUTH_SOURCE,
            }
        );
        console.log("MongoDB connected successfully");


    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }

}

module.exports = connectMongoDB;