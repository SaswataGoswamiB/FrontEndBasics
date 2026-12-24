const course = {
    courseName: "JavaScript",
    courseDuration: "3 months",
    courseFee: 5000,
}

const { courseName, courseDuration, courseFee } = course; // this is called destructuring assignment. 
// It is used to extract values from objects and arrays.

console.log(courseName); // this will print the course name.
console.log(courseDuration);

console.log("-------------------------------------------------------");

const { courseName: courseName1, courseDuration: courseDuration1, courseFee: courseFee1 } = course;
console.log(courseName1); // this will print the course name.
console.log(courseDuration1);
console.log(courseFee1);


console.log("-------------------------------------------------------");

const coursearray = [{
    courseName: "JavaScript",
    courseDuration: "3 months",
    courseFee: 5000,
}, {

    courseName: "Python",
    courseDuration: "3 months",
    courseFee: 5000,
}
];


const [firstcourse, secondcourse] = coursearray; // this is called destructuring assignment. 
// mind here [] is used to destructure the array not {} because {} is used to destructure the object.
console.log(firstcourse);
console.log(secondcourse);


const { courseName: firstcourseName, courseDuration: firstcourseDuration, courseFee: firstcourseFee } = firstcourse;
console.log(firstcourseName);
console.log(firstcourseDuration);
console.log(firstcourseFee);


console.log("-------------------------------------------------------");
