import type { IShape, ShapeChangeEventDetails } from "./Types.js";

/**
 * Абстракная форма.
 * Реализует EventTarget для работы с событиями в стиле Web API.
 * @abstract
 * @author DarkSlayer
 */
export abstract class Shape extends EventTarget implements IShape {

    /**
     * @inheritDoc
     * @abstract
     */
    public abstract readonly type: string;

    /**
     * @inheritDoc
     * @abstract
     */
    public abstract getArea(): Promise<number>;

    /**
     * Метод для генерации события 'change'.
     * @param property измененный параметр.
     * @param oldValue старое значение.
     * @param newValue новое значение.
     * @protected
     */
    protected notifyChange(property: string, oldValue: number, newValue: number): void {
        const detail: ShapeChangeEventDetails = { property, oldValue, newValue };
        this.dispatchEvent(new CustomEvent('change', { detail }));
    }
}