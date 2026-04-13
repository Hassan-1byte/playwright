// Objects

var custumer = {
    firstName: 'Johnny',
    secondName: 'Mommy',
    cars: ['Volvo', 'Toyota', 'Tesla']
}

// In order to modify data inside the object we can use Dot Notation and Bracket Notation

// Dot Notation
custumer.firstName = 'Hassan'
// Bracket Notation
custumer['secondName'] = 'Ibrahim'

console.log(`${custumer.firstName} ${custumer.secondName}`)


// Arrays []

var car = ['Volvo', 'Toyota', 'Tesla']
car[1] = 'BMW' 
console.log(car[1])
