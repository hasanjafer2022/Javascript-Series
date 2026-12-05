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



// let someNumber = 33; // someNumber is assigned number value 33

// let stringNumber = String(someNumber); // converts number to string
// console.log(typeof stringNumber); // string
// console.log(stringNumber); // "33"




//_________________________Operation___________________________

//let value = 3; // value is assigned number value 3
//let negValue = -value; // negValue is assigned the negation of value
// console.log(negValue); // -3



// console.log(3 + 3); // 6 (both are numbers, so they are added)
// console.log(2-2); // 0 (both are numbers, so they are subtracted)
// console.log(2*2); // 4 (both are numbers, so they are multiplied)
// console.log(2/2); // 1 (both are numbers, so they are divided)
// console.log(2%2); // 0 (both are numbers, so the remainder is calculated)


// let str1 = "Hello"; // str1 is assigned string value "Hello"
// let str2 = "Hasan"; // str2 is assigned string value "Hasan"
// let str3 = str1 + " " + str2; // combine the two strings with a space
// console.log(str3); // "Hello Hasan"


// console.log("3" + 3); // "33" (string concatenation, number is converted to string)
// console.log("3" - 3); // 0 (string is converted to number, then subtraction is performed)
// console.log("3" * 3); // 9 (string is converted to number, then multiplication is performed)
// console.log("3" / 3); // 1 (string is converted to number, then division is performed)
// console.log("3" % 3); // 0 (string is converted to number, then remainder is calculated)


// console.log( (2+2) * 2 ); // 8 (parentheses are evaluated first, then multiplication is performed)
// console.log( + true ); // 1 (boolean is converted to number)
// console.log( + false ); // 0 (boolean is converted to number)
// console.log( + "" ); // 0 (empty string is converted to number)


// let num1 , num2 , num3; // declare three variables num1, num2, and num3
// num1 = num2 = num3 = 2 + 2; // assign the result of 2 + 2 to all three variables
let gameCounter = 100; // declare a variable gameCounter and assign it the value 100
gameCounter++; // increment gameCounter by 1 (now it is 101)
console.log(gameCounter); // 101
// ++gameCounter; // increment gameCounter by 1 (now it is 102)
gameCounter--; // decrement gameCounter by 1 (now it is 100)
console.log(gameCounter); // 100