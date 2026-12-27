let date = new Date()                        //Date and time at this instant
// console.log(date);                           
// console.log(date.toString());    
// console.log(date.toLocaleString());     
// console.log(date.toJSON());
// console.log(date.toISOString());
// console.log(date.toDateString());
// console.log(date.toLocaleDateString());

console.log(date.toLocaleString('default' ,{
    weekday: "long"
}));

console.log(typeof date);                    //object

let myDate = new Date(2027, 0, 1)            //Months start from 0 because it is array
console.log(myDate.toDateString());

let oldDate = new Date(2027, 0, 1, 6, 8)     //Year, Month, Date, hour, minute, seconds
console.log(oldDate.toLocaleString());

let newDate = new Date("2027-01-31")          //Months start from 1
console.log(newDate.toLocaleString());

let myTimeStamp = Date.now()                  // !new
console.log(myTimeStamp);
console.log(Math.floor(Date.now()/1000));

console.log(newDate.getTime());
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay() + 1);