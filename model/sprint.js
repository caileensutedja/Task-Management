class Sprint{
    constructor(sprintName, sprintStartDay, sprintStartMonth, sprintStartYear, sprintEndDay, sprintEndMonth, sprintEndYear, sprintStatus, assignMember ){
        this.sprintName = sprintName;
        this.sprintStartDay = sprintStartDay;
        this.sprintStartMonth = sprintStartMonth;
        this.sprintStartYear = sprintStartYear;
        this.sprintEndDay = sprintEndDay;
        this.sprintEndMonth = sprintEndMonth;
        this.sprintEndYear = sprintEndYear;
        this.sprintStatus = sprintStatus;
        this.assignMember = assignMember;
    }
}

module.exports = Sprint;