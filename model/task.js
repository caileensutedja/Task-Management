class Task{
    constructor(taskName, taskType, priority, assignMember, description, status){
        this.taskName = taskName;
        this.taskType = taskType;
        this.priority = priority;
        this.assignMember = assignMember;
        this.description = description;
        this.status = status;
    }
}

module.exports = Task;