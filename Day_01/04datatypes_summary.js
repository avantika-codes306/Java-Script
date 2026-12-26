const id_1 = Symbol("123")
const id_2 = Symbol("123")
console.log(id_1)
console.log(id_2)
console.log(id_1 === id_2)

const bigNum = 41415356n // Bigint due to n
console.log(typeof bigNum)  // datatype - Bigint

const heroes = ["Doraemon", "Nobita", "Dr.doom"]     //array

let myObj = {
    name: "Avantika",
    age: 26                       //Object
}

const myFunction = function(){
    console.log("Hello World");             //function
}

console.log(typeof myFunction)
console.log(typeof id_1)