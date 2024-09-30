class Task{
    constructor(taskName, taskType, priority, assignMember, description, status, storyPoints){
        this.taskName = taskName;
        this.taskType = taskType;
        this.priority = priority;
        this.assignMember = assignMember;
        this.description = description;
        this.status = status;
        this.storyPoints = storyPoints;
        this.sprint = null;
        this.sprintColumn = null;
    }
}

module.exports = Task;