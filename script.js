
function runIIFE() {
    (function() {
        console.log("Мова браузера:", window.clientInformation.language);
    })();
}

function runArrayMethods() {
    const numbers = [10, 25, 50, 5, 90, 42, 77, 18, 33, 60];

    const doubled = numbers.map(num => num * 2);
    const greaterThan40 = numbers.filter(num => num > 40);
    const sum = numbers.reduce((acc, num) => acc + num, 0);

    console.log("Оригінальний масив:", numbers);
    console.log("Подвоєні значення:", doubled);
    console.log("Числа > 40:", greaterThan40);
    console.log("Сума:", sum);
}

function sumAll(...args) {
    return args.reduce((total, num) => total + num, 0);
}

function runSumAll() {
    console.log("sumAll(5, 10, 20, 3) =", sumAll(5, 10, 20, 3));
}

function runMapExample() {
    const studentScores = new Map();

    studentScores.set("Олег", 95);
    studentScores.set("Марія", 88);
    studentScores.set("Іван", 76);

    for (const [name, score] of studentScores) {
        console.log(name + " — бал:", score);
    }
}

function greet() {
    console.log(`Hello, ${this.firstName} ${this.lastName}!`);
}

function runCallApply() {
    const person = { firstName: "Bodia", lastName: "Dix" };
    const another = { firstName: "Ivan", lastName: "Petrenko" };
    const third = { firstName: "Nina", lastName: "Koval" };

    greet.call(person);
    greet.call(another);
    greet.apply(third);
}

function createCounterWithStart(startValue) {
    let count = startValue;

    return function() {
        count++;
        console.log("Лічильник:", count);
    };
}

function runCounter() {
    const counter = createCounterWithStart(10);

    counter();
    counter();
    counter();
}
