# AI Assistant using n8n and Ollama

## Project Overview

This project is an AI-powered chatbot workflow built using n8n and Ollama. It receives a user's question through a webhook, sends it to the Llama 3.2 model running locally, and returns the AI-generated response.

This project was created for the OS3 AI Engineer Evaluation (L1-03: n8n Workflow with LLM Integration).

---

## Technologies Used

- n8n
- Ollama
- Llama 3.2
- HTTP Request Node
- Webhook

---

## Workflow

User Request
↓
Webhook
↓
Edit Fields (Prepare Prompt)
↓
HTTP Request (Ollama API)
↓
Respond to Webhook
↓
AI Response

---

## Requirements

- Node.js
- n8n
- Ollama
- Llama 3.2 Model

---

## Installation

### Install n8n

npm install -g n8n

Start n8n

n8n

---

### Install Ollama

Download Ollama from:

https://ollama.com/download

---

### Download Llama 3.2

ollama pull llama3.2

---

### Start Ollama

ollama run llama3.2

---

## Running the Project

1. Start Ollama.
2. Start n8n.
3. Import the workflow JSON.
4. Click Execute Workflow.
5. Send a POST request to:

http://127.0.0.1:5678/webhook-test/chat

---

## Sample Request

POST /webhook-test/chat

{
    "message":"What is Python?"
}

---

## Sample Response

{
    "answer":"Python is a high-level programming language used for web development, automation, AI, and data science."
}

---

## Features

- Webhook Trigger
- Prompt Preparation
- Local LLM Integration
- AI Response Generation
- JSON Response
- No Paid APIs Required

---

## Future Improvements

- Conversation Memory
- Error Handling
- Request Logging
- Multiple AI Models
- Chat History