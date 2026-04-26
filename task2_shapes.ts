abstract class Shape {
    x: number;
    y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    abstract show(): void;
}

class Square extends Shape {
    side: number;

    constructor(x: number, y: number, side: number) {
        super(x, y);
        this.side = side;
    }

    show(): void {
        console.log("Квадрат: (" + this.x + ", " + this.y + "), сторона = " + this.side);
    }
}

class Rectangle extends Shape {
    width: number;
    height: number;

    constructor(x: number, y: number, width: number, height: number) {
        super(x, y);
        this.width = width;
        this.height = height;
    }

    show(): void {
        console.log("Прямоугольник: (" + this.x + ", " + this.y + "), ширина = " + this.width + ", высота = " + this.height);
    }
}

class Circle extends Shape {
    radius: number;

    constructor(x: number, y: number, radius: number) {
        super(x, y);
        this.radius = radius;
    }

    show(): void {
        console.log("Окружность: центр (" + this.x + ", " + this.y + "), радиус = " + this.radius);
    }
}

class Ellipse extends Shape {
    width: number;
    height: number;

    constructor(x: number, y: number, width: number, height: number) {
        super(x, y);
        this.width = width;
        this.height = height;
    }

    show(): void {
        console.log("Эллипс: (" + this.x + ", " + this.y + "), ширина = " + this.width + ", высота = " + this.height);
    }
}

const shapes: Shape[] = [
    new Square(0, 0, 5),
    new Rectangle(1, 2, 10, 4),
    new Circle(3, 3, 7),
    new Ellipse(-2, 5, 8, 3)
];

for (const s of shapes) {
    s.show();
}
