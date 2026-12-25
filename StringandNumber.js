
let s="Welcome";
//let s=new String("Arun kumar");
console.log(s);
console.log(s.length)

let s1= "to javascript";
console.log(s.concat(s1))

let substring= s.substr(0,4);
console.log(substring);

let s2= s.concat(s1);
console.log(s2.trim())

let splitstring=s2.split(" ");
console.log(splitstring);

console.log(s.charAt(2));

// Number is object also in javascript same like string

let n=10;
let m= new Number(100);

console.log(n,m);

let b="1232";
let v="122.222";

console.log(Number.parseInt(b));
console.log(Number.parseFloat(v));
console.log(typeof(Number.parseInt(b)))
console.log(typeof(Number.parseFloat(v)))
console.log(typeof(b))

