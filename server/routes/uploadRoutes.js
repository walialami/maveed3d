const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const {

    uploadModel,

    getModel

} = require("../controllers/uploadController");

router.post(

    "/upload",

    upload.single("model"),

    uploadModel

);

router.get(

    "/model/:id",

    getModel

);

module.exports = router;