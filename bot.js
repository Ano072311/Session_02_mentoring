console.log("Hi there!");
console.log("I am excited to talk to you.");
let bot;
bot="teacherBot";
let botLocation="the universe";
console.log("Allow me to introduce myself.");
const botIntroduction=("My name is " + bot + ".");
console.log(botIntroduction);
const botLocationSentence="I live in " + botLocation + ".";
console.log(botLocationSentence);
bot="professorBot"
let nicknameIntroduction="My nickname is  " + bot + ".";
//დაიბეჭდება: "professorBot".
console.log(nicknameIntroduction);
bot="awesomeTeacherBot";
let newNicknameGreeting="I love my nickname but I wish people would call me "+bot+".";
console.log(newNicknameGreeting);
let favoriteSubject="Computer Science";
let favoriteSubjectSentence="My favorite subject is "+ favoriteSubject +".";
console.log(favoriteSubjectSentence);
console.log("Well, it was nice to talk to you. Have a nice day!");

console.log("--- template literals --");
//განსხვავდება "My name is ..." ხაზი (აქ awesomeTeacherBot იბეჭდება teacherBot-ის ნაცვლად), რადგან bot-ის მნიშვნელობა კოდში უკვე შეიცვალა.

console.log(`My name is ${bot}.`);
console.log(`I live in ${botLocation}.`);
console.log(`My nickname is ${bot}.`);
console.log(`I love my nickname but I wish people would call me ${bot}.`);
console.log(`My favorite subject is ${favoriteSubject}.`);