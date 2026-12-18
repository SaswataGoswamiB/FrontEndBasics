const tinder = new Object(); //Singleton

const id = Symbol();

tinder.name = "Saswata";
tinder.age = 24;
tinder.email = "saswata@example.com";
tinder[id] = 100;

console.log(tinder[id]);

console.log("------------------------------------------------------");
const obj1 = {1:"a",2:"b",3:"c"};
const obj2 = {4:"d",5:"e",6:"f"};
const obj3 =  {...obj1,...obj2};
console.log(obj3);
const obj4 = Object.assign({},obj1,obj2); // this is another way to merge two objects.
console.log(obj4);
console.log(obj1); // this will print the original obj1 because we are not modifying it.
const obj5 = Object.assign(obj1,obj2); // this will merge obj2 into obj1 and return the reference of obj1.
console.log(obj5);
console.log(obj1); // this will print the merged object because obj1 is now merged with obj2.

console.log("Now Obj5 and obj1 are pointing t the same reference Object .")
console.log("obj5 === obj1:", obj5 === obj1); // true because both are pointing to the same reference object.
console.log("------------------------------------------------------");

console.log("Values from Database:")

const user =[{
    id: 1,
    name: "Saswata",
    email: "saswata@example.com"
},
{
    id: 2,
    name: "John",
    email: "john@example.com"
},
{
    id: 3,
    name: "Jane",
    email: "jane@example.com"
}];

console.log(user);
console.log(user[0].name); // this will print the name of the first user.
console.log(user[1].name); // this will print the name of the second user.
console.log(user[2].name); // this will print the name of the third user.

console.log("------------------------------------------------------");

console.log(Object.keys(tinder)); // this will print the keys of the object.
console.log(Object.values(tinder));// this will print the values of the object.
console.log(Object.entries(tinder));// this will print the key value pairs of the object in an array of arrays.

console.log("------------------------------------------------------");

console.log(tinder.hasOwnProperty("name")); // this will check if the object has the property name or not.