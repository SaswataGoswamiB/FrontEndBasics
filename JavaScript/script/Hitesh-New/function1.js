// funtion -->Paramaters
function saymyName(number1, number2) {
    if (typeof number1 === "number" && typeof number2 === "number") {
        console.log(number1 + number2);
    }
    else{
        console.log("Please provide valid numbers");
    }
}

//When passed called arguments
// saymyName(10, 20);
// saymyName(30, "40");
// saymyName("50", 60);
// saymyName("70", "80");
// saymyName(90, "a");
// saymyName(null, 100);


function login(username){
    return "Hello " + username + " welcome to the website";
}
 console.log(login("Hitesh"));