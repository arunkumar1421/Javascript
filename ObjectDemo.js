// In javascript object is an entity which contains properties and methods 

let student={
    name:"Arun Kumar",
    class: "CSE",
    section: "A",
    Address:"Dhone",
    Salary: 1200000,
    bonus: function()
    {
        return((this.Salary*10)/100);
    }
};

//accessing object property
//student.name
//student[name]
console.log(student.name);

//adding new property
student.gender="male";

//deleting
delete student.section;

for(let x in student)
{
    console.log(x); // prints only property names
    console.log(student[x]); //returns only values
    console.log(x+" "+ student[x]);
}

console.log("Bonus :"+student.bonus());
