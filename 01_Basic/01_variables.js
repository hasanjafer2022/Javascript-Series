const accountId = 12132
let accountEmail = "student@example.com"
var accountPassword = "example-password"
accountCity = "Raebareli"  // without variable declaration we should avoid this
// accountId = 2. not allowed  we cant change const accountId

let accoountState;  

accountEmail = "student.updated@example.com"
accountPassword = "updated-example-password"
accountCity = "Lucknow"

console.log(accountId);

// we will not use var  prefer becoz of issue scope in block scope  and functional scope

console.table([accountId, accountEmail, accountPassword, accountCity, accoountState])