/*
    В переменной date лежит дата в формате 2025-12-31. Преобразуйте эту дату в формат 31/12/2025.
*/

let date = '2025-12-31';

console.log(date.replace(/(2025)-(12)-(31)/, '$3/$2/$1'));

/*
    Дана строка «Я учу javascript!». Вырежете из нее слово «учу» и слово «javascript» тремя разными способами (через substr, substring, slice).
*/

let str = 'Я учу javascript!';

console.log(str.substr(0, 1) + str.substr(16, 17));
console.log(str.substring(0, 1) + str.substr(16, 1));
console.log(str.slice(0, 1) + str.substr(16, 17));

/*
    Дан массив с элементами 4, 2, 5, 19, 13, 0, 10. Найдите квадратный корень из суммы кубов его элементов. Для решения воспользуйтесь циклом for.
*/

    let arrNum = [4, 2, 5, 19, 13, 0, 10],
        sum = 0;

    for (let i = 0; i < arrNum.length; i++) {
        sum += Math.pow(arrNum[i], 2);
    }

    console.log(Math.sqrt(sum));

/*
    Даны переменные a и b. Отнимите от a переменную b и результат присвойте переменной c. Сделайте так, чтобы в любом случае в еременную c записалось положительное значение. Проверьте работу скрипта при a и b, равных соответственно 3 и 5, 6 и 1.
*/

let a = 3,
    b = 5,
    c = Math.abs(a - b);

console.log(c);

/*
    Выведите на экран текущую дату-время в формате 12:59:59 31.12.2014. Для решения этой задачи напишите функцию, которая будет обавлять 0 перед днями и месяцами, которые состоят из одной цифры (из 1.9.2014 сделает 01.09.2014).
*/

function dateToCorect() {

    let date = new Date();

    let options = {

        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric'
    };

    return date.toLocaleString('ru', options).split(',').reverse().join(' ');

}

console.log(dateToCorect());

/*
    Напишите функцию alphabetOrder(str), которая возвращает переданную строку с буквами в алфавитном порядке. Пример строки: 'alphabetical'. Ожидаемый результат: 'aaabcehillpt'. Предположим, что символы пунктуации и цифры не включены в переданную строку.
*/

let str1 = 'alphabetical';

function alphabetOrder(str) {
    return str.split('').sort().join('');
}

console.log(alphabetOrder(str1));

/*
    Функция для уникальных значений: Напишите функцию uniqueValues(arr), которая принимает массив и возвращает новый массив с уникальными значениями.
*/

function uniqueValues(arr) {

    let newArr = [];

    for (let i = 0; i < arr.length; i++) {

        let flag = false; 

        for (let j = 0; j < arr.length ; j++) {

            if (i == j) {
                continue;
            }

            if (arr[i] === arr[j]) {
                flag = true;
                break;
            }
        }

        if (!flag) {
            newArr.push(arr[i]);
        }
    }

    return newArr;

}

console.log(uniqueValues([1, 12, false, 42, 79, 'l', 12, 1, 2, true, 5, '12', 'l', 'hi', 5, '12', 3, 4, 12, true, 3, 4, 1, 42, 79, '1', 'f']));

/*
    Функция находит общие элементы в двух массивах: Напишите функцию intersection(arr1, arr2), которая находит и возвращает общие элементы в двух массивах.
*/

let arr1 = [1, 2, 3, 4, 5, 12, 6, 75, 15, 64, 97];
let arr2 = [6, 1, 9, 12, 5, 5, 12, 4, 36, 1, 2, 7];

// Функция на нахождение одинаковых значений

function intersection(arr1, arr2) {

    let arrTr = [];

    for (let i = 0; i < arr1.length; i++) {

        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                arrTr.push(arr1[i]);
            }
        }
    } 

    return arrTr;
}

//Если несолько одинаковых совпадений, преобразует их в уникальные (Было (1, 2, 1, 1) - стало (1, 2))

function uniqueValues1(arr) {

    let newArr = [];

    for (let i = 0; i < arr.length; i++) {

        let flag = false; 

        for (let j = i + 1; j < arr.length ; j++) {

            if (arr[i] === arr[j]) {
                flag = true;
                break;
            }
        }

        if (!flag) {
            newArr.push(arr[i]);
        }
    }

    return newArr;

}

let arr3 = intersection(arr1, arr2);

console.log(uniqueValues1(arr3));
