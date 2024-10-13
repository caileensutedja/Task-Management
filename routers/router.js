const express = require("express");
const bodyParser = require("body-parser");
const router = express.Router();
const Task = require("../model/task")
const Sprint = require("../model/sprint")


// local task database
let tasksDB = []
let deletedTasksDB = []
// NOTE: testing use
let admin = {
    id: 1, 
    memberFirstName: "admin12345",
    memberMiddleName: "",
    memberLastName: "admin",
    memberUsername: "admin12345",
    memberEmail: "admin@gmail.com",
    memberPassword: "12345",
    isAdmin: true
}

let members = [admin]
let archivedTaskDB = []

router.use(bodyParser.json())
let sprintsDB = []


//TESTING STUFF REMEMBER TO REMOVE
// Create a new task instance for testing
const newTask = new Task('test', 'User story', 'API', 'Urgent', '1', 'Development', '3',);
const newSprint = new Sprint(
    'Sprint 1',                          // sprintName
    new Date(2023, 9, 12),               // sprintStartDate (Oct 12, 2023)
    new Date(2023, 9, 26),               // sprintEndDate (Oct 26, 2023)
    'In Progress',                       // sprintStatus
    ['admin12345', 'developer5678']       // assignMember (array of members)
);
const newMember = {
    id: members.length + 1, 
    memberFirstName: 'abbie',
    memberMiddleName: 'j',
    memberLastName: 'smith',
    memberUsername: 'abbie',
    memberEmail: 'abby@gmail.com',
    memberPassword: 's'
};

// Add the new sprint to the sprintsDB array
sprintsDB.push(newSprint);
// Insert the task into the database list
tasksDB.push(newTask);
members.push(newMember);

// console.log(`Sprint ${sprintName} created successfully.`);
console.log('Task added to the database:', tasksDB);
console.log('Member added to the database:', members);




//TESTING STUFF END REMEMBER TO REMOVE


router.get("/productBacklog", (req, res) => {
    res.render('productBacklog.html', {
        tasks: tasksDB,
        member: members,
    });
});

router.get("/sprintBacklog", (req, res) => {
    res.render("sprintBacklog.html", { sprints: sprintsDB, member: members});
});

router.get("/sprintBoard", (req, res) => {
    res.render("sprintBoard.html", { sprints: sprintsDB, member: members});
});

router.get("/admin", (req, res) => {
    res.render("admin.html");
});

router.get("/recycleBin", (req, res) => {
    res.render("recycleBin.html", { tasks: deletedTasksDB });
});

router.get("/archivedTasks", (req, res) => {
    res.render("archivedTasks.html", { tasks: archivedTaskDB });
});

router.get("/editTask", (req, res) => {
    const { taskName } = req.query;
    console.log('Received taskName:', taskName); // Debugging line
    const task = tasksDB.find(t => t.taskName === taskName);
    if (task) {
        console.log('Task found:', task); // Debugging line
        res.render("editTask.html", { task, members });
    } else {
        console.log('Task not found'); // Debugging line
        res.status(404).send('Task not found');
    }
});

// Route to handle the form submission and update the task
router.post("/editTask", (req, res) => {
    const { originalTaskName, taskName, taskType, tag, priority, assignMember, description, status, storyPoints } = req.body;
    const task = tasksDB.find(t => t.taskName === originalTaskName);
    if (task) {
        task.taskName = taskName;
        task.taskType = taskType;
        task.tag = tag;
        task.priority = priority;
        task.assignMember = assignMember;
        task.description = description;
        task.status = status;
        task.storyPoints = storyPoints;
        res.redirect("/productBacklog");
    } else {
        res.status(404).send('Task not found');
    }
});

router.get("/login", (req, res) => {
    res.render("login.html");
});

router.post("/login", (req, res) => {
    const { username, password } = req.body;

    const member = members.find(m => m.memberUsername === username);

    // Check if member exists and password matches
    if (member && member.memberPassword === password) {
        res.cookie('isLoggedIn', true, { httpOnly: true }); // Set cookie for logged in status

        if (username == "admin12345") {
            res.cookie('userRole', 'admin', { httpOnly: true }); // Set cookie for user role
        } else {
            res.cookie('userRole', 'customer', { httpOnly: true }); // Set cookie for user role
        }
        

        res.redirect("/productBacklog"); 
    } else {
        // Authentication failed
        const error = "Invalid credentials"; // Example error
        res.redirect(`/?error=${encodeURIComponent(error)}`);
    }
});

router.get("/logout", (req, res) => {
    // Clear cookies related to login state
    res.clearCookie("isLoggedIn");
    res.clearCookie("userRole");

    // Redirect to home or login page after clearing cookies
    res.redirect("/");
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
        reqBody.tag, 
        reqBody.priority, 
        reqBody.assignMember, 
        reqBody.description, 
        reqBody.status,
        reqBody.storyPoints);
    
    tasksDB.push(newTask);

    console.log(tasksDB);

	res.redirect("/productBacklog");
})

