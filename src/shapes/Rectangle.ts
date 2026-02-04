import { Shape } from '../core/Shape.js';

/**
 * Класс прямоугольника.
 * @class
 * @author DarkSlayer
 */
export class Rectangle extends Shape {

    /**
     * @inheritDoc
     * @readonly
     */
    public readonly type = 'rectangle';

    constructor(private _width: number, private _height: number) {
        super();
    }

    get width(): number { return this._width; }
    set width(newWidth: number) {
        const OLD_WIDTH = this._width;
        this._width = newWidth;
        this.notifyChange('width', OLD_WIDTH, newWidth);
    }

    get height(): number { return this._height; }
    set height(newHeight: number) {
        const OLD_HEIGHT = this._height;
        this._height = newHeight;
        this.notifyChange('height', OLD_HEIGHT, newHeight);
    }

    /**
     * Метод получения площади прямоугольника.
     * @returns Promise площади прямоугольника (W * H).
     * @async
     */
    public async getArea(): Promise<number> {
        return this._width * this._height;
    }
}