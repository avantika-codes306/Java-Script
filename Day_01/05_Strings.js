const name = "Avantika"
const repoCount = " 2"
console.log(name + repoCount + " Value");   // not prefered
console.log(`My name is ${name} and my repo Count is ${repoCount}`);   // prefered

const gameName = new String("Avantikahc")   //another way to declare string
console.log(gameName);
console.log(gameName[0]);  //to access key value

console.log(gameName.__proto__);  //to access prototype

console.log(gameName.toLowerCase());  //to access method

console.log(gameName.length);  //to access length property

console.log(gameName.toUpperCase());  

console.log(gameName.charAt(5));  

console.log(gameName.indexOf('a'));  

console.log(gameName.substring(0, 6));  

console.log(gameName.slice(-10, 5)); 

const stringTwo = "Avantika-yadav-MANIT"
console.log(stringTwo.split('-',2));
console.log(stringTwo.split('-'));  

const url = "https://avantika.com/avantika%20yadav"
console.log(url.replace('%20', '~'));
console.log(url.includes('*'));

const stringOne = "    Avantika "
console.log(stringOne.trim());
console.log(stringOne);