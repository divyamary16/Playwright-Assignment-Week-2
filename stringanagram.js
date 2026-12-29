//example 1

//let s = "Hello World";
//let words = s.split(" ");
//let lastWord = words[words.length - 1];
//console.log(lastWord.length);

//example 2

//let s = " fly me to the moon ";
//let words = s.trim().split(" ");
//let lastWord = words[words.length - 1];
console.log(lastWord.length);

//example 3 

function isAnagram(str1, str2) {

    let word1 = str1.toLowerCase().replace(/\s/g, "");
    let word2 = str2.toLowerCase().replace(/\s/g, "");

    let sorted1 = word1.split("").sort().join("");
    let sorted2 = word2.split("").sort().join("");

    return sorted1 === sorted2;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));