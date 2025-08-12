"use strict";

// dinh nghia abstract class shape 
class Shape {
    name; // thuoc tinh name 
    constructor(name) {
        this.name = name;
    }
    // phuong thuc lay ra ten hinh 
    getName() {
        return this.name;
    }
}
// Rectangle ke thua Shape
class Rectangle extends Shape {
    width;
    height;
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    // ghi de phuong thuc getSize
    getSize() {
        alert(`Chieu rong: ${this.width} , Chieu cao: ${this.height}`);
    }
}
const myRectangle = new Rectangle('Hinh chu nhat', 10, 20);
// hien thi ra man hinh 
myRectangle.getSize();
