"use strict";

class Vehicle {
    speed = 0;
    speedUp(amount) {
        this.speed += amount;
        alert(`Tăng tốc: +${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
        alert(`Giảm tốc: -${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        alert(`Dừng xe. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp(50);
myVehicle.slowDown(20);
myVehicle.stop();
