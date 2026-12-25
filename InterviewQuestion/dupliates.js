let string = 'playeajnasncmn akjdnj asjnds'
let seen= new Set()
let duplicates= new Set()
let s=string.split('');
for(let i of s)
{
    if(i!==' ')
    {
      if(seen.has(i))
    {
        duplicates.add(i)
    }
    else
    {
        seen.add(i);
    }
   }

}
console.log('These are the duplicate characters in a string: ', [...duplicates]) //convert to array