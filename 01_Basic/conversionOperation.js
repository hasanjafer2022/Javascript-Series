// let score = "33abc";

//let score = null; // score is assigned null

// let score = true; // score is assigned boolean value true

// console.log(typeof score); // number
// console.log(typeof (score)); // number

// let valueInNumber = Number(score); // converts string to number
// console.log(typeof valueInNumber); // number
// console.log(valueInNumber); // NaN (Not a Number) because "33abc" cannot be converted to a valid number



//  "33abc" => NaN
// null => 0
// true => 1
// "33" => 33
// false => 0


//let isLoggedIn = 1; // 1 is truthy value

// let isLoggedIn = ""; // empty string is falsy value
//let booleanIsLoggedIn = Boolean(isLoggedIn); // converts number to boolean
// console.log(booleanIsLoggedIn); // true



let someNumber = 33; // someNumber is assigned number value 33

let stringNumber = String(someNumber); // converts number to string
console.log(typeof stringNumber); // string
console.log(stringNumber); // "33"