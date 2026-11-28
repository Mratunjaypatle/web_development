// keyword -> if , else , else if

// when we use more than 2 conditions
// if a student gets marks more than 90 then grade becomes A .. , if marke more than 75 then grade becomes B .. , if marks more than 50 then grade becomes C .. , if marks more than 35 then grade becomes D .. else student is fail 
let marks = 78

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
}
else if (marks >= 35) {
    console.log("Grade D");
} else {
    console.log("student is fail");
}



// check the number is positive or negative 

let num = 10

if (num > 0) {
    console.log("number is positive");
} else if (num == 0) {
    console.log("number is zero");
} else {
    console.log("number is negative");
}