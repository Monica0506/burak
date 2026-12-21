// TASK L: 

// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
function reverseSentence(str) {
    let words = str.replace("!", "").split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let reversed = words[i].split("").reverse().join("");
        result.push(reversed);
    }

    return result.join(" ");
}

console.log(reverseSentence("we like coding"));