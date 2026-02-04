# Geometry Lib
TypeScript-библиотека для работы с геометрическими фигурами. 
Архитектура построена на базе стандартных спецификаций JavaScript (Web API).

## Особенности
<ul>
<li><b>Event-Driven:</b> Фигуры наследуют EventTarget, что позволяет подписываться на изменения параметров через стандартный метод addEventListener;</li>
<li><b>Async First:</b> Все расчеты (например, вычисление площади) являются асинхронными (Promise), что позволяет расширять библиотеку сложными математическими моделями без блокировки основного потока;</li>
<li><b>Strict Type Checking:</b> Библиотека написана на TypeScript с флагами strict: true и allowJs: false;</li>
<li><b>Web API Style:</b> Соблюдение соглашений CamelCase и использование CustomEvent для уведомлений;</li>
</ul>

## Установка и сборка
### Установка зависимостей:

```Bash
npm install
```

### Компиляция:

```Bash
npx tsc
```

Результат сборки (файлы .js и декларации .d.ts) появится в директории dist/.

## Старт
### Создание фигуры и расчет площади

```TypeScript
import { Circle, Rectangle } from './dist/index.js';

const circle = new Circle(10);
const area = await circle.getArea();

console.log(`Площадь круга: ${area}`);
```

### Работа с событиями
Библиотека предоставляет возможность отслеживать изменения параметров фигуры в реальном времени.

```TypeScript
const rect = new Rectangle(5, 10);

rect.addEventListener('change', (event) => {
const { property, oldValue, newValue } = (event as CustomEvent).detail;
console.log(`Параметр [${property}] изменен: ${oldValue} -> ${newValue}`);
});

rect.width = 20;
```

## Архитектура и расширение
Библиотека спроектирована с учетом принципа открытости/закрытости (Open/Closed Principle). Базовая логика сосредоточена в абстрактном классе Shape.

### Добавление новой фигуры
Чтобы добавить новую фигуру, достаточно создать класс, наследующий Shape, и реализовать требуемый интерфейс:

``` TypeScript
import { Shape } from '../core/Shape.js';

export class Trapezoid extends Shape {
public readonly type = 'trapezoid';

    constructor(private _a: number, private _b: number, private _h: number) {
        super();
    }

    public async getArea(): Promise<number> {
        return ((this._a + this._b) / 2) * this._h;
    }
}
```