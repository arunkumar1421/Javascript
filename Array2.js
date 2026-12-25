let a= [4,5,1,2,3];
let b= Array(6);
b= [40,50,60,10,20,30];
console.log(a,b)

console.log(a.length);
console.log(b[3])

b[1]=100;
console.log(b)
console.log(delete(b[1]))
console.log(b)

b.push(100)
console.log(b)
b.pop()
console.log(b)
b.unshift(100)
console.log(b)
b.shift()
console.log(b)

console.log(a.toString())
console.log(a.concat(b))
console.log(b.slice(2,5))
console.log(a.sort())
console.log(b.sort())

console.log(a.includes(2))
console.log(b.includes(100))
console.log(a.indexOf(4))
console.log(b.indexOf(40))

let c= [4,5,1,2,3];

const sum= c.reduce((sum,n)=>(sum+n),0);
console.log(sum)

const multiple= c.map(n=>n*5);
console.log(multiple)

const filter= c.filter(n=>n%5==0);
console.log(filter)