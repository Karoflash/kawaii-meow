const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");

const cat1 = document.getElementById("cat1");
const cat2 = document.getElementById("cat2");
const cat3 = document.getElementById("cat3");

const miniCat = document.getElementById("miniCat");
const exampleButtons = document.querySelectorAll(".example");

const factButton = document.getElementById("factButton");
const randomFact = document.getElementById("randomFact");

const loadFactsButton = document.getElementById("loadFactsButton");
const loadBreedsButton = document.getElementById("loadBreedsButton");

const apiFacts = document.getElementById("apiFacts");
const apiBreeds = document.getElementById("apiBreeds");

const quizAnswers = document.querySelectorAll(".quiz-answer");
const quizResult = document.getElementById("quizResult");

cat1.src = `https://cataas.com/cat?${Date.now()}`;
cat2.src = `https://cataas.com/cat/cute?${Date.now()}`;
cat3.src = `https://cataas.com/cat/says/Mjau?fontSize=40&fontColor=Pink&${Date.now()}`;

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = `msg ${type}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function showHelp() {
  addMessage(
    "Du kan skriva: fakta, kort fakta, flera fakta, raser eller 10 raser. Cat Fact API kan bara ge kattfakta och kattraser 🐱",
    "bot"
  );
}

async function getRandomCatFact(maxLength) {
  let url = "https://catfact.ninja/fact";

  if (maxLength) {
    url += `?max_length=${maxLength}`;
  }

  const response = await fetch(url);
  const data = await response.json();

  return data.fact;
}

async function getManyCatFacts(limit) {
  const response = await fetch(`https://catfact.ninja/facts?limit=${limit}`);
  const data = await response.json();

  return data.data;
}

async function getCatBreeds(limit) {
  const response = await fetch(`https://catfact.ninja/breeds?limit=${limit}`);
  const data = await response.json();

  return data.data;
}

async function handleApiAction(action) {
  addMessage(`Du valde: ${action}`, "user");
  addMessage("Mjau... hämtar från Cat Fact API 🐾", "bot");

  try {
    if (action === "fact") {
      const fact = await getRandomCatFact();
      chat.lastChild.textContent = `Kattfakta: ${fact} 🐱`;
    }

    if (action === "shortFact") {
      const fact = await getRandomCatFact(80);
      chat.lastChild.textContent = `Kort kattfakta: ${fact} 🐱`;
    }

    if (action === "facts") {
      const facts = await getManyCatFacts(5);
      chat.lastChild.textContent =
        "Här är flera kattfakta: " +
        facts.map((item) => item.fact).join(" 🐾 ");
    }

    if (action === "breeds") {
      const breeds = await getCatBreeds(5);
      chat.lastChild.textContent =
        "Här är några kattraser: " +
        breeds.map((cat) => `${cat.breed} från ${cat.country}`).join(", ") +
        ".";
    }

    if (action === "manyBreeds") {
      const breeds = await getCatBreeds(10);
      chat.lastChild.textContent =
        "Här är 10 kattraser: " +
        breeds.map((cat) => `${cat.breed} från ${cat.country}`).join(", ") +
        ".";
    }

    if (action === "help") {
      chat.lastChild.textContent =
        "Du kan använda API:t till: en random fakta, kort fakta, flera fakta, några kattraser eller 10 kattraser 🐱";
    }
  } catch (error) {
    chat.lastChild.textContent = "Något gick fel med Cat Fact API 😿";
  }
}

