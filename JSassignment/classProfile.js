// Class information
const className = "Wf-2610-G7";
const teacherName = "Fatema rahimi";
const numberOfStudents = 75;

// Cities students come from
const cities = ["Kabul", "Herat", "Mazar"];

// Online class
const isOnline = true;

// Display class profile
console.log(`
*** CLASS PROFILE ***
_________________________________________
Class Name: ${className}
Teacher: ${teacherName}
Number of Students: ${numberOfStudents}
Cities: ${cities.join(", ")}
Online Class: ${isOnline}
__________________________________________
`);

// Check data type
console.log(typeof className);
console.log(typeof teacherName);
console.log(typeof numberOfStudents);
console.log(typeof isOnline);
console.log(typeof cities);