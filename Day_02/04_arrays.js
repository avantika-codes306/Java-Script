const dist1 = ["Khargone", "Indore", "Guna"]
const dist2 = ["Panna", "Sagar"]

//console.log(dist1.push(dist2));
//console.log(dist1);
//console.log(dist1[3][1]);

const dist3 = dist1.concat(dist2)
//console.log(dist3);

const dist4 = [...dist1, ...dist2]
console.log(dist4);

const another_arr = [1, 4, 5, [6, 7, [3, 8]]]
const real_another_arr = another_arr.flat(3)
console.log(real_another_arr);

console.log(Array.isArray("Avantika"));
console.log(Array.from("Avantika"));
console.log(Array.from({name: "Avantika"}));

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3));