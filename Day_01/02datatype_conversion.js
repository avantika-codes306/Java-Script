let score = "33abc"

console.log(typeof score);
console.log(typeof (score));

let value = Number(score); //conversion of datatype of score from string to number
console.log(typeof value);
console.log(value); // NaN => not a number

// "33" - 33
// "33abc" - NaN
// "Avantika" - NaN
// true - 1 ; false - 2
// null - 0
// undefined - NaN
// "" - 0

let isLoggedIn = 0;
let login = Boolean(isLoggedIn);  //conversion of datatype of isLoggedIn from number to boolean

console.log(login);

// "avantika" - true
// 1 or any number other than 0 - true
// 0 - false
// "" - false

let number = 45
let num = String(number);  //conversion of datatype of number from number to string

console.log(num);
console.log(typeof num);

let value1 = 6
let negValue1 = -value1
console.log(negValue1)

console.log(5+6)  //addition
console.log(5-6)  //substraction
console.log(5*6)  //multiplication
console.log(2**3)  //2 raised to power 3
console.log(5/6)  //division
console.log(5%6)  //modulus


let str1 = "Hello "
let str2 = "Avantika"
let str3 = str1 + str2
console.log(str3);  //We can add strings also

console.log("1"+ 3);  //Use Paranthesis
console.log("1" + 3 + 3);
console.log(1 + "2");
console.log(1 + 2 + "2");
console.log("3" + 4 + 5);

console.log(+true)
console.log(true)
console.log(+"")

let num1, num2, num3
num1 = num2 = num3 = 3+6 //Don't use this
let gameCount = 50
console.log(gameCount++)  //PostFix
console.log(++gameCount)  //PreFix