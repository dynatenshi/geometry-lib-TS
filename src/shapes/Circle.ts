import { Shape } from "../core/Shape.js";

/**
 * Класс круга.
 * @class
 * @author DarkSlayer
 */
export class Circle extends Shape {

    /**
     * @readonly
     * @inheritDoc
     */
    public readonly type = 'circle';

    constructor(private _radius: number) {
        super();
    }

    get radius(): number { return this._radius; }
    set radius(newRadius: number) {
        const OLD_RADIUS = this._radius;
        this._radius = newRadius;
        this.notifyChange('radius', OLD_RADIUS, newRadius);
    }

    /**
     * Метод получения диаметра.
     * @returns диаметр круга (R*2).
     */
    public getDiameter(): number {
        return this._radius * 2;
    }

    /**
     * Метод получения площади круга.
     * @returns Promise площади круга (PI * R^2).
     * @async
     */
    public async getArea(): Promise<number> {
        return Math.PI * Math.pow(this._radius, 2);
    }
}