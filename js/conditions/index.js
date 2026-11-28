// Conditional statements in JavaScript control program flow by running different blocks of code depending on whether a condition evaluates to true or false.

// keyword -> if , else , else if 
let a = 10
if (a < 5) { // false
    console.log(" a is greater ");
}

// ask to the student about their class name , and if they are from class 10th then student can enter in the examination hall 

let StudentClass = 9
if (StudentClass == 10) {
    console.log("Student can enter..");
} else {
    console.log("student can not enter");
}

// voting system -> In this voting system if a voter's age is more than and equals to the 18 then voters can vote otherwise voters can not vote .. 

let voterAge = 18

if (voterAge >= 18) {
    console.log("eligible to vote");
} else {
    console.log("non eligible to vote");
}

// what is odd number and even number .. 

let num = 21
if (num % 2 == 0) {
    console.log("Number is even");
} else {
    console.log("Number is odd");
}

let x = 100
let y = 20

//  find largest number and print largest number in output .. 

if (x > y) {
    console.log(x, " is greater");
} else {
    console.log(y, "is greater");
}


