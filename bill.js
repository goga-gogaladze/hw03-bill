// bill.js - split the bill between friends
console.log("Welcome to the bill splitter app! Lets split the 87$ bill between 4 friends.");
let billText = "87";
let friends = 4;
let wallet = 25;

let billNumber = Number(billText);
let leftover = billNumber % friends;
// work out each share here
let evenOrOdd =  friends % 2 === 0 ? "even" : "odd";
let shareEach = (billNumber - leftover) / friends;
let canPay = wallet >= shareEach ? "Yes, they can pay" : "No, they cannot pay";
let enough = wallet >= shareEach && billNumber > 0 ? "Yes, the amount is enough" : "No, the amount is not enough";
console.log(`The number of friends is ${evenOrOdd}.`);
console.log(`The bill is ${billNumber}.`);
console.log(`Each friend should pay ${shareEach}.`);
console.log(`The leftover amount is ${leftover}.`);
console.log(`The wallet has ${wallet}.`);
console.log(`Can friend pay? ${canPay}.`);
console.log(`is the amount enough? ${enough}`)

console.log("Now with 3 friends and a wallet of 10");
billText = "87";
friends = 3;
wallet = 10;

billNumber = Number(billText);
leftover = billNumber % friends;
// work out each share here
evenOrOdd =  friends % 2 === 0 ? "even" : "odd";
shareEach = (billNumber - leftover) / friends;
canPay = wallet >= shareEach ? "Yes, they can pay" : "No, they cannot pay";
enough = wallet >= shareEach && billNumber > 0 ? "Yes, the amount is enough" : "No, the amount is not enough";
console.log(`The number of friends is ${evenOrOdd}.`);
console.log(`The bill is ${billNumber}.`);
console.log(`Each friend should pay ${shareEach}.`);
console.log(`The leftover amount is ${leftover}.`);
console.log(`The wallet has ${wallet}.`);
console.log(`Can friend pay? ${canPay}.`);
console.log(`is the amount enough? ${enough}`)






console.log(Number("ten")); // this line prints the last criteria and it print NaN because - Number() function returns NaN when it cannot convert a value to a number in this case "ten".