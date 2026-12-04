// 1. Create a Set containing 5 numbers.
let num = new Set([1,2,3,4,5]);
// 2. Create a Set with duplicate values and print the result.
let dup = new Set([1,2,1,3,2,5]);
console.log(dup);
// 3. Add 3 elements using add().
num.add(7);
num.add(8);
num.add(9);
console.log(num);
// 4. Check whether a particular value exists using has().
console.log(num.has(5));
// 5. Remove an element using delete().
num.delete(9)
console.log(num)
// 6. Find the total number of elements using size.
console.log(num.size);
// 7. Print all Set elements using a for...of loop.
for(let i of num){
    console.log(i);
}

let numbers = [10, 20, 30, 20, 40, 10, 50];


// 1. Convert the array into a Set.
// 2. Print the Set.
// 3. Find the number of unique elements.
// 4. Check whether 30 exists.
// 5. Remove 20 and print the updated Set.
let set = new Set();
for(let i of numbers){
    set.add(i);
}
console.log(set);
console.log(set.size);
console.log(set.has(30));
set.delete(20)
console.log(set);


// A shorter alternative:
// let numbers = [10, 20, 30, 20, 40, 10, 50];

// let set = new Set(numbers);

// console.log(set);
// console.log(set.size);
// console.log(set.has(30));

// set.delete(20);
// console.log(set);