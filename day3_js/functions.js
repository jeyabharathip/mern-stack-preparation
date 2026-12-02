// 10. Day 3 assignment – 15 programs
// Solve independently
// No.	Program	Concept
// 1	Function to add two numbers	Function declaration
function add(a,b){
    return a+b;
}
let result = add(10,20);
console.log(result)


// 8	Find largest of three numbers	Return
const largest = (a,b,c)=>{
    if(a>=b && a>=c){
        return a;
    }else if(b>=a && b>=c){
        return b;
    }else{
        return c;
    }
}
let l = largest(2,5,3);
console.log(l);
// 9	Calculate factorial	Function + loop
function factorial(a){
    let fact = 1;
    for(let i=1;i<=a;i++){
        fact*=i;
    }
    return fact;
}
let fact = factorial(5);
console.log(fact);
// 10	Check prime number	Function + loop
function primeno(a){
    let n=false;
    if(a<2){
        n=true;
        console.log("Not a prime number");
        return;
    }
    for(let i=2;i*i<=a;i++){
        if(a%i==0){
            n=true;
            console.log("Not a prime number");
            break;
        }
    }
    if(n===false){
        console.log("prime number");
    }
    
}
primeno(5);


// 11	Reverse a number	Function + while

function reversenumber(a){
    let rev=0;
    while(a !==0){
        let temp = a%10;
        rev=rev*10+temp;
        a=Math.floor(a/10);
        
    }
    console.log(rev);

}
reversenumber(123)
// 12	Check palindrome	Function + conditions

function palin(n){
    let a=n;
    let rev=0;
    while(a !==0){
        
        let temp = a%10;
        rev=rev*10+temp;
        a=Math.floor(a/10);
        
    }
    if(rev===n){
        console.log("Palindrome");
    }else{
        console.log("Not a Palindrome");
    }
    

}
palin(121)
// 13	Calculate student average	Parameters
function averagestu(a,b,c,d,e){
    return (a+b+c+d+e)/5;
    

}
console.log(averagestu(90,80,70,60,50))
// 14	Convert Celsius to Fahrenheit	Return

function celcius(c){
    let f = (9/5)*c +32;
    return f;
}
console.log(celcius(57))
