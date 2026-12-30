//object literals

const mySym = Symbol("key1")

const jsUser = {
    name: "Siya",
    email: "s@gmail.com",
    [mySym]: "mykey1",
    age: 18,
    "full Name": "Siya Gupta",
    lastLogginDays: ["Monday", "Saturday"]
}
console.log(jsUser.email);
console.log(jsUser["email"]);
console.log(jsUser["full Name"]);
console.log(jsUser[mySym]);
console.log(jsUser);

jsUser.email = "siya@gmail.com"
console.log(jsUser.email)
//Object.freeze(jsUser)
jsUser.email = "gupta@gmail.com"
console.log(jsUser.email)

jsUser.greeting = function(){
    console.log("Hello JS user");
}
console.log(jsUser.greeting);
console.log(jsUser.greeting());

jsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}
console.log(jsUser.greetingTwo());

const tinderUser1 = {}                             //object literal
const tinderUser2 = new Object()                   //object constructor
console.log(tinderUser1);
console.log(tinderUser2);

tinderUser2.id = "123abc"
tinderUser2.name = "Aarohi"
tinderUser2.isLoggedIn = true

const regularUser = {
    email: "a@gmail.com",
    fullName:{
        userName:{
            firstName: "Aarohi",
            lastName: "Soni"
        }
    }
}
console.log(regularUser.fullName);
console.log(regularUser.fullName.userName);
console.log(regularUser.fullName?.userName.firstName);

const obj1 = { 1:"a", 2:"b" }
const obj2 = { 3:"a", 4:"b" }
const obj3 = {obj1 , obj2}
console.log(obj3)
const obj4 = Object.assign( obj1, obj2 )
console.log(obj4)
const obj5 = Object.assign( {}, obj1, obj2 )
console.log(obj5)
console.log(obj4==obj1)

const obj6 = {...obj1, ...obj2}
console.log(obj6);

const users= [
    {
        id: 1,
        email: "siya@gmail.com"
    },
    {
        id: 2,
        email: "riya@gmail.com"
    },
    {
        id: 3,
        email: "aarohi@gmail.com"
    }
]
console.log(users[0].email);

console.log(tinderUser2)
console.log(Object.keys(tinderUser2))
console.log(Object.values(tinderUser2))
console.log(Object.entries(tinderUser2))

console.log(tinderUser2.hasOwnProperty("isLogged"))