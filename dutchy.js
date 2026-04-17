import vocabulary from "./vocabulary.json" with { type: "json" };

const thema = vocabulary[0];

const part = thema.parts.pt1;
const word = part.words.find((w) => w.type === "verb");
console.log(word);

const question = {
  sentence: "ik ___ naar school",
  correctAnswer: "ga",
};

const options = [question.correctAnswer, "gaat", "loopen"];
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}
const shuffleOptions = shuffle(options);
console.log(shuffleOptions);

console.log("question: ");

console.log(question.sentence);
console.log("Options: ");
shuffleOptions.forEach((opt, i) => {
  console.log(`${i + 1}. ${opt}`);
});
