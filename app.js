
//async function
/*
async function test() {
    return "Hej"
}
//returnerar i princip Promise ("Hej")

await async function test() {
    return "Hej"
}
//pausar funktionen till Promise är klar att returnera värdet
*/


//callback
/*
console.log("Start")

setTimeout(function() {
    console.log("Hej");
}, 1000);

console.log("Slut");


//Callback hell
/*
doSomething(funtion(result1) {
    doSomethingElse(result1), function(result2) {
        doThingTHing(result2), function(result3) {
            console.log(result3)
        }
    }
})
*/

//promise
/*
const myPromise = new Promise(function(resolve, reject) {
    let success = true;

    if(success) {
        resolve("Allt gick bra");
    } else {
        reject("Något gick fel")
    }
})

myPromise
    .then(function(result) {
        console.log(result)
    })
    .catch(function(error) {
        console.log(error)
    })

fetchData()   //Mer modernt sätt att skriva det på
    .then(result => console.log(result))
    .then(result1 => console.log(result1))
    .then(result2 => console.log(result2))
    .catch(error => console.log(error))

*/



//arrow funktion - kortare funktioner, renare kod
/*
function add(a,b) {
}



/*
await async function test() {
    console.log("Alex");
}
*/

/*
//Event loops
//Mekanismen som kollar om Call stack är tom, flyttar funktioner från queues till stacken

//Logiken fungerar som nedan
while (true) {
    if stack är tom
    Kör alla microtasks
    Kör alla macrotasks
----------------------------------------------------------------
*/




/*
// Macrotask Queue (vanlig kö)
//Dessa hamnar under Macrotask
//setTimeout, setInterval DOM events
// ex setTimeout(function() {
//      console.log("Hej");
//    }, 1000);


//Microtask Queue (högre prio)
//Dessa hamnar under Mictrotask
//Promise callbacks, async/await/fetch, finally
// ex Promise.resolve().then(function() {
//      console.log("Hej");
//    });

function test(x) {
    let y = x *2;
    return y;
}

test(5);
test (10);

console.log(test(5));
console.log(test(10));

//synkron
// -> anrop väntar på svar

console.log("Start");

setTimeout(function() {
    console.log("Timeout");
}, 1000);

Promise.resolve().then(function() {
    console.log("B");
});

//Inloggninssida

//Användaren är inloggad

//Användaren uppdaterar email

//Ni visar uppdaterade mailet

console.log("Slut");
//asynkron
// -> anrop går vidare
-------------------------------------------------------------------
*/



/*
function first() {
    
}

function second () {
    console.log("Hej");
}

//Console.log läggs här ovanpå
//Second läggs här ovanpå
first();

second();
---------------------------------------------------------
*/

/*
alert ("Hej, välkommen till JavaScript!");
*/

/*
Functions

function add(a,b) {
    return a + b
}
console.log(add(1,2));
console.log(add("Hej", "Hej")); //Bryr sig inte om specifik datatyp, man kan lägga in olika datatyper


function subtract (a,b) {
    return a  - b
}
console.log(subtract(5,3));
---------------------------------------------------
*/


/*
Switch cases
let a = 2 + 3;

switch (a) {
    case 3:
        console.log("Too small");
        break;
    case 4:
        console.log("Too small");
        break;
    case 5:
        console.log("Match!");
        break;
    default:
        console.log("Wrong value");
}
----------------------------------------------
*/



/*
Loops in
for (let i = 0; i < 3; i++) {
    console.log(i);
}
*/

/*let year = prompt("Which year was Alex born?");

if (year >= 1992) {
    console.log("Alex is younger than that")
} else if (year <= 1994) {
    console.log("Alex is older than that")
} else {
    console.log("Correct!")
}

let age = 19;

if (age >= 20) {
    console.log("You're allowed to drink!")
} else {
    console.log ("You're too young to drink!")
}

let i = 0;

while (i < 3) {
    console.log(i)
    i++;
}

let j = 0;

do {
    j++
    console.log(j)
} while (j < 3);
------------------------------------------------
*/



/*
let x = parseInt("123", 10); //parseInt konverterar en string till ett heltal, i det här fallet "123" till 123. Det andra argumentet, 10, anger att det är bas 10 (decimaltal).
console.log(x); //blir då alltså 123, som ett nummer istället för en string.

console.log(x === 123); //blir true, för att både värde och datatyp matchar
----------------------------------------------------
*/



/*
//Alla siffror i JavaScript är double i grunden
let x = 12;
console.log(x == 12); //jämför värdet mot satt värde ovan (2 "=")
console.log(x == "12"); //Struntar i om det är en string eller number. Ej strikt kontroll
console.log(x === 12); //strikt kontroll (3 "=""), värde och datatyp måste matcha 
console.log(x==="12"); //blir istället false för att datatypen inte stämmer med variabeln

console.log(3/2); //blir 1.5, JavaScript har inte bara heltal utan även decimaltal.
console.log(Math.floor(3/2)); //Math.floor avrundar nedåt, så det blir 1
console.log(0.1 + 0.2); //blir inte 0.3, utan 0.30000000000000004, på grund av hur datorer hanterar decimaltal
console.log(0.1 + 0.2 === 0.3); //blir false, av anledningen ovan. Det är inte exakt 0.3
-----------------------------------------------------
*/


// Datatyper i JavaScript
/*
String
Number
Boolean
undefined
null
Object
------------------------------------------------------
*/



/*
const firstName = "Alex";
const age = 33;
const isStudent = true;
let notSetYet;
const empty = null;
const person = {name: "Alex", age: 33};

console.log(firstName, age, isStudent, notSetYet, empty, person);

// DONT DO THIS, IT IS CONFUSING - use same type of data in an arrayList
const list = [1,"Alex", true];

const correctList = [1,2,3];

console.log(list[1]);

// Odefinierad variabel som bara skapar problem, undvik att använda xxx; direkt. 
foo;

console.log(foo);


const hej = null;

console.log(hej);
------------------------------------------------
*/



/* console.log("Hej");
//let är fluid vilket betyder att den kan komma att ändras
let name = "Lisa";
name=4;
name = false;

//const är konstant vilket betyder att den inte kan ändras
const birthYear = 1993;
const isStudent = true;
const studentName = "Alex";
console.log(birthYear,isStudent, studentName);

birthYear = 1991;

console.log(birthYear);
*/