// 4. Add an element using push() and unshift().
let names=["Alice","Bob","charlie","Dane"];
names.push("Gira")
console.log("Add  Array Element using push :"+ names);
names.unshift("John")
console.log("Add  Array Element using unshift :"+ names);
// [ ] 5. Remove elements using pop() and shift().
names.pop()
console.log("Delete  Array Element using pop :"+ names);
names.shift()
console.log("Delete  Array Element using shift :"+ names);
// [ ] 6. Find whether a number exists using includes().
let number=[1,2,3,4,5];
console.log("Number Exists in  Array:"+ number.includes(5));