// 1. Create a string and print its length.
let str = "Alice";
console.log(str.length);
// 2. Print the first and last character of a string.
console.log("First character :"+ str[0]+"\nLast Character : "+str[str.length-1]);
// 3. Convert a string to uppercase and lowercase.
console.log("Uppercase :"+ str.toUpperCase() +"\nLowercase : "+str.toLowerCase());
// 4. Extract Java from JavaScript using slice().
let subject = "Javascript";
console.log(subject.slice(0,4));
// 5. Extract Script from JavaScript using substring().
console.log(subject.substring(4,10));
// 6. Check whether a string contains a particular word using includes().
let sentence= "I like Javascript";
console.log(sentence.includes("I"));
// 7. Find the position of a character using indexOf().
console.log(sentence.indexOf("like"));
// 8. Replace a word in a sentence using replace().
console.log(sentence.replace("Javascript","Java"));
// 9. Remove extra spaces using trim().
let sen="   I like Javascript      "; 
console.log(sen.trim());
// 10. Convert a comma-separated string into an array using split().
let str1 = "Java,Javascript,python,c"
let arr=str1.split(",");
console.log(arr);
// 11. Convert an array into a string using join().
let str2 = arr.join(" ");
console.log(str2);
// 12. Create a sentence using template literals.
let program ="Javascript";
console.log(`I like ${program}`);
// Create a string containing "JavaScript Programming" and print:
// 1. Total length.
// 2. First character.
// 3. Last character.
// 4. Uppercase version.
// 5. Lowercase version.
let str3 ="JavaScript Programming";
console.log("1. Total length : "+str3.length);
console.log("2. First character : "+str3[0]);
console.log("3. Last character : "+str3[str3.length-1]);
console.log("4. Uppercase version : "+str3.toUpperCase());
console.log("5. Lowercase version : "+str3.toLowerCase());
