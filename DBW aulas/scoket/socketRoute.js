const express = require("express");
const router = express.Router();

router.get("/sockettutorial", function (req, res) {
res.render("socket");
});

module.exports = router;
