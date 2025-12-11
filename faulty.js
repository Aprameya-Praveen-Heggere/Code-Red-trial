// const { useSyncExternalStore } = require("react")

// this program is to demonstrate faulty calculator
// the calculator preforms as follows
// it takes 2 numbers as input from the user  
// it performs wrong operations as follows 
// + -
// * +
// - /
// / **
// It performs the fault only 10% of the times
let ch='+'
a=Math.random();
let c=5,b=6;
if(a<0.1)
{
    if(ch=='+')
    {
    ch='-';
    console.log(c-b)
    }
    if(ch=='*')
    {
    ch='+';
    console.log(c+b)
    }
     if(ch=='-')
     {
    ch='/';
    console.log(c/b)
     }
      if(ch=='/')
      {
    ch='**';
    console.log(c**b)
      }

}
else
{
    if(ch=='+')
    {
    console.log(c+b)
    }
    if(ch=='*')
    {
    console.log(c*b)
    }
     if(ch=='-')
     {
    console.log(c-b)
     }
      if(ch=='/')
      {

    console.log(c/b)
      }
}