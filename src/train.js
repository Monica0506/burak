
// TASK O:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.


function calculateSumOfNumbers(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
            sum += arr[i];
        }
    }

    return sum;
}

console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));









/*
Prpject standards:
Logging standards
naming standars
    function, method, variable =>camel
    class=> paskal
    folder=>kebab
    css=>snake 
        error handling


*/

/** API eng kop ishlatiladigani:
 * traditional API
 * rest APi
 * grphgl API

 */