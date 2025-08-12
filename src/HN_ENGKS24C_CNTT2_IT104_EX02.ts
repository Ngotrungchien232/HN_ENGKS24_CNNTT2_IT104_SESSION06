// tao lop truu tuong 
abstract class job {
    protected type: string;

    constructor(type: string) {
        this.type = type;
    }

    // in ra loai cong viec 
    printType(): void {
        alert(`loai cong viec : ${this.type}`);
    }
    // phuong thuc truu tuong : tinh lương 
    abstract calculateSalary(): number;
}

// lop Fulltimejob
class Fulltimejob extends job {
    constructor() {
        super("Fulltime");
    }
    calculateSalary(): number {
        return 1000000;
    }
}

// lop partimejob
class partimejob extends job {
    private workingHourt: number;

    constructor(workingHourt: number) {
        super("partime");
        this.workingHourt = workingHourt;
    }

    calculateSalary(): number {
        return this.workingHourt * 30_000;
    }
}

const fulltime = new Fulltimejob();
fulltime.printType();
alert(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);

const partime = new partimejob(120);
partime.printType();
alert(`Lương: ${partime.calculateSalary().toLocaleString()} VND`);

