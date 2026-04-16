const colors = ['red', 'green', 'blue', 'yellow', 'purple', 'orange','black', 'white', 'gray'];
// Destructuring assignment to extract values from the array
// _ is a common convention to indicate that we are intentionally ignoring that value
const [c1, c2, c3, _, c4] = colors;

console.log(`Color #1: ${c1}`);
console.log(`Color #2: ${c2}`);
console.log(`Color #3: ${c3}`);
console.log(`Color #4: ${c4}`);

const classroom = {
    location: "Auburn Center",
    numSeats: 33,
    occuppiedSeats: 25,
    instructor: {
        fname: "John",
        lname: "Doe",
     }
};
const { numSeats, instructor : { fname }, location : building} = classroom;
console.log(`Number of seats: ${numSeats}`);
console.log(`The room is located in: ${building}`);
console.log(`Instructor's first name: ${fname}`);

// print fullName using the function below
const fullName = { 
    fname: "John",
    lname: "Doe",
    init: "C" 
};
printName(fullName);

function printName(fullName) {
    const { fname, lname, init } = fullName;
    console.log(`First: ${fname}`);
    console.log(`Last: ${lname}`);
    console.log(`Initial: ${init}`);
}

// one line version of printName using destructuring in the parameter list
function printName({ fname, lname, init }) {
    console.log(`First: ${fname}`);
    console.log(`Last: ${lname}`);
    console.log(`Initial: ${init}`);
}