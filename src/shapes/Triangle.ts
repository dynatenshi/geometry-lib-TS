import { Shape } from "../core/Shape.js";

/**
 * Класс треугольника.
 * @class
 * @author DarkSlayer
 */
export class Triangle extends Shape {

    /**
     * @readonly
     * @inheritDoc
     */
    public readonly type = 'triangle';

    constructor(private _a: number, private  _b: number, private  _c: number) {
        super();
    }

    get a(): number { return this._a; }
    set a(newA: number) {
        const OLD_A = this._a;
        this._a = newA;
        this.notifyChange('a', OLD_A, newA);
    }

    get b(): number { return this._b; }
    set b(newB: number) {
        const OLD_B = this._b;
        this._b = newB;
        this.notifyChange('b', OLD_B, newB);
    }

    get c(): number { return this._c; }
    set c(newC: number) {
        const OLD_C = this._c;
        this._c = newC;
        this.notifyChange('c', OLD_C, newC);
    }

    /**
     * Метод получения площади треугольника.
     * @returns Promise площади (формула Герона).
     */
    public async getArea(): Promise<number> {
        const P = (this._a + this._b + this._c) / 2;
        return Math.sqrt(P * (P - this._a) * (P - this._b) * (P - this._c));
    }
}