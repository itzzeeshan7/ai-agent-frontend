# AI Agent Backend

## What is this project?

This is the backend server for the AI Agent chat app. It receives messages from the frontend, processes them, and sends back answers.

## How does it work?

1. The frontend sends your message to this backend via an API request.
2. The backend tries to calculate the answer if your message is a math expression.
3. If the expression is valid, it calculates and returns the numeric answer.
4. If it’s not a math expression or invalid, the backend sends the message to an AI model (Groq's LLaMA 3).
5. The AI model replies with an answer.
6. The backend sends this answer back to the frontend.

## Technologies used

- **Node.js** — runs JavaScript on the server.
- **Express.js** — web framework to create the API.
- **dotenv** — loads secret keys (like the AI API key) from a `.env` file.
- **cors** — allows the frontend app running on another port to connect to this backend.
- **Groq SDK** — used to communicate with the AI model.

## How to run the backend

1. Clone the repository:

```bash
git clone https://github.com/itzzeeshan7/ai-agent-backend.git
cd ai-agent-backend
