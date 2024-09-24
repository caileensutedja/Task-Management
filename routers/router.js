const path = require("path");
const express = require("express");
const router = express.Router();
const Task = require("../model/task")

// local task database
let tasksDB = []


router.get("/productBacklog", (req, res) => {
    res.render("productBacklog.html", { tasks: tasksDB });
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

router.get("/editTask", (req, res) => {
    res.render("editTask.html");
});

router.get("/login", (req, res) => {
    res.render("login.html");
});

router.get("/signup", (req, res) => {
    res.render("signup.html");
});

/* add task */
router.get("/addTask", (req, res) => {
    res.render("addTask.html");
});

router.post('/addTask', function (req, res) {
    let reqBody = req.body;

	let newTask = new Task(
        reqBody.taskName, 
        reqBody.taskType, 
        reqBody.priority, 
        reqBody.assignMember, 
        reqBody.description, 
        reqBody.status,
        reqBody.storyPoints);
    
    tasksDB.push(newTask);

    console.log(tasksDB);

	res.redirect("/productBacklog");
})

router.get("/delete-event", function (req, res) {
    let eventId = req.query.eventId;
    for (let i = 0; i < db.length; i++) {
		if (db[i].id === eventId) {
			db.splice(i, 1);
			break;
		}
    }
	res.redirect("/productBacklog");
});




module.exports = router;