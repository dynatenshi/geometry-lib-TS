/**
 * Базовый интерфейс для всех фигур.
 * @interface
 * @author DarkSlayer
 */
export interface IShape {
    /**
     * Тип фигуры в строковом формате.
     * @example
     * type = 'квадрат';
     * @readonly
     */
    readonly type: string;

    /**
     * Метод рассчета площади.
     * @returns
     * Promise со значением площади.
     * @abstract
     */
    getArea(): Promise<number>;
}

/**
 * Описание данных события изменения фигуры.
 * @interface
 * @author DarkSlayer
 */
export interface ShapeChangeEventDetails {
    /**
     * Название изменённого параметра
     */
    property: string;

    /**
     * Старая величина изменённого параметра
     */
    oldValue: number;

    /**
     * Новая величина изменённого параметра
     */
    newValue: number;
}