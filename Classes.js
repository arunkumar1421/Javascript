class Student{

    /*  details(sid,sname)
    {
        this.sid=sid;
        this.sname=sname;
    }*/

    // constructor
      constructor(id,name)
    {
        this.sid=id;
        this.sname=name;
    }

     display() {
        console.log(this.sid, this.sname);
        
    }

}

    let s1= new Student(1, "Arun kumar");
    //s1.details(1,"Arun");
    s1.display();
