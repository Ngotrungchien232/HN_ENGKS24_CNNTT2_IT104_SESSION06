
interface ChangeSpeed {
    speedUp(amount: number): void;   
    slowDown(amount: number): void;  
    stop(): void;                     
}

class Vehicle implements ChangeSpeed {
    private speed: number = 0;

    speedUp(amount: number): void {
        this.speed += amount;
        alert(`Tăng tốc: +${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    slowDown(amount: number): void {
        this.speed = Math.max(0, this.speed - amount); 
        alert(`Giảm tốc: -${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        alert(`Dừng xe. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}


const myVehicle = new Vehicle();
myVehicle.speedUp(50);   
myVehicle.slowDown(20);  
myVehicle.stop();      
