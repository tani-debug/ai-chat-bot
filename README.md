# ai-chat-bot
AI-powered chatbot built with React.js, Google Gemini API, Tailwind CSS, and local storage with error handling.

# 🤖 AI Chatbot

An AI-powered chatbot built with **React.js** and the **Google Gemini API**. The application provides an interactive conversational experience with a responsive UI, chat history persistence, and error handling.

## 🚀 Features

* AI-powered responses using Google Gemini API
* Responsive chatbot interface
* Create and manage conversations
* Persistent chat history using Local Storage
* Error handling for API requests
* Dynamic message rendering
* Responsive design for desktop and mobile devices
* Modern UI built with Tailwind CSS

## 🛠️ Tech Stack

* **React.js**
* **JavaScript**
* **Google Gemini API**
* **Tailwind CSS**
* **Local Storage**
* **Vite**

## 📁 Project Structure

```text
src/
├── components/
├── App.jsx
└── ...
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/ai-chatbot.git
```

Navigate to the project directory:

```bash
cd ai-chatbot
```

Install dependencies:

```bash
npm install
```

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

Replace `your_gemini_api_key` with your Gemini API key.

> **Note:** Never commit your `.env` file or expose your API key publicly.

## ▶️ Run Locally

Start the development server:

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

## 🌐 Deployment

The application can be deployed using platforms such as **Vercel**.

When deploying, add the following environment variable to your hosting platform:

```text
VITE_GEMINI_API_KEY
```

## 📌 Future Improvements

* Add user authentication
* Add database-based chat history
* Improve conversation management
* Add streaming AI responses
* Secure Gemini API calls through a backend/serverless function

