function calculateCartPrice(...numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}


const cartTotal = calculateCartPrice(100, 200, 300, 400, 500,600); // this will return the sum of all the numbers passed as arguments.
console.log(cartTotal);

console.log("-------------------------------------------------------");

function calculateCartPricereduce(val1,val2,...numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    let  total = sum-val1-val2;
    return total;
}

console.log(calculateCartPricereduce(100, 200, 300, 400, 500, 600));

console.log("-------------------------------------------------------");

const user = {
    name: "Saswata",
    ages: 24,
    email: "saswata@example.com"
};

const arrayUser =[100,200,300,400,500];

function handleObject(anyObject){
    console.log(`User name is ${anyObject.name} and user age is ${anyObject.age}`);
}

function handleArray(arrayObject){
    
 arrayObject.forEach((element,index) => {
    console.log(`Element at index ${index} is ${element}`);
 });
}

handleObject(user);
handleArray(arrayUser);