// STABLE 1

// let horseName = "Jelly";
// let horseAge = "5";
// let isHorseInside = true;
// let monthlyFee = 100;
// let latePaymentFee = monthlyFee * 0.2;

// let welcomeMessage = "Welcome to my stables!";
// let latePaymentMessage =
//     "The monthly payment for " +
//     horseName +
//     " is " +
//     monthlyFee +
//     ". The fee due to late monthly payment is " +
//     latePaymentFee +
//     ". The total fee is " +
//     (monthlyFee + latePaymentFee) +
//     ".";

// let horses = {
//     horseOne: {
//         name: horseName,
//         nickname: "Choco",
//         favTreat: "candy",
//         age: 3,
//         monthlyRent: monthlyFee,
//         isInside: isHorseInside,
//         colour: "black",
//         trainingLevel: "beginner",
//     },
//     horseTwo: {
//         name: "Lily",
//         nickname: "Milk",
//         favTreat: "peanut",
//         age: 7,
//         monthlyRent: 130,
//         isInside: false,
//         colour: "brown",
//         trainingLevel: "advanced",
//     },
//     horseThree: {
//         name: "Flora",
//         nickname: "Bubble",
//         favTreat: "chips",
//         age: 10,
//         monthlyRent: 155,
//         isInside: true,
//         colour: "white",
//         trainingLevel: "intermediate",
//     },
// };

// let newHorse = {
//     name: "Leena",
//     nickname: "Tea",
//     favTreat: "potato",
//     age: 4,
//     monthlyRent: 80,
//     isInside: false,
//     colour: "yellow",
//     trainingLevel: "beginner",
// };

// horses.horseFour = newHorse;

// horses.horseOne.isHungry = true;
// horses.horseTwo.isHungry = false;
// horses.horseThree.isHungry = false;
// horses.horseFour.isHungry = true;

// function availableStalls(numberOfStalls, numberOfHorses) {
//     console.log(
//     " There are " + (numberOfStalls - numberOfHorses) +
//     " stalls available."
//   );
// }

// availableStalls(10, 5);
// // => "There are 5 stalls available."
// availableStalls(60, 54);
// // => "There are 6 stalls available."
// availableStalls(2,2);

// function owedRent(horse, lateFee) {
//     console.log(horse.name + " owes $" + (horse.monthlyRent - lateFee) +" in backpay.")
// }

// const LATE_FEE = 25;

// owedRent(horses.horseFour, LATE_FEE);

// function chosenHorse(horse) {
//     return (
//         "This is " +
//         horse.name +
//         ", you can also call him/her " +
//         horse.nickname +
//         "!"
//     );
// }

// console.log(chosenHorse(horses.horseTwo));

// FINAL STABLES

//         ,--,
//       _/  ^\\
//   _.-'  O   \\
// ,'      ____/
// |    .-'    \\
// |  .'        \`-.
//  \\ /   .----.   \\
//   \\   /      \\   |
//    |  \\ .--. /   |
//    |   '----'    |
//    |             /
//    |            /
//    |           /
//   /|          /
//  / |    _    /
// /  | .-\` \`-./
// \\  |/  .-.  \\
//  \\     \\_/   \\
//   \`-._       /
//        \`----'
//

//------------------------- Seting up shop -------------------------//

let horses = [];
let message;
let monthlyRent;
let lateFee;
let emptyStalls = 8;

//------------------------- First day -------------------------//
function Horse(
    horseName,
    horseNickname,
    horseFaveTreat,
    horseAge,
    horseMonthlyRent,
    horseIsInside,
    horseSpeed,
    horseColour
) {
    this.name = horseName;
    this.nickname = horseNickname;
    this.faveTreat = horseFaveTreat;
    this.age = horseAge;
    this.monthlyRent = horseMonthlyRent;
    this.isInside = horseIsInside;
    this.speed = horseSpeed;
    this.colour = horseColour;
    this.intro1 = function () {
        console.log(
            "Welcome to our stables, say hi to " +
                this.name +
                "! You can call him/her " +
                this.nickname +
                ". " +
                this.name +
                " is " +
                this.speed +
                " on the track!"
        );
    };
    this.intro2 = function () {
        console.log(this.name + " is " + this.colour + ".");
    };
}

let horseAlex = new Horse(
    "Alex",
    "Bamboo",
    "Kitkat",
    6,
    70,
    true,
    "very fast",
    "white"
);

let horseKaty = new Horse(
    "Katy",
    "Sugar",
    "Cream",
    3,
    50,
    false,
    "average",
    "black"
);

