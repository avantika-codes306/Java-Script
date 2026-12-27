const myArr = [1, 4, 5, 8, 0]
const cartoons = ["Shinchan", "Doraemon", "Pokemon"]

const myArr2 = new Array(6, 2, 4, 5)
console.log(myArr2[3]);

console.log(myArr.push(7));
console.log(myArr);
console.log(myArr.pop());
console.log(myArr);
console.log(myArr.unshift(7));
console.log(myArr);
console.log(myArr.shift());
console.log(myArr);
console.log(myArr.includes(7));
console.log(myArr.indexOf(7));

const newArr = myArr.join()
console.log(myArr);
console.log(newArr);
console.log(typeof newArr);

console.log("A  ", myArr);

const myn1 = myArr.slice(1, 3)
console.log(myn1);
console.log("B  ", myArr);

const myn2 = myArr.splice(1, 3)
console.log(myn2);
console.log("C  ", myArr);