router.post("/deleteTask", function (req, res) {
    let taskName = req.body.taskName;
    console.log('Task to delete:', taskName);

    for (let i = 0; i < tasksDB.length; i++) {
		if (tasksDB[i].taskName === taskName) {
            deletedTasksDB.push(tasksDB[i])
			tasksDB.splice(i, 1);
			break;
		}
    }
	res.redirect("/productBacklog");
});

router.post("/removeDeletedTask", function (req, res) {
    let taskName = req.body.taskName;
    console.log('Task to delete forever:', taskName);

    for (let i = 0; i < deletedTasksDB.length; i++) {
		if (deletedTasksDB[i].taskName === taskName) {
			deletedTasksDB.splice(i, 1);
			break;
		}
    }
	res.redirect("/recycleBin");
});

router.post("/archiveTask", function (req, res) {
    let taskName = req.body.taskName;
    console.log('Task to archive:', taskName);

    for (let i = 0; i < tasksDB.length; i++) {
		if (tasksDB[i].taskName === taskName) {
            archivedTaskDB.push(tasksDB[i])
			tasksDB.splice(i, 1);
			break;
		}
    }
	res.redirect("/productBacklog");
});

router.post("/restoreArchivedTask", function (req, res) {
    let taskName = req.body.taskName;
    console.log('Task to restore:', taskName);

    let taskFound = false;  

    for (let i = 0; i < archivedTaskDB.length; i++) {
        if (archivedTaskDB[i].taskName === taskName) {
            tasksDB.push(archivedTaskDB[i]); 
            archivedTaskDB.splice(i, 1);   
            taskFound = true;
            break;
        }
    }

    if (taskFound) {
        console.log('Task restored successfully.');
    } else {
        console.log('Task not found in archived tasks.');
    }

    res.redirect("/productBacklog");
});

router.post("/restoreBinTask", function (req, res) {
    let taskName = req.body.taskName;
    console.log('Task to restore:', taskName);

    let taskFound = false;  

    for (let i = 0; i < deletedTasksDB.length; i++) {
        if (deletedTasksDB[i].taskName === taskName) {
            tasksDB.push(deletedTasksDB[i]); 
            deletedTasksDB.splice(i, 1);    
            taskFound = true;
            break;
        }
    }

    if (taskFound) {
        console.log('Task restored successfully.');
    } else {
        console.log('Task not found in deleted tasks.');
    }

    res.redirect("/productBacklog");
});

// updated product backlog after sorting 
router.post("/sortByPriority", function (req, res) {
    const priorityRank = {
        "Urgent": 4,
        "Important": 3,
        "Medium": 2,
        "Low": 1
    };    
    tasksDB.sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
    res.redirect("/productBacklog");
});

// router.post("/sortByPriorityArchive", function (req, res) {
//     const priorityRank = {
//         "Urgent": 4,
//         "Important": 3,
//         "Medium": 2,
//         "Low": 1
//     };    
//     archivedTaskDB.sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
//     res.redirect("/archivedTasks");
// });

// router.post("/sortByPriorityRecycle", function (req, res) {
//     const priorityRank = {
//         "Urgent": 4,
//         "Important": 3,
//         "Medium": 2,
//         "Low": 1
//     };    
//     deletedTasksDB.sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
//     res.redirect("/recycleBIn");
// });


// Route to get the current list of members
router.get("/members", (req, res) => {
    res.json(members); // members as JSON data
});

// Add members
router.post("/add-member", (req, res) => {
    const newMemberFirstName = req.body.newMemberFirstName;
    const newMemberMiddleName = req.body.newMemberMiddleName;
    const newMemberLastName = req.body.newMemberLastName;
    const newMemberPassword = req.body.newMemberPassword
    const newMemberEmail = req.body.newMemberEmail;
    const newMember = {
        id: members.length + 1, 
        memberFirstName: newMemberFirstName,
        memberMiddleName: newMemberMiddleName,
        memberLastName: newMemberLastName,
        memberUsername: newMemberFirstName,
        memberEmail: newMemberEmail,
        memberPassword: newMemberPassword,
        isAdmin: false
    };
    members.push(newMember);
    res.redirect("/admin");
});

//Remove Members
router.get("/remove-member", (req, res) => {
    const memberId = parseInt(req.query.id);
    members = members.filter(member => member.id !== memberId);
    res.redirect("/admin");
});

//Reset password
router.post("/reset-password", (req, res) => {
    const memberId = parseInt(req.query.id);
    const currMember = members.filter(member => member.id === memberId);
    currMember.memberPassword = req.body.newPassword;
    console.log(req.body.newPassword)
    res.redirect("/admin");
})

//add Sprint
router.get("/addSprint", (req, res) => {
    res.render("addSprint.html", { sprints: sprintsDB, member: members});
});

