// dinh nghia abstract class shape 
abstract class Shape {
    protected name: string ; // thuoc tinh name 

    constructor(name:string ) {
        this.name = name;
    }

    // phuong thuc lay ra ten hinh 
    getName(): string {
        return this.name;
    }

    // phuong thuc truu tương 
    abstract getSize(): void;
}

// Rectangle ke thua Shape
class Rectangle extends Shape {
    private width: number;
    private height: number;
    constructor(name: string, width:number, height: number){
        super(name);
        this.width = width;
        this.height = height;
    }

    // ghi de phuong thuc getSize
    getSize(): void {
        alert(`Chieu rong: ${this.width} , Chieu cao: ${this.height}`);
    }
}


const myRectangle = new Rectangle('Hinh chu nhat', 10, 20);

// hien thi ra man hinh 
myRectangle.getSize();