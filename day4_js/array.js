// An array is an ordered collection of values.



// It can store different data types.



// It uses zero-based indexing.



// JavaScript arrays are dynamic in size.

// 1. Create an array of 5 student names and print all names.
let names=["Alice","Bob","charlie","Dane"];
console.log(names);
// 2. Find the first and last elements of an array.
console.log("First Element :"+ names[0]);
console.log("First Element :"+ names[names.length-1]);
// 3. Find the length of an array.
console.log("Length of Array :"+ names.length);

// [ ] 7. Find the sum of all array elements.
let number=[1,2,3,4,5];
let sum = number.reduce((ac,num)=>num+ac,0);
console.log("Sum of all array elements:"+ sum);

// [ ] 8. Find the largest number in an array.
let max= number[0];
for(let i =1 ;i<number.length;i++){
    if(number[i]>max){
        max=number[i];
    }

}
console.log("Largest array element:"+ max);


// [ ] 12. Sort an array of numbers in ascending order.
let n = [60, 1, 20, 40, 90];
for(let i=0;i<n.length;i++){
    for(let j=0;j<n.length-i-1;j++){
        if(n[j]>n[j+1]){
            let temp =n[j];
            n[j]=n[j+1];
            n[j+1]=temp;
        }
    }
}
console.log("Sorted array :"+ n);