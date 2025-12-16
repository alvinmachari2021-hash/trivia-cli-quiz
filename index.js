import readline from "node:readline";
import { QUESTIONS } from "./questions.js";
import { formatChoices } from "./utils.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let score = 0;

async function askQuestion(q) {
  console.log(q.prompt);
  console.log(formatChoices(q.choices));

  return new Promise(resolve => {
    rl.question("> Your answer (A-D): ", answer => {
      const idx = answer.trim().toUpperCase().charCodeAt(0) - 65;
      if (idx === q.answerIndex) {
        console.log(" 100% Correct!\n");
        score++;
      } else {
        console.log("X Wrong!\n");
      }
      resolve();
    });
  });
}

async function main() {
  for (const q of QUESTIONS) {
    await askQuestion(q);
  }
  console.log(`Game Over! You scored ${score}/${QUESTIONS.length}`);
  rl.close();
}

main();