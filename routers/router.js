const path = require("path");
const express = require("express");
const router = express.Router();


router.get("/productBacklog", (req, res) => {
    res.render("productBacklog.html");
});

router.get("/sprintBacklog", (req, res) => {
    res.render("sprintBacklog.html");
});

router.get("/sprintBoard", (req, res) => {
    res.render("sprintBoard.html");
});

router.get("/admin", (req, res) => {
    res.render("admin.html");
});

router.get("/recycleBin", (req, res) => {
    res.render("recycleBin.html");
});

router.get("/addTask", (req, res) => {
    res.render("addTask.html");
});

router.get("/editTask", (req, res) => {
    res.render("editTask.html");
});

router.get("/login", (req, res) => {
    res.render("login.html");
});

router.get("/signup", (req, res) => {
    res.render("signup.html");
});


module.exports = router;