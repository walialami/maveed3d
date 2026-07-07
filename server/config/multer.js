const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const uploadsDir = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({

    destination(req, file, cb) {
        cb(null, uploadsDir);
    },

    filename(req, file, cb) {

        const extension = path.extname(file.originalname);

        cb(null, uuid() + extension);

    }

});

module.exports = multer({ storage });