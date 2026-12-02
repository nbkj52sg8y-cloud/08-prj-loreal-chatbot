# Project 8: L'Oréal Chatbot

L’Oréal is exploring the power of AI, and your job is to showcase what's possible. Your task is to build a chatbot that helps users discover and understand L’Oréal’s extensive range of products—makeup, skincare, haircare, and fragrances—as well as provide personalized routines and recommendations.

## 🚀 Launch via GitHub Codespaces

1. In the GitHub repo, click the **Code** button and select **Open with Codespaces → New codespace**.
2. Once your codespace is ready, open the `index.html` file via the live preview.

## ☁️ Cloudflare Note

Set `WORKER_URL` in `script.js` to the class-hosted Cloudflare Worker URL before sending chat messages. The browser sends the conversation as a `messages` array and displays the reply from `data.choices[0].message.content`.

Never put an OpenAI API key in the frontend or this repository. The Worker should store it as a Cloudflare secret named `OPENAI_API_KEY`.

Enjoy building your L’Oréal beauty assistant! 💄
