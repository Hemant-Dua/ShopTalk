const micBtn = document.getElementById("micBtn");
const transcriptEl = document.getElementById("transcript");
const listEl = document.getElementById("shoppingList");
const suggestionsEl = document.getElementById("suggestions");
const statusEl = document.getElementById("status");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Speech Recognition not supported in this browser");
}

const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

// Mic button handler
micBtn.addEventListener("click", () => {
  recognition.start();
  micBtn.classList.add("listening");
  micBtn.innerText = "🎤 Listening...";
  statusEl.innerText = "";
});

// Speech result handler
recognition.onresult = async (event) => {
  const text = event.results[0][0].transcript;
  transcriptEl.innerText = `Heard: "${text}"`;

  try {
    const res = await fetch("/api/command", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await res.json();

    // Render list ONLY if backend returned it
    if (data.list) {
      renderList(data.list);
      renderSuggestions([]);
      statusEl.innerText = "Command processed successfully ✔";
    }

    // Render suggestions ONLY if present
    if (data.suggestions && data.suggestions.length > 0) {
      renderSuggestions(data.suggestions);
      statusEl.innerText = "Please choose a more specific item";
    }

    // Handle explicit backend error
    if (data.error && !data.suggestions) {
      statusEl.innerText = data.error;
      renderSuggestions([]);
    }

  } catch (err) {
    console.error(err);
    statusEl.innerText = "Something went wrong";
  }
};

// Speech error handling
recognition.onerror = () => {
  statusEl.innerText = "Could not understand voice input";
};

// Reset mic UI
recognition.onend = () => {
  micBtn.classList.remove("listening");
  micBtn.innerText = "🎤 Tap to Speak";
};

// Render shopping list
function renderList(list = []) {
  listEl.innerHTML = "";

  list.forEach(({ item, quantity }) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item} (${quantity})</span>`;
    listEl.appendChild(li);
  });
}

// Render suggestions
function renderSuggestions(items = []) {
  suggestionsEl.innerHTML = "";

  if (!items.length) return;

  const title = document.createElement("p");
  title.innerHTML = "<strong>Did you mean:</strong>";
  suggestionsEl.appendChild(title);

  const ul = document.createElement("ul");

  items.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    ul.appendChild(li);
  });

  suggestionsEl.appendChild(ul);
}
