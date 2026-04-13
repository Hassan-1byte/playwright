// Functions 

// Declarative functions -----------------------------------------------
helloOne();
function helloOne() {
    console.log("This is function - Hello One")
}

// Varaible wala Amonomus function -----------------------------------------------
var helloTwo = function () {
    console.log("This is function - Hello Two")
}
helloTwo();


// ES6 function Syntax or Arrow Function -----------------------------------------------
var helloThree = () => {
    console.log("This is function - Hello Three")
}
helloThree();


// Function taking Arguments to print the name -----------------------------------------------
function printName(Fname,Lname){
    console.log("This function is printing the name: " + Fname +" "+ Lname)
}

printName("Hassan","Sheikh")


// Function with Return -----------------------------------------------
function multipleByTwo(number){
    var result = number * 2;
    return result;
}
var myResult = multipleByTwo(8);
console.log(myResult);

// Import Function -----------------------------------------------
import {printAge} from "../lessons/helpers/printHelper.js";
printAge(28);

// Import Everthing -----------------------------------------------
import * as helper from "../lessons/helpers/printHelper.js";
helper.printAge(18);