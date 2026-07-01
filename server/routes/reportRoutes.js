const express = require("express");
const router = express.Router();
const path = require("path");

const {
    generatePdf
} = require("../controllers/reportController");

router.post("/generate", generatePdf);

router.get("/download/:file", (req, res) => {

    const filePath = path.join(
        __dirname,
        "../uploads",
        req.params.file
    );

    res.download(filePath);

});

module.exports = router;