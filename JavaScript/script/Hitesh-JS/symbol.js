let id1 = Symbol();

let id2 = Symbol();

console.log(id1 === id2); // false because every symbol is unique.Even if they have the same description.
console.log(typeof id1); // symbol

// everythime u create a symbol it will create a new unique symbol. Even if they have the same description.

let id3 = Symbol("my identifier");

let id4 = Symbol("my identifier");

console.log(id3 === id4); // false because every symbol is unique.Even if they have the same description.
console.log(id3.description); // my identifier