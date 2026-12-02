//  8. Create an array containing 3 student objects.
let students=[
    {name: "Alice", mark:90},
    {name: "Bob", mark:80},
    {name: "Charlie", mark:100},
]

//  9. Print all student names using a loop.
students.map(s=> console.log(s.name));
//  10. Find students who scored more than 80 using filter().
// let stu={};
// stu= students.filter(s=>s.mark>80);
// // stu.map(s=> console.log(s.name));    wrong
// // Printing names use foreach
// students.forEach(s => console.log(s.name));
let result = students.filter(s => s.mark > 80);

console.log(result);