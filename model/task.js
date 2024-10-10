class Task{
    constructor(taskName, taskType, tag, priority, assignMember, description, storyPoints){
        this.taskName = taskName;
        this.taskType = taskType;
        this.tag = tag;
        this.priority = priority;
        this.assignMember = assignMember;
        this.description = description;
        this.storyPoints = storyPoints;
        this.sprint = null;
        this.sprintColumn = null;
        this.timeSpent = parseInt(0);
    }
}

module.exports = Task;