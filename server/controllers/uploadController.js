const fs = require("fs");
const path = require("path");

const uploadsDir = path.join(__dirname, "..", "uploads");

exports.uploadModel = (req, res) => {

    if (!req.file) {

        return res.status(400).json({

            success: false,

            message: "No file uploaded"

        });

    }

    const id = path.parse(req.file.filename).name;

    res.json({

        success: true,

        id,

        filename: req.file.filename,

        url: `/view/${id}`

    });

};

exports.getModel = (req, res) => {

    const id = req.params.id;

    const file = fs.readdirSync(uploadsDir).find(f => f.startsWith(id));

    if (!file) {

        return res.status(404).json({

            success: false,

            message: "Model not found"

        });

    }

    res.sendFile(path.join(uploadsDir, file));

};