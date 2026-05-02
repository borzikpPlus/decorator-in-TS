abstract class Vehicle {
    protected name: string;
    protected speed: number;
    protected maxPassengers: number;
    protected maxCargo: number;
    protected costPerKm: number;

    constructor(name: string, speed: number, maxPassengers: number, maxCargo: number, costPerKm: number) {
        this.name = name;
        this.speed = speed;
        this.maxPassengers = maxPassengers;
        this.maxCargo = maxCargo;
        this.costPerKm = costPerKm;
    }

    getName(): string {
        return this.name;
    }

    calculateTime(distance: number): number {
        if (this.speed <= 0) {
            throw new Error("Скорость должна быть больше нуля");
        }
        return distance / this.speed;
    }

    abstract calculateCost(distance: number, passengers: number, cargo: number): number;

    info(distance: number, passengers: number, cargo: number): void {
        if (passengers > this.maxPassengers) {
            console.log(`${this.name}: слишком много пассажиров (макс ${this.maxPassengers})`);
            return;
        }
        if (cargo > this.maxCargo) {
            console.log(`${this.name}: слишком тяжелый груз (макс ${this.maxCargo} кг)`);
            return;
        }

        const time = this.calculateTime(distance);
        const cost = this.calculateCost(distance, passengers, cargo);

        console.log(`--- ${this.name} ---`);
        console.log(`Расстояние: ${distance} км`);
        console.log(`Пассажиров: ${passengers}, груз: ${cargo} кг`);
        console.log(`Время в пути: ${time.toFixed(2)} ч`);
        console.log(`Стоимость: ${cost.toFixed(2)} руб`);
    }
}

class Car extends Vehicle {
    private fuelPerKm: number;
    private fuelPrice: number;

    constructor() {
        super("Автомобиль", 80, 4, 500, 10);
        this.fuelPerKm = 0.08;
        this.fuelPrice = 55;
    }

    calculateCost(distance: number, passengers: number, cargo: number): number {
        const fuelCost = distance * this.fuelPerKm * this.fuelPrice;
        const baseCost = distance * this.costPerKm;
        const cargoCost = cargo * 0.5;
        const passengerCost = passengers * 20;
        return fuelCost + baseCost + cargoCost + passengerCost;
    }
}

class Bicycle extends Vehicle {
    constructor() {
        super("Велосипед", 15, 1, 20, 0);
    }

    calculateCost(distance: number, passengers: number, cargo: number): number {
        return 0;
    }
}

class Cart extends Vehicle {
    private horseFood: number;

    constructor() {
        super("Повозка", 8, 6, 1000, 2);
        this.horseFood = 30;
    }

    calculateCost(distance: number, passengers: number, cargo: number): number {
        const time = this.calculateTime(distance);
        const foodCost = time * this.horseFood;
        const baseCost = distance * this.costPerKm;
        const cargoCost = cargo * 0.3;
        return foodCost + baseCost + cargoCost;
    }
}


const distance = 50;

const car = new Car();
car.info(distance, 3, 100);

const bike = new Bicycle();
bike.info(distance, 1, 5);

const cart = new Cart();
cart.info(distance, 4, 300);


console.log("\n=== Сравнение для расстояния 100 км, 2 пассажира, 50 кг груза ===");
const transports: Vehicle[] = [new Car(), new Bicycle(), new Cart()];
for (const t of transports) {
    const time = t.calculateTime(100);
    const cost = t.calculateCost(100, 2, 50);
    console.log(`${t.getName()}: ${time.toFixed(2)} ч, ${cost.toFixed(2)} руб`);
}
