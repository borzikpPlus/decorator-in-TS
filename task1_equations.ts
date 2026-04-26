abstract class Equation {
    abstract roots(): number[];

    print(): void {
        const r = this.roots();
        if (r.length === 0) {
            console.log("Действительных корней нет");
        } else {
            console.log("Корни: " + r.join(", "));
        }
    }
}

class LinearEquation extends Equation {
    a: number;
    b: number;

    constructor(a: number, b: number) {
        super();
        this.a = a;
        this.b = b;
    }

    roots(): number[] {
        if (this.a === 0) {
            return [];
        }
        return [-this.b / this.a];
    }
}

class QuadraticEquation extends Equation {
    a: number;
    b: number;
    c: number;

    constructor(a: number, b: number, c: number) {
        super();
        this.a = a;
        this.b = b;
        this.c = c;
    }

    roots(): number[] {
        const d = this.b * this.b - 4 * this.a * this.c;
        if (d < 0) {
            return [];
        }
        if (d === 0) {
            return [-this.b / (2 * this.a)];
        }
        const sqrtD = Math.sqrt(d);
        const x1 = (-this.b + sqrtD) / (2 * this.a);
        const x2 = (-this.b - sqrtD) / (2 * this.a);
        return [x1, x2];
    }
}

const eq1 = new LinearEquation(2, -8);
const eq2 = new QuadraticEquation(1, -3, 2);
const eq3 = new QuadraticEquation(1, 2, 5);

eq1.print();
eq2.print();
eq3.print();
