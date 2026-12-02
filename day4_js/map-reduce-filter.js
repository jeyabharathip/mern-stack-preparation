// [ ] 9. Use map() to square every number.
let number=[1,2,3,4,5];
let square = number.map(num => num*num);
console.log("Squared array elements:"+ square);
// [ ] 10. Use filter() to find numbers greater than 50.
let n = [60,1,20,40,90];
let l =n.filter(i=>i>50);
console.log("Numbers greater than 50:"+ l);
// [ ] 11. Use reduce() to calculate the total marks.
let marks = [60,1,20,40,90];
let total_marks = marks.reduce((ac,m)=>ac+m,0);
console.log("Total marks:"+ total_marks);