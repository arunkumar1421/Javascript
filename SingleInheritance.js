class Parent{

    name;
    address;

    display()
    {
        console.log("Name:",this.name,"Address:",this.address);

    }
}
class child extends Parent{
    showdetails()
    {
        // console.log("Name:",this.name,"Address:",this.address);
         this.display();
    }

    //method overriding
    display()
    {
        console.log(this.name,this.address);
    }
}

const c= new child()
c.name="arunkumar";
c.address="Dhone";
//c.showdetails();
c.display();