let s="Arun Kumar"
let s1= new String("Arun Kumar")

console.log(s===s1) // compares both the value and type  , stromg quality
console.log(s==s1) // loose quality => converts object to to string vlaue before comparision

// string methods

console.log(s.length)
console.log(s.at(2))
console.log(s.charAt(2))
console.log(s.charCodeAt(2))
console.log(s.codePointAt(2))
console.log(s.includes('K'))
console.log(s.indexOf('K'))
console.log(s.lastIndexOf('r'))
console.log(s.endsWith("r"))
console.log(s.concat("Mangali"))
console.log(s.concat(s1))
console.log(s+s1)
console.log(s.padStart(2,''))
console.log(s.padStart(12,' ').length)
console.log(s.padEnd(2,' '))
console.log(s.padStart(2,' ').length)
console.log(s.padEnd(14,' ').length)
console.log(s.padStart(14,' ').length)
console.log(s.padStart(2,' ').trim())
console.log(s.padEnd(14,' ').trimEnd())
console.log(s.padStart(14,' ').trimStart())

let str= "Convert the object to the a primitive string"
console.log(str.replace('e','E'))
console.log(str.replaceAll('e','E'))
console.log(s.split(' '));
console.log(s.slice(2,4))
console.log(s.toUpperCase())
console.log(str.toLowerCase())
console.log("kjdsjjd".toUpperCase())

console.log(str.search("the"))
console.log(str.match('the'))
for (const match of str.matchAll(/the/g)) {
    console.log(match);
}
