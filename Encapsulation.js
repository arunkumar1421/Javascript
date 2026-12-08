class Encapsulation{
     #name;
    #id;
    phone;

    setName(name)
    {
        this.name=name;
    }

    getName()
    {
        return this.name;
    }
    getId()
    {
        return this.id;
    }

    setId(id)
    {
        this.id=id;
    }

    display()
    {
        let s=79;
        console.log(this.phone);
        console.log(s);
    }
}

const  e= new Encapsulation();
e.setName("Arun kumar");
e.setId(123);
e.phone=98765432;

console.log(e.getName());
console.log(e.getId());
e.display();