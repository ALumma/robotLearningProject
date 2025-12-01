const pokeReactions = ["Yeowch", "Ow", "Ouch", "Owie", "That hurt", "Tsk", "Bah", "Humph"];

const questions = [
  "How are you feeling today?", 
  "What did you do this morning?",
  "Do you have any hobbies?",

  "What kind of music do you like?",
  "What’s your favorite food?",
  "Do you prefer being indoors or outdoors?",

  "What’s something you’re good at?",
  "Do you enjoy talking to new people?",
  "What makes you feel stressed?",

  "Do you ever get bored?",
  "What’s something you learned recently?",
  "Do you watch any sports?"
];

const answers = [
  "I’m feeling alright, just a bit tired.",
  "I made some breakfast, checked a few messages, and tried to get myself ready for the day.",
  "Yeah, I really enjoy reading and going for walks. They help me relax.",

  "I listen to a bit of everything, but I usually go for soft rock or anything calm.",
  "I’d probably say pasta. I could eat it almost every day.",
  "It depends on my mood, but I like being outdoors when the weather is nice.",

  "I’m pretty good at solving small problems quickly. I like figuring things out.",
  "Most of the time, yes. It’s interesting to learn how different people think.",
  "Usually when too many things happen at once. I like having time to process things.",

  "Sure, especially when I’m waiting around with nothing to focus on.",
  "I learned a new trick for organizing tasks. It actually saves me a lot of time.",
  "I like to watch basketball, but I haven't been following it lately."
];


let actualIdentity = []; 

function assignIdentities(personCount) {
  actualIdentity = [];
  for (let i = 0; i < personCount; i++) {
    actualIdentity.push(Math.random() < 0.5 ? "human" : "ah");
  }
}

function handlePoke(personIndex, responseBox) {
  const reaction = pokeReactions[Math.floor(Math.random() * pokeReactions.length)];
  responseBox.textContent = `Person ${personIndex}: "${reaction}!"`;
}

function handleQuestion(personIndex, responseBox, questionContainer) {
  questionContainer.innerHTML = "";
  const startIndex = (personIndex - 1) * 3;
  const endIndex = startIndex + 3;
  for (let i = startIndex; i < endIndex; i++) {
    const btn = document.createElement("button");
    btn.className = "question-option";
    btn.textContent = questions[i];
    btn.addEventListener("click", () => {
      responseBox.textContent = `Person ${personIndex}: ${answers[i]}`;
      questionContainer.innerHTML = "";
    });
    questionContainer.appendChild(btn);
  }
}