async function handleTextQuestion(question) {
  const lowerQuestion = question.toLowerCase();

  addMessage(question, "user");
  input.value = "";

  if (
    lowerQuestion.includes("hjälp") ||
    lowerQuestion.includes("vad kan") ||
    lowerQuestion.includes("help")
  ) {
    showHelp();
    return;
  }

  if (
    lowerQuestion.includes("kort") ||
    lowerQuestion.includes("short")
  ) {
    await handleApiAction("shortFact");
    return;
  }

  if (
    lowerQuestion.includes("flera") ||
    lowerQuestion.includes("många fakta") ||
    lowerQuestion.includes("facts")
  ) {
    await handleApiAction("facts");
    return;
  }

  if (
    lowerQuestion.includes("10") &&
    (
      lowerQuestion.includes("ras") ||
      lowerQuestion.includes("raser") ||
      lowerQuestion.includes("breed")
    )
  ) {
    await handleApiAction("manyBreeds");
    return;
  }

  if (
    lowerQuestion.includes("ras") ||
    lowerQuestion.includes("raser") ||
    lowerQuestion.includes("breed") ||
    lowerQuestion.includes("kattras")
  ) {
    await handleApiAction("breeds");
    return;
  }

  if (
    lowerQuestion.includes("fakta") ||
    lowerQuestion.includes("fact")
  ) {
    await handleApiAction("fact");
    return;
  }

  addMessage(
    "Mjau, Cat Fact API förstår inte fria frågor 😿 Testa att skriva: fakta, kort fakta, flera fakta, raser eller 10 raser.",
    "bot"
  );
}

function showFactsOnPage(facts) {
  apiFacts.innerHTML = "";

  facts.forEach((item) => {
    const card = document.createElement("div");
    card.className = "fact-card";

    const title = document.createElement("h3");
    title.textContent = "🐾 Kattfakta";

    const text = document.createElement("p");
    text.textContent = item.fact;

    card.appendChild(title);
    card.appendChild(text);
    apiFacts.appendChild(card);
  });
}

function showBreedsOnPage(breeds) {
  apiBreeds.innerHTML = "";

  breeds.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "breed-card";

    const title = document.createElement("h3");
    title.textContent = cat.breed;

    const country = document.createElement("p");
    country.textContent = `Land: ${cat.country}`;

    const origin = document.createElement("p");
    origin.textContent = `Ursprung: ${cat.origin}`;

    const coat = document.createElement("p");
    coat.textContent = `Päls: ${cat.coat}`;

    const pattern = document.createElement("p");
    pattern.textContent = `Mönster: ${cat.pattern}`;

    card.appendChild(title);
    card.appendChild(country);
    card.appendChild(origin);
    card.appendChild(coat);
    card.appendChild(pattern);

    apiBreeds.appendChild(card);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const question = input.value.trim();
  if (!question) return;

  await handleTextQuestion(question);
});

exampleButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const action = button.dataset.action;
    await handleApiAction(action);
  });
});

factButton.addEventListener("click", async () => {
  randomFact.textContent = "Hämtar kattfakta från API:t... 🐾";

  try {
    const fact = await getRandomCatFact();
    randomFact.textContent = fact;
  } catch (error) {
    randomFact.textContent = "Kunde inte hämta kattfakta just nu 😿";
  }
});

loadFactsButton.addEventListener("click", async () => {
  apiFacts.innerHTML = "<p>Hämtar fakta från API:t... 🐾</p>";

  try {
    const facts = await getManyCatFacts(8);
    showFactsOnPage(facts);
  } catch (error) {
    apiFacts.innerHTML = "<p>Kunde inte hämta fakta 😿</p>";
  }
});

loadBreedsButton.addEventListener("click", async () => {
  apiBreeds.innerHTML = "<p>Hämtar kattraser från API:t... 🐾</p>";

  try {
    const breeds = await getCatBreeds(8);
    showBreedsOnPage(breeds);
  } catch (error) {
    apiBreeds.innerHTML = "<p>Kunde inte hämta kattraser 😿</p>";
  }
});

miniCat.addEventListener("click", async () => {
  addMessage("Mini Neko hämtar en kattfakta från API:t... 🐱", "bot");

  try {
    const fact = await getRandomCatFact();
    addMessage(`Mini Neko säger: ${fact} 💖`, "bot");
  } catch (error) {
    addMessage("Mini Neko kunde inte hämta fakta just nu 😿", "bot");
  }
});

quizAnswers.forEach((button) => {
  button.addEventListener("click", () => {
    const isCorrect = button.dataset.correct === "true";

    if (isCorrect) {
      quizResult.textContent =
        "Rätt! 😻 Cat Fact API:t kan hämta kattfakta och kattraser.";
    } else {
      quizResult.textContent =
        "Inte riktigt 😿 Rätt svar är kattfakta och kattraser.";
    }
  });
});