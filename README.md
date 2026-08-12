<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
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

>>>>>>> a54a058d6e6c98bcbbee50795ceff264b685e6f2
