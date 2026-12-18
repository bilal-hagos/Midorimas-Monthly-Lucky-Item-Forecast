const predictions = [
    "you will miss your train/bus by seconds",
    "you will get stuck behind a painfully slow moving queue",
    "you will have a song you dislike stuck in your head"
];

const luckyItems = [
    "a toy frog",
    "a telephone guide",
    "a maneki-neko (beckoning cat)"
];

const consequences = [
    "your shoelace will untie at the worst moment",
    "every checkout line you choose will stop moving",
    "a song you dislike will loop in your head all day"
];

const chooseRandom = options => {
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
};

const form = document.querySelector("#fortune-form");
const result = document.querySelector("#fortune");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const sign = form.elements.sign.value;
  const month = form.elements.month.value;


  const prediction = chooseRandom(predictions);
  const luckyItem = chooseRandom(luckyItems);
  const consequence = chooseRandom(consequences);

  result.replaceChildren();

  const reading = document.createElement("p");
  const heading = document.createElement("strong");
  heading.textContent = `${sign} — ${month}: `;
  reading.append(heading, `${prediction}. Your lucky item is `);

  const item = document.createElement("strong");
  item.textContent = luckyItem;
  reading.append(item, `. If you leave it behind, ${consequence}.`);

  result.append(reading);

  const signoff = document.createElement("p");
  signoff.textContent = "Keep it with you. If it has not compensated for your bad luck, get a bigger one. The solution is obvious.";

  result.append(signoff);
  form.reset();
});