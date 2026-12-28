// TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false


function palindromCheck(str) {
    return str === str.split("").reverse().join("");
}

console.log(palindromCheck("dad"));
console.log(palindromCheck("son"));
console.log(palindromCheck("level"));
console.log(palindromCheck("hello")); 