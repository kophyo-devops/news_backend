const News = require("../models/News");
const mongoose = require("mongoose");

const NewsController = {

    index: async (req, res) => {

        let page = req.query.page;
        let limit = 3;

        

        let news = await News.find()
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });
        
        let totalNewCount = await News.countDocuments(); // totalCount
        let totalPageCount = Math.ceil(totalNewCount/limit)

        let dataLink = {
            previousPage: true,
            nextpage: true,
            currentPage: page,
            loopLinks: []
        };

        for (let i = 0; i < totalPageCount ; i++) {
            let number = i+1;
            dataLink.loopLinks.push({ loopNumber : number })
        }

        return res.status(200).json({ news, dataLink})
    },

    store: async (req, res) => {
        const { title, description, author, type } = req.body
        const news = await News.create({ title, description, author, type })
        return res.status(201).json({
            status: "Success",
            code: 201,
            message: news
        });
    },

    update: async (req, res) => {
        try {
            const id = req.params.id;
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ message: "Not a valid Id..." })
            };
            let news = await News.findByIdAndUpdate(id, { ...req.body });
            if (!news) {
                return res.status(400).json({ message: "There is no news" })
            }

            let updateNews = await News.findById(id);

            return res.status(200).json({
                data: updateNews,
                message: "update success"
            });
        } catch (e) {
            return res.status(500).json({
                status_code: 500,
                message: "Internal Server Error"
            });
        }
    },

    show: async (req, res) => {
        try {
            const id = req.params.id;
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ message: "Not a valid Id..." })
            };
            let news = await News.findById(id);
            if (!news) {
                return res.status(400).json({ message: "There is no news" })
            }
            return res.status(200).json(news);
        } catch (e) {
            return res.status(500).json({ message: "Internal Server Error" });
        }
    },

    destory: async (req, res) => {

        try {
            const id = req.params.id;
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ message: "Not a valid Id..." })
            };
            let news = await News.findByIdAndDelete(id);
            if (!news) {
                return res.status(400).json({ message: "There is no news" })
            }
            return res.status(200).json({
                data: news,
                message: "delete success"
            });
        } catch (e) {
            return res.status(500).json({ message: "Internal Server Error" });
        }

    },

}

module.exports = NewsController;