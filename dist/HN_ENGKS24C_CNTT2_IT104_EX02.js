"use strict";

// tao lop truu tuong 
class job {
    type;
    constructor(type) {
        this.type = type;
    }
    // in ra loai cong viec 
    printType() {
        alert(`loai cong viec : ${this.type}`);
    }
}
// lop Fulltimejob
class Fulltimejob extends job {
    constructor() {
        super("Fulltime");
    }
    calculateSalary() {
        return 1000000;
    }
}
// lop partimejob
class partimejob extends job {
    workingHourt;
    constructor(workingHourt) {
        super("partime");
        this.workingHourt = workingHourt;
    }
    calculateSalary() {
        return this.workingHourt * 30_000;
    }
}
const fulltime = new Fulltimejob();
fulltime.printType();
alert(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);
const partime = new partimejob(120);
partime.printType();
alert(`Lương: ${partime.calculateSalary().toLocaleString()} VND`);
