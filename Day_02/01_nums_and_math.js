//-----------------------------------------------------------NUMS--------------------------------------------------------

const score = 400
console.log(score);

const balance = new Number(600)
console.log(balance);

console.log(balance.toString());
console.log(typeof balance.toString());
console.log(balance.toString().length);

console.log(balance.toFixed(4));

const otherNum = new Number(16.456)
console.log(otherNum.toPrecision());
//Precision - Number of significant digits must be in range 1 to 21. Returns a string

const million = 1000000
console.log(million.toLocaleString('en-In'));     //Indian
console.log(million.toLocaleString());    //International

console.log(Number);
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.EPSILON);

//------------------------------------------------------------MATH----------------------------------------------------------

console.log(Math);
console.log(Math.abs(-5));
console.log(Math.round(4.8));
console.log(Math.ceil(4.8));
console.log(Math.floor(4.8));
console.log(Math.min(4, 7, 9, 0));
console.log(Math.max(4, 7, 9, 0));

console.log(Math.random());
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const max = 20
const min = 10
console.log(Math.floor(Math.random()*(max - min + 1)) + min);
console.log((Math.random()*(max - min + 1)) + min);