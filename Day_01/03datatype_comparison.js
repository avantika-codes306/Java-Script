console.log(2 > 1)
console.log(2 >= 1)
console.log(2 == 1)
console.log(2 != 1)
console.log(2 <= 1)

console.log("0" > 1) // 0 is coverted from string to number automatically
// We should compare same datatypes

console.log(null > 0)  
console.log(null >= 0)
console.log(null == 0)
// The reason is that an equality check == and comparisons >, <, >=, <= work differently 
// Comparisons convert null to a number, treating it as 0. That's why null >= 0 is true and null > 0 is false

console.log(null == undefined)

console.log(undefined > 0)  //false
console.log(undefined >= 0) //false
console.log(undefined == 0) //false

// Avoid Comparisons (from line 10 to 20)

// === strict check (It also checks datatype)

console.log("2" === 2);s