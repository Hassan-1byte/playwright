// Contatenation and Interpolation

var price = 100
var itemName = "Table "

var messagetoPrint = "The price for your " +itemName+ " is "+price+" dollars" //Concatenation
var messagetoPrint2 = `The price for your ${itemName} is ${price} dollars` //Interpolation
console.log(messagetoPrint)
console.log(messagetoPrint2)

 