//Function without argument

function display()
{
    console.log("Function with No arguments..");
}

// Function with arguments
let n= 5;
even(n);
function even(n)
{
    for(let i=1;i<=n;i++)
    {
        if(i%2==0)
        {
            console.log("Even number: "+i);
        }
    }
}


//Function with return statement
function add(a,b)
{
    return (a+b);
}
console.log("Addition of two numbers: "+ add(2,4));

//function with no name

const sub= (a,b) =>
{
    return a-b;
}

console.log("Subtraction of 2 numbers: "+ sub(6,2));

(1,2)=>{
    console.log(a+b);
}


