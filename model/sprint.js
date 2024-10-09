class Sprint{
    constructor(sprintName, sprintStartDate, sprintEndDate, sprintStatus, assignMember ){
        this.sprintName = sprintName;
        this.sprintStartDate = sprintStartDate;
        this.sprintEndDate = sprintEndDate;
        this.sprintStatus = sprintStatus;
        this.assignMember = assignMember; //assignMember input should be list (even if single member)
    }
}

module.exports = Sprint;