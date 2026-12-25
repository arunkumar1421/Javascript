class StaticDemo{

    static a=10;
    b=20;

    display()
    {
        console.log("This is Non-static method");
        console.log(this.a);
         console.log(StaticDemo.a);
        console.log(this.b);
        console.log(a)
    }

    static showvalues()
    {
        console.log("This is static method");
        console.log(this.a);
        console.log(this.b);
    }
}

const s=new StaticDemo();
s.display();
StaticDemo.showvalues();

