let s= "I do Automation";
let s1=s.split(' ');
let reverse=''

for(let i=s1.length-1;i>=0;i--)
{
    reverse=reverse+s1[i]+' ';
    
}
console.log(reverse)

function reversewordsinString(string)
{
    let a=string.split(' ');
    let c=''
    for(let i=0;i<a.length;i++)
    {
        let b=a[i];
        for(let j=b.length-1;j>=0;j--)
        {
            c=c+b[j];
        }
        c=c+' ';

    }
    console.log(c)

}
reversewordsinString("I do Automation")

function AlphaNum(num)
{
    let a=num.split('-')
    for(const item of a)
    {
       console.log('['+item+']');
    }
}

AlphaNum('abc-2019');

