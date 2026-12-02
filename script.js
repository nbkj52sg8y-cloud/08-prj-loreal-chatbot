// Replace this with the class-hosted Cloudflare Worker URL.
const WORKER_URL = "PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE";

/* DOM elements */
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatWindow = document.getElementById("chatWindow");
const sendBtn = document.getElementById("sendBtn");

// Keep the conversation so the assistant can use earlier messages for context.
const messages = [];

// Add a clearly labeled message without interpreting it as HTML.
function addMessage(sender, text, className) {
  const message = document.createElement("div");
  message.className = `msg ${className}`;

  const label = document.createElement("strong");
  label.textContent = `${sender}: `;
  message.appendChild(label);

  const content = document.createElement("span");
  content.textContent = text;
  message.appendChild(content);

  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return content;
}

addMessage(
  "L'Oréal Beauty Assistant",
  "Hi! Ask me about L'Oréal products, routines, or recommendations.",
  "ai",
);

/* Send each message to the class-hosted Cloudflare Worker. */
chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const text = userInput.value.trim();
  if (!text) return;

  addMessage("You", text, "user");
  messages.push({ role: "user", content: text });
  userInput.value = "";

  if (WORKER_URL === "PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE") {
    addMessage(
      "L'Oréal Beauty Assistant",
      "The chat is not connected yet. Add your class Cloudflare Worker URL in script.js.",
      "ai",
    );
    return;
  }

  const loadingMessage = addMessage(
    "L'Oréal Beauty Assistant",
    "Thinking...",
    "ai",
  );
  sendBtn.disabled = true;
  userInput.disabled = true;

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error(`The chat service returned status ${response.status}.`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) {
      throw new Error("The chat service returned an empty response.");
    }

    loadingMessage.textContent = reply;
    messages.push({ role: "assistant", content: reply });
  } catch (error) {
    loadingMessage.textContent =
      "Sorry, I couldn't get a response. Please check the Worker URL and try again.";
    console.error("Chat request failed:", error);
  } finally {
    sendBtn.disabled = false;
    userInput.disabled = false;
    userInput.focus();
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }
});
