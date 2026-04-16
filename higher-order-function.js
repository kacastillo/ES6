const hobbies = ['video games', 'cooking', 'traveling', 'hiking', 'painting','eating out', 'dancing', 'yoga', 'photography', 'writing'];

// Using forEach to log each hobby to the console , printing each hobby on a new line
let count = 1;
// hobbies.forEach(el => console.log(el, `Function call #${count++}`));
hobbies.forEach(el => console.log(el));

//map() - transfrom elements in the array 
// Using map to create a new array with each hobby in uppercase
const hobbiesBig = hobbies.map(el => {
    return `<section class='hobby'>
    <h1>${el}</h1>
    <p> This is one of my hobbies</p>;
    </section>`;
});
console.log(hobbiesBig);
console.log(hobbies);

// Using map to create a new array with the length of each hobby - the number of characters in each hobby string
const lengthArray = hobbies.map(elem => elem.length);
console.log(lengthArray);

//filter() - retains elements that pass a filtering condition
// it will return and print only the hobbies that start with the letter "p"
 const filteredHobbies = hobbies.filter(elm => elm.startsWith("p"));
    console.log(filteredHobbies);

// filter end with g
const filteredHobbies2 = hobbies.filter(elm => elm.endsWith("g"));
console.log(filteredHobbies2);

// find() - returns the first element that satisfies a condition
// it will return and print the first hobby that has a length of 7 characters
const foundHobby = hobbies.find(elm => elm.length === 7);
console.log(foundHobby);

// some() - checks if at least one element satisfies a condition - some matches
const answer = hobbies.some(el => el.length >= 4);
console.log("Are any hobbies at least 4 characters long?", answer); 

// every() - checks if all elements satisfy a condition - everything matches
const yesNo = hobbies.every(el => el.length >= 4);
console.log("Are all hobbies at least 4 characters long?", yesNo); 

// sort() - sorts the elements of the array in place and returns the sorted array
hobbies.sort((a,b) => {
    console.log(`Comparing ${a} and ${b}`);
    const aLength = a.length;
    const bLength = b.length;
    // equal? return 0
    if (aLength===bLength) return 0;
    // a < b return negative
    else if (aLength < bLength) return -1;
    // a > b return positive
    else return 1;
});
hobbies.forEach(el => console.log(el));

// one line version of sort() - sort hobbies by length
hobbies.sort((a,b) => a.length - b.length);
hobbies.forEach(el => console.log(el));