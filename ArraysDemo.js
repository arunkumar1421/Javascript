// intializing and declaration of array
//appraoch 1
let array= [1,2,3,4,5];

//apparoch 2
let str_array=new Array("Arun", "Pavan", "Anil", "Chandra");
let fruits= ["Banana","apple","orange","Mango","Grapes"];
//Printing array
console.log(array);
console.log(str_array);

// printing array elemnts in to string
console.log(array.toString());
console.log(array.join('&'));  // works same as toString() but we can define seperator in join()
console.log(str_array.join('&'));
console.log(fruits);

// length of ann arry using lenght keyword
console.log(fruits.length)

//accessing elements from array using index
console.log(str_array[1]);

// pop() will remove the last index element from array returns the name of the removed element
console.log(fruits.pop());
console.log(fruits);

//push() will add the new element to the ending of an array and return the lenght of an new array
console.log(fruits.push("Papaya"));
console.log(fruits);

//shift() will remove the last index elemnt from array and moves the remaing elemnets to lower index, returns the name of the removed element
console.log(fruits.shift());
console.log(fruits);

// unshift() will add the new element to the starting index of an array and move the older elemnts to higher index and return the lenght of an new array
console.log(fruits.unshift("Grapes"));
console.log(fruits);

//deleting an element using delete but it will delete an element temporary from array not allocation memeory remains showing empty element

console.log(delete fruits[0]);
console.log(fruits);

// concat() used to merge 2 or more array into a single array
console.log(array.concat(str_array));
console.log(array.concat(str_array,fruits));

// slice()  used to create an array or to fetch elements from specific index from original array
console.log(fruits.slice(2));

//sort() method used to sort an elements in array
console.log(fruits.sort());
console.log(str_array.sort());

fruits= ["Banana","apple","orange","Mango","Grapes"];
array= [12,22,003,42,50];

console.log(array.reduce((sum,num)=>sum+num,0))
console.log(array.filter((num)=>num%2==0))
console.log(array.map((num) => num*3))

const total= array.filter((num)=>num%2==0).map((num)=>num*3).reduce((sum,num)=>sum+num,0)
console.log(total)

console.log(array.sort())
//sort to number
console.log(array.sort((a,b)=>a-b))
console.log(array.sort((a,b)=>b-a))
console.log(fruits.sort())