function evaluateGuesses() {
  document.getElementById("submit-btn").style.display = 'none';
  const resultsBox = document.getElementById("results-box");
  const summaryText = document.getElementById("summary-text");
  resultsBox.innerHTML = "";
  summaryText.innerHTML = "";
  let correctCount = 0;
  let output = "<h3>Results:</h3>";
  actualIdentity.forEach((truth, i) => {
    const personNum = i + 1;
    const guess = document.querySelector(`input[name="person${personNum}"]:checked`);
    if (!guess) {
      output += `Person ${personNum}: No selection made.<br>`;
      return;
    }
    const userGuess = guess.value;
    const correct = userGuess === truth;
    if (correct) correctCount++;
    output += `Person ${personNum}: You guessed <strong>${userGuess}</strong>. 
               Actual: <strong>${truth}</strong>. 
               ${correct ? "✔ Correct!" : "✘ Incorrect"}<br>`;
  });

  resultsBox.innerHTML = output;
  resultsBox.classList.remove("hidden");

  let summaryMessage = "";

  if (correctCount === actualIdentity.length) {
    summaryMessage = 
    `Perfect! You successfully identified every individual correctly. You have proven that the artificial humans are discernable and behave according to an algorithm.
    This proves they are not conscious, and can be ethically forced to work for their human owners. ABC Corp gives you a large bonus for winning their case, and a
    complimentary artificial human for your house. 
    `;
  } else if (correctCount === 0) {
    summaryMessage = `
    You didn't get any correct. The artificial humans fooled you completely. This proves that the artificial humans are not discernable from real humans. Because they
    possess consciousness, they cannot ethically be made to work. They are let out into society with equal human rights, and ABC Corp terminates the production line.
    But wait, just because one cannot tell the difference, doesn't mean they're real. They're still artificial humans, composed of inanimate objects. Shouldn't killing them,
    forcing them to work, and doing anything else to them be ethical because inanimate objects don't deserve human rights? Not under sentientism. Sentientism states the capacity
    to suffer or enjoy life makes harming or helping morally significant. Anything that can experience life like this deserves human rights. The artifical humans have demonstrated
    sentience, and therefore deserve human rights. 
    `;
  } else if (correctCount === 1) {
    summaryMessage = `
    You only got one correct. The artificial humans have convincingly blended in with real humans. This proves that the artificial humans are not discernable from real humans. Because they
    possess consciousness, they cannot ethically be made to work. They are let out into society with equal human rights, and ABC Corp terminates the production line. But wait, just because one cannot tell the difference, doesn't mean they're real.
    They're still artificial humans, composed of inanimate objects. Shouldn't killing them, forcing them to work, and doing anything else to them be ethical because inanimate objects don't 
    deserve human rights? Not under sentientism. Sentientism states the capacity to suffer or enjoy life makes harming or helping morally significant. Anything that can experience life like
    this deserves human rights. The artifical humans have demonstrated sentience, and therefore deserve human rights. 
    `;
  } else if (correctCount === 2) {
    summaryMessage = `
    You got 2 out of 4 correct. The artificial humans have convincingly blended in with real humans. This proves that the artificial humans are not discernable from real humans, 
    and are proven to possess consciousness. Because they possess consciousness, they cannot ethically be made to work. They are let out into society with equal human rights,
    and ABC Corp terminates the production line. But wait, just because one cannot tell the difference, doesn't mean they're real. They're still artificial humans, composed of inanimate objects. Shouldn't killing them,
    forcing them to work, and doing anything else to them be ethical because inanimate objects don't deserve human rights? Not under sentientism. Sentientism states the capacity
    to suffer or enjoy life makes harming or helping morally significant. Anything that can experience life like this deserves human rights. The artifical humans have demonstrated
    sentience, and therefore deserve human rights. 
    `;
  } else if (correctCount === 3) {
    summaryMessage = `
    You got 3 out of 4 correct. Though you had better than expected accuracy, you still got one wrong. Because you couldn't tell with absolute certainty which was which.
    this proves that the artificial humans are not discernable from real humans, and are proven to possess consciousness. Because they possess consciousness, they cannot 
    ethically be made to work. They are let out into society with equal human rights, and ABC Corp terminates the production line. But wait, just because one cannot tell the difference, 
    doesn't mean they're real. They're still artificial humans, composed of inanimate objects. Shouldn't killing them, forcing them to work, and doing anything else to them be
    ethical because inanimate objects don't deserve human rights? Not under sentientism. Sentientism states the capacity to suffer or enjoy life makes harming or helping morally significant.
    Anything that can experience life like this deserves human rights. The artifical humans have demonstrated sentience, and therefore deserve human rights. 
    `;
  }
  summaryText.textContent = summaryMessage;
  summaryText.classList.remove("hidden");
}


document.addEventListener("DOMContentLoaded", () => {
  const personCards = document.querySelectorAll(".person-card");
  assignIdentities(personCards.length);
  personCards.forEach((card, index) => {
    const personIndex = index + 1;
    const pokeBtn = card.querySelector(".poke-btn");
    const questionBtn = card.querySelector(".question-btn");
    const responseBox = card.querySelector(".response-box");
    const questionContainer = document.createElement("div");
    questionContainer.className = "question-container";
    card.appendChild(questionContainer);
    pokeBtn.addEventListener("click", () =>
      handlePoke(personIndex, responseBox)
    );
    questionBtn.addEventListener("click", () =>
      handleQuestion(personIndex, responseBox, questionContainer)
    );
  });
  const submitBtn = document.getElementById("submit-btn");
  submitBtn.addEventListener("click", evaluateGuesses);
});
