export function printAge(age) {
    console.log("This is the Age: " + age)
}

class CustomberDetails {

    /**
     * This method will print the First Name
     * @param {String} Fname 
     */
    printFirstName(Fname) {
        console.log("First Name of the customer:  " + Fname)
    }
    /**
     * This method will print the Last Name
     * @param {String} Sname 
     */
    printSecondName(Sname) {
        console.log("Second Name of the customer:  " + Sname)
    }

}
export var customberDetails = new CustomberDetails()
