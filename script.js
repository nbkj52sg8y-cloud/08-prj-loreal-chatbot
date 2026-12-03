/* DOM elements */
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatWindow = document.getElementById("chatWindow");

// Keep conversation details in memory while this page stays open.
const conversationHistory = [];
let userName = "";
let lastBeautyTopic = "";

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

// Create a response based on common beauty-related words.
function getLocalReply(text) {
  const question = text.toLowerCase();
  const nameMatch = text.match(/\bmy name is\s+([a-z][a-z'-]*)\b/i);
  if (nameMatch) userName = nameMatch[1];

  const previousQuestions = conversationHistory
    .filter((message) => message.role === "user")
    .map((message) => message.content);

  if (/\b(what is|what's|do you remember)\s+my name\b/i.test(text)) {
    return userName
      ? `Your name is ${userName}. I’ll remember it during this chat.`
      : "You haven't told me your name yet. You can say, “My name is …” and I’ll remember it during this chat.";
  }

  if (/\b(what did i ask|what was my (last )?question|what did we discuss|what did we talk about)\b/i.test(text)) {
    const previousQuestion = previousQuestions[previousQuestions.length - 1];
    return previousQuestion
      ? `Your previous question was: “${previousQuestion}”`
      : "This is the first question in our chat, so there isn't an earlier question to refer to yet.";
  }

  if (/^(hi|hello|hey)\b/i.test(text)) {
    return userName
      ? `Hi, ${userName}! What beauty topic can I help you with?`
      : "Hi! What beauty topic can I help you with?";
  }

  const isFollowUp =
    /\b(it|that|those|them|more|again|one|which|what about)\b/.test(question) ||
    /\b(recommend|recommendation)\b/.test(question);
  const isBeautyRelated =
    /\b(beauty|makeup|cosmetic|skincare|skin care|skin|hair|hairstyle|shampoo|conditioner|fragrance|perfume|routine|product|l'oréal|loreal|recommend|recommendation|foundation|mascara|lipstick|sunscreen|moisturizer|cleanser)\b/.test(
      question,
    ) ||
    (Boolean(lastBeautyTopic) && isFollowUp);

  if (nameMatch && !isBeautyRelated) {
    return `Nice to meet you, ${userName}! I’ll remember your name during this chat. What beauty topic can I help you with?`;
  }

  if (!isBeautyRelated) {
    return "I can help with L'Oréal products, beauty routines, recommendations, and beauty topics like makeup, skincare, haircare, and fragrance. What would you like to know?";
  }

  const topicPatterns = {
    skincare: /\b(skin|skincare|skin care|cleanser|moisturizer|sunscreen)\b/,
    haircare: /\b(hair|hairstyle|shampoo|conditioner)\b/,
    makeup: /\b(makeup|cosmetic|foundation|mascara|lipstick)\b/,
    fragrance: /\b(fragrance|perfume)\b/,
  };
  const currentTopic = Object.keys(topicPatterns).find((topic) =>
    topicPatterns[topic].test(question),
  );
  const topic = currentTopic || (isFollowUp ? lastBeautyTopic : "");

  if (topic) lastBeautyTopic = topic;
  const personalGreeting = userName ? `${userName}, ` : "";

  if (topic === "skincare") {
    return `${personalGreeting}for a simple skincare routine, start with a gentle cleanser, moisturizer, and daytime sunscreen. Choose products for your skin type, follow the package directions, and introduce new products one at a time.`;
  }

  if (topic === "haircare") {
    return `${personalGreeting}for a basic haircare routine, choose shampoo and conditioner for your hair type and concerns. If you use heat styling, consider a heat protectant and follow its label directions.`;
  }

  if (topic === "makeup") {
    return `${personalGreeting}for makeup recommendations, think about the finish and coverage you prefer, as well as your skin type and the occasion. Share those details and I can help narrow down what to look for in L'Oréal products.`;
  }

  if (topic === "fragrance") {
    return `${personalGreeting}fragrance is personal, so consider whether you prefer fresh, floral, woody, or warmer scents. If possible, try a fragrance on skin and give it time to develop before deciding.`;
  }

  if (nameMatch) {
    return `Nice to meet you, ${userName}! I’ll remember your name during this chat. Tell me whether you’re interested in makeup, skincare, haircare, or fragrance.`;
  }

  return `${personalGreeting}I can help you explore L'Oréal products and beauty routines. Tell me the category you're interested in—makeup, skincare, haircare, or fragrance—and what you're looking for.`;
}

addMessage(
  "L'Oréal Beauty Assistant",
  "Hi! I can help with L'Oréal products, beauty routines, recommendations, and beauty topics. What would you like to know?",
  "ai",
);

/* Capture the user's message and display a chatbot reply. */
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = userInput.value.trim();
  if (!text) return;

  const reply = getLocalReply(text);
  conversationHistory.push(
    { role: "user", content: text },
    { role: "assistant", content: reply },
  );

  chatWindow.replaceChildren();
  addMessage("You", text, "user");
  userInput.value = "";
  addMessage("L'Oréal Beauty Assistant", reply, "ai");
  userInput.focus();
});
