// 2	Function to subtract two numbers	Parameters
const sub = (a,b)=>{
    return a-b;
}
let s= sub(10,20);
console.log(s)
// 3	Function to multiply two numbers	Return
const mul = function(a,b){
    return a*b;
}
let m= mul(10,20);
console.log(m)
// 4	Function to divide two numbers	Return
const div = (a,b)=>{
    return a/b;
}
let d= div(10,20);
console.log(d)
// 5	Find square of a number	Function expression
const square = function(a){
    return a*a;
}
let sq= square(5);
console.log(sq)
// 6	Find cube of a number	Arrow function
const cube = (a)=>{
    return a*a*a;
}
let c= cube(3);
console.log(c)
// 7	Check even or odd	Conditions + function
const oddOrEven = (a)=>{
    if(a%2===0){
        console.log("Even");
    }else{
        console.log("Odd");
    }
}
oddOrEven(10);
// 15	Calculate simple interest	Function
let si=(p,n,r)=>{
    return (p*n*r)/100;
}
console.log(si(100,2,3));
// Simple interest formula:
// \[
// SI = \frac{P \times R \times T}{100}
// \]