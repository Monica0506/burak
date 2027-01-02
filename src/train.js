
// TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda



function hasProperty(obj, str) {
    return Object.keys(obj).includes(str);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
console.log(hasProperty({ name: "BMW", model: "M3" }, "color"));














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