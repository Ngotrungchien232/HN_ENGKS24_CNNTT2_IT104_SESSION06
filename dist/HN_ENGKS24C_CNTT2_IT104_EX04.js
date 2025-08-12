"use strict";

class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
const circle = new Circle(5);
alert(`Hình tròn - Diện tích: ${circle.calculateArea().toFixed(2)}, Chu vi: ${circle.calculatePerimeter().toFixed(2)}`);
const rectangle = new Rectangle(10, 5);
alert(`Hình chữ nhật - Diện tích: ${rectangle.calculateArea()}, Chu vi: ${rectangle.calculatePerimeter()}`);
