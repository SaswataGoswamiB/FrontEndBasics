// singleton


//Object Literal ----> Prototype.

const Juser={
    name:"Saswata",
    age:24,
    email:"saswata@example.com",
    "full Name":"Saswata Goswami"
};

console.log(Juser.name);
console.log(Juser.age);
// different way to access the object element 
console.log(Juser["email"]);

//This is not correct .
//console.log(Juser."full Name");
// so u have to use this way to access the object element with space in it.
console.log(Juser["full Name"]);



//Symbol Data-Type
const sym1=Symbol("my identifier-1");
const sym2=Symbol("my identifier-2");


console.log(sym1 === sym2); // false because every symbol is unique.Evcen if they have the same description.



const Juser2={
    name:"Saswata",
    age:24,
    email:"saswata@example.com",
    "full Name":"Saswata Goswami",
    [sym1]:"This is my first Symbol",
    [sym2]:"This is my second Symbol",
    greeting:function(){
        console.log("Hello World");
        console.log(`My name is ${this.name} and my email is ${this.email}`);
    }
};


console.log(Juser2[sym1]);
console.log(Juser2[sym2]);
//using the function inside the object.
console.log("-----------------------------------------------------");
Juser2.greeting();
console.log(Juser2.greeting()); // this is eceuitng the method and printing the return value of the method which is undefined because we are not returning anything from the method.
console.log(Juser2.greeting);// this will print the function definition because we are not calling the function here wea rg jsut getting the reference 

console.log("-----------------------------------------------------")
Object.freeze(Juser2); // this will freeze the object and you can't add any new property to it.

Object.seal(Juser2); // this will seal the object and you can't add any new property to it but you can modify the existing properties.

Juser2.email = "sasgoswami@deloitte.com";// this is due to the freeze method and 
//this will not change the email because the object is frozen.

console.log(Juser2.email); // this will not change the email because the object is frozen.