router.post('/addSprint', function (req, res) {
    let reqBody = req.body;
    let selectedMembers = [];
    let assignMembers = Array.isArray(reqBody.assignMember) ? reqBody.assignMember : [reqBody.assignMember];
    console.log(reqBody);
    for (let i = 0; i < assignMembers.length; i++) {
        if (assignMembers[i]) {
            selectedMembers.push(assignMembers[i]);
        }
    }

	let newSprint = new Sprint(
        reqBody.sprintName,
        reqBody.sprintStartDate,
        reqBody.sprintEndDate,
        reqBody.sprintStatus,
        selectedMembers);
    
    sprintsDB.push(newSprint);

    console.log(sprintsDB);

	res.redirect("/sprintBacklog");
})

router.get("/editSprint", (req, res) => {
    const { sprintName } = req.query; 
    console.log('Received sprintName:', sprintName);

    const sprint = sprintsDB.find(s => s.sprintName === sprintName); 

    if (sprint) {
        console.log('Sprint found:', sprint); // Debugging line
        res.render("editSprint.html", { sprint, members }); 
    } else {
        console.log('Sprint not found'); // Debugging line
        res.status(404).send('Sprint not found'); 
    }
});

router.post("/editSprint", (req, res) => {
    const { originalSprintName, sprintName, sprintStartDate, sprintEndDate, sprintStatus, assignMember } = req.body;

    // Find the original sprint in the database
    const sprint = sprintsDB.find(s => s.sprintName === originalSprintName);

    if (sprint) {
        sprint.sprintName = sprintName;
        sprint.sprintStartDate = sprintStartDate;
        sprint.sprintEndDate = sprintEndDate;
        sprint.sprintStatus = sprintStatus;
        sprint.assignMember = assignMember;

        res.redirect("/sprintBacklog"); 
    } else {
        res.status(404).send('Sprint not found'); 
    }
});
router.post("/deleteSprint", function (req, res) {
    let sprintName = req.body.sprintName;
    console.log('Sprint to delete forever:', sprintName);

    // Assuming you have a similar data structure for sprints
    for (let i = 0; i < sprintsDB.length; i++) {
        if (sprintsDB[i].sprintName === sprintName) {
            sprintsDB.splice(i, 1); // Remove the sprint permanently
            break;
        }
    }
    // Redirect back to the sprint backlog page after deletion
    res.redirect("/sprintBacklog");
});

router.post("/sprintBoard", (req, res) => {
    let sprintName = req.body.sprintName;


    sprintTasks = [];
    backlogTasks = [];
    todoTasks = [];
    doingTasks = [];
    doneTasks = [];
    archivedTasks = [];
    for (let i = 0; i < tasksDB.length; i++){
        if (tasksDB[i].sprint === sprintName){
            sprintTasks.push(tasksDB[i])
        }
    }
    for (let i = 0; i < sprintTasks.length; i++){
        if (tasksDB[i].sprintColumn === "TODO"){
            todoTasks.push(sprintTasks[i])
        }
        else if (tasksDB[i].sprintColumn === "DOING"){
            doingTasks.push(sprintTasks[i])
        }
        else if (tasksDB[i].sprintColumn === "DONE"){
            doneTasks.push(sprintTasks[i])
        }
        else if (tasksDB[i].sprintColumn === "ARCHIVED"){
            archivedTasks.push(sprintTasks[i])
        }
        else{
            backlogTasks.push(sprintTasks[i])
        }
    }
    console.log({ backlogTasks, todoTasks, doingTasks, doneTasks, archivedTasks });

    res.render("sprintBoard.html", { sprintTasks,backlogTasks,todoTasks,doingTasks,doneTasks,archivedTasks }); // information to be passed through here, change the inside stuff in {}
})   

router.post("/directToAddToSprint", (req, res) => {
    let taskName = req.body.taskName;
    res.render("addToSprint.html", { taskName: taskName, sprints: sprintsDB });
});

router.post("/addToSprint", (req, res) => {
    let taskName = req.body.taskName;
    let sprintName = req.body.sprintName
    console.log({taskName});
    console.log({sprintName});
    console.log({"length":tasksDB.length});
    for (let i = 0; i < tasksDB.length; i++){
        console.log({"Task name": tasksDB[i].taskName});
        if (tasksDB[i].taskName === taskName){
            tasksDB[i].sprint = sprintName;
            tasksDB[i].sprintColumn = "BACKLOG";
        }

    }
    res.redirect("/sprintBacklog");
});


router.post("/updateTaskSprintColumn", (req, res) => {
    const { taskName, newColumn } = req.body;
    let task = tasksDB.find(t => t.taskName === taskName);
    task.sprintColumn = newColumn;
});

router.post("/updateTimeSpent", (req, res) => {
    let newHours = req.body.memberHours;
    let taskName = req.body.taskName;
    const task = tasksDB.find(t => t.taskName === taskName);
    task.timeSpent += parseInt(newHours);
    res.redirect("/sprintBoard")
})


module.exports = router;