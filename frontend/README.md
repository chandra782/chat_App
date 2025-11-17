# Chat App (Simplified ChatGPT Clone)

This is a small full-stack project where I built a simple chat interface
similar to ChatGPT. The goal of this project was to understand how
session-based chats work, how to connect a frontend with a backend API,
and how to display structured responses (like tables) coming from an
API.

The project is divided into two folders:

- **backend** → Node.js + Express mock API  
- **frontend** → React + Vite + Tailwind user interface

---

## Features

- Create a new chat session
- Each chat has a unique session ID in the URL
- Sidebar shows all available chat sessions
- Chat window displays conversation history
- Send a message and get a mock bot reply
- Bot reply contains normal text + optional table data
- Light / Dark mode toggle
- Mobile-friendly layout

---

## Backend Overview

The backend does not use any database.  
Everything is stored in a simple `mockData.js` file.

API Endpoints:

- `GET /api/sessions` → List of all chat sessions  
- `GET /api/new-chat` → Generates a new session ID  
- `GET /api/session/:id` → Returns the conversation for that session  
- `POST /api/chat/:id` → Accepts user input and returns a mock response  

Backend runs on: http://localhost:5000


To run backend:
        cd backend
        npm install
        npm start


---

## Frontend Overview

The frontend is built using:

- React (Vite)
- Tailwind CSS
- React Router

Main pages:

- `LandingPage` → Start a new chat  
- `ChatPage` → Actual chat interface  

Main components:

- Sidebar  
- ChatWindow  
- ChatInput  
- TableResponse (for structured bot replies)  
- ThemeToggle  
- AnswerFeedback (👍 👎 buttons)

Frontend runs on:
        http://localhost:5173


To run frontend:
        cd frontend
        npm install
        npm run dev


---

## How It Works (Simple Flow)

1. User opens the app → clicks **Start New Chat**
2. Frontend calls `/api/new-chat`
3. New session ID is created → browser navigates to `/chat/<id>`
4. Sidebar loads all sessions from `/api/sessions`
5. ChatWindow loads conversation from `/api/session/:id`
6. When user types a message:
   - Frontend calls `POST /api/chat/:id`
   - Backend sends a mock bot reply
   - UI displays text + table (if provided)

---

## Project Structure

chat_App/
│
├── backend/
│ ├── server.js
│ ├── mockData.js
│ └── package.json
│
└── frontend/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
├── main.jsx
├── App.jsx
├── index.css
├── pages/
│ ├── LandingPage.jsx
│ └── ChatPage.jsx
└── components/
├── Sidebar.jsx
├── ChatWindow.jsx
├── ChatInput.jsx
├── ThemeToggle.jsx
├── TableResponse.jsx
└── AnswerFeedback.jsx


---

## Why I Built This

Mainly for practice:

- API integration  
- React routing  
- Working with dynamic URLs  
- Tailwind styling  
- Understanding chat UI patterns  
- Managing small full-stack project structure  

---

## Notes

- The backend is only mock data (no DB)
- The chat is not “intelligent” — responses are static
- The purpose is to understand full-stack flow

---

## Future Improvements (If I continue)

- Add database support (MongoDB)
- Actual AI responses using an API
- User authentication
- Delete/edit chats
- Better UI animations

