
class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    setName(newName: string): void {
        this.name = newName;
    }
}


let allStudents: Student[] = [];


class Classroom {
    private students: Student[] = [];

 
    showStudents(): void {
        if (this.students.length === 0) {
            alert("Lớp này chưa có học sinh nào.");
        } else {
            let list = this.students.map(s => `${s.getId()} - ${s.getName()}`).join("\n");
            alert(`Danh sách học sinh trong lớp:\n${list}`);
        }
    }


    addStudent(student: Student): void {
        this.students.push(student);
    }

 
    filterStudent(id: number): Student | undefined {
        return this.students.find(s => s.getId() === id);
    }

   
    addStudentInClass(id: number, allStudents: Student[]): void {
        const index = allStudents.findIndex(s => s.getId() === id);
        if (index !== -1) {
            this.students.push(allStudents[index]!);
            allStudents.splice(index, 1);
        } else {
            alert(`Không tìm thấy học sinh có id = ${id} trong danh sách allStudents`);
        }
    }

  
    removeStudent(id: number, allStudents: Student[]): void {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            allStudents.push(this.students[index]!); 
            this.students.splice(index, 1); 
        } else {
            alert(`Không tìm thấy học sinh có id = ${id} trong lớp`);
        }
    }

  
    editStudent(id: number, newName: string): void {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            student.setName(newName);
        } else {
            alert(`Không tìm thấy học sinh có id = ${id} trong lớp`);
        }
    }
}


allStudents.push(
    new Student(1, "An"),
    new Student(2, "Bình"),
    new Student(3, "Chi"),
    new Student(4, "Dung"),
    new Student(5, "Em"),
    new Student(6, "Phong")
);


const class1 = new Classroom();


class1.addStudentInClass(1, allStudents);
class1.addStudentInClass(2, allStudents);
class1.addStudentInClass(3, allStudents);

class1.showStudents();


class1.removeStudent(2, allStudents);
class1.showStudents();
console.log("allStudents sau khi remove:", allStudents);


class1.editStudent(1, "An Nguyễn");
class1.showStudents();
