// Tag 1: JavaScript Basics (Variablen, Input, if/else, Funktion)
// Start:
//   node day1.js Burak 25
// oder einfach:
//   node day1.js
const weekday = new Date().toLocaleDateString("de-DE", { weekday: "long" });
console.log(`Heute ist ${weekday}.`);
function createLearningMessage(name, age) {
  const stage = age >= 18 ? "Erwachsene:r Learner" : "Junior Learner";
  return `Hi ${name}! Du bist ${age} Jahre alt. Status: ${stage}.`;
}

function runWithValues(rawName, rawAge) {
  const name = rawName && rawName.trim() ? rawName.trim() : "Coder";
  const age = Number(rawAge);

  if (Number.isNaN(age) || age < 0 || age > 120) {
    console.log("Bitte gib ein gueltiges Alter (zwischen 0 und 120) ein.");
    return;
  }

  const message = createLearningMessage(name, age);
  console.log(message);

  if (age < 16) {
    console.log("Heute: 20 Minuten Basics + 1 kleine Uebung.");
  } else if (age <= 30) {
    console.log("Heute: 45 Minuten Fokus-Coding + kurzer Recap.");
  } else if (age >= 30) {
    console.log("Heute: Consistency Mode (30 Min Fokus + 10 Min Review).");
  }
}

const [nameArg, ageArg] = process.argv.slice(2);

if (nameArg && ageArg) {
  runWithValues(nameArg, ageArg);
} else {
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Wie heisst du? ", (nameInput) => {
    rl.question("Wie alt bist du? ", (ageInput) => {
      runWithValues(nameInput, ageInput);
      rl.close();
    });
  });
}