let horseWill = new Horse(
    "Will",
    "Boba",
    "Potato",
    8,
    90,
    true,
    "fast",
    "brown"
);

horses = [horseAlex, horseKaty, horseWill];

let horseBob = {
    name: "Bob",
    nickname: "Lulu",
    faveTreat: "Cookies",
    age: 5,
    monthlyRent: 35,
    isInside: false,
    speed: "slow",
    colour: "beige",
};

horses.push(horseBob);

horseAlex.isHungry = true;
horseKaty.isHungry = false;
horseWill.isHungry = true;
horseBob.isHungry = true;

console.log(horses);
horses[0].intro1();

//------------------------- Stable roster -------------------------//

// [
//   Horse {
//     name: 'Alex',
//     nickname: 'Bamboo',
//     faveTreat: 'Kitkat',
//     age: 6,
//     monthlyRent: 70,
//     isInside: true,
//     speed: 'very fast',
//     colour: 'white',
//     intro1: [Function (anonymous)],
//     intro2: [Function (anonymous)],
//     isHungry: true
//   },
//   Horse {
//     name: 'Katy',
//     nickname: 'Sugar',
//     faveTreat: 'Cream',
//     age: 3,
//     monthlyRent: 50,
//     isInside: false,
//     speed: 'average',
//     colour: 'black',
//     intro1: [Function (anonymous)],
//     intro2: [Function (anonymous)],
//     isHungry: false
//   },
//   Horse {
//     name: 'Will',
//     nickname: 'Boba',
//     faveTreat: 'Potato',
//     age: 8,
//     monthlyRent: 90,
//     isInside: true,
//     speed: 'fast',
//     colour: 'brown',
//     intro1: [Function (anonymous)],
//     intro2: [Function (anonymous)],
//     isHungry: true
//   },
//   {
//     name: 'Bob',
//     nickname: 'Lulu',
//     faveTreat: 'Cookies',
//     age: 5,
//     monthlyRent: 35,
//     isInside: false,
//     speed: 'slow',
//     colour: 'beige',
//     isHungry: true
//   }
// ]

//---------------------- Growing business ----------------------//

let remainingStalls = emptyStalls - horses.length;

if (remainingStalls < 2) {
    console.log("We need to build more stalls");
} else {
    console.log("We have " + remainingStalls + " available!");
}

function owedRent(horse) {
    let lateTotalFee = horse.monthlyRent * 1.3;
    console.log(
        "Your late fee for " + horse.name + " is $" + lateTotalFee + "."
    );
}

owedRent(horses[2]);

let desiredTreat = "Potato";

for (let i = 0; i < horses.length; i++) {
    if (horses[i].faveTreat === desiredTreat) {
        break;
    } else {
        console.log(horses[i].name + " doesn't like " + desiredTreat + "!");
    }
}

function getHorseNickname(chosenHorse) {
    return chosenHorse.nickname;
}

console.log(getHorseNickname(horses[1]));

//------------------------- Day to day operations -------------------------//

function findHorse(chosenColour) {
    for (let i = 0; i < horses.length; i++) {
        if (chosenColour === horses[i].colour) {
            console.log(
                horses[i].name +
                    " is over there with " +
                    horses[i].colour +
                    " hair! We found " +
                    horses[i].name +
                    "!"
            );
        }
    }
}

findHorse("beige");

function movedOutside() {
    for (let i = 0; i < horses.length; i++)
        if (horses[i].isInside) {
            console.log(
                horses[i].name + " has been moved to spend time in the sun."
            );
        }
}

movedOutside();

function movingHorse() {
    for (let i = 0; i < horses.length; i++) {
        if (horses[i].isInside) {
            console.log(
                "Go outside, " + horses[i].name + "! It is a sunny day!"
            );
        } else {
            console.log("Go inside, " + horses[i].name + "! Time to eat!");
        }
    }
}

movingHorse();

function fedHorse() {
    for (let i = 0; i < horses.length; i++) {
        if (!horses[i].isInside) {
            console.log(
                horses[i].name +
                    " is outside. Come in, " +
                    horses[i].name +
                    "! I have some treats for you!"
            );
        } else {
            console.log(
                horses[i].name + " is already inside and enjoying the food."
            );
        }
    }
}

fedHorse();

function getDark() {
    for (let i = 0; i < horses.length; i++) {
        if (!horses[i].isInside) {
            console.log("Come in, " + horses[i].name + "! It's late.");
        }
    }
}

getDark();
