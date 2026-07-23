# AI Agent with Tool Calling

## Project Overview

This project is an AI Agent built using LangChain and Ollama. The agent can understand user queries, decide whether to use a tool or answer directly using the LLM, and return the final response.

The project uses a locally running Llama 3.2 model through Ollama, so no paid API is required.

---

## Features

- AI Agent using LangChain
- Local LLM using Ollama
- Calculator Tool
- Date & Time Tool
- Automatic Tool Selection
- Error Handling
- Interactive Command Line Interface

---

## Technologies Used

- Python
- LangChain
- LangGraph
- Ollama
- Llama 3.2

---

## Project Structure

L2-AI-Agent/

├── app.py
├── agent.py
├── tools.py
├── prompts.py
├── requirements.txt
├── sample_outputs.txt
├── README.md
└── screenshots/

---

## Installation

### Install dependencies

pip install -r requirements.txt

---

### Start Ollama

ollama run llama3.2

---

### Run the application

python app.py

---

## Sample Questions

What is Python?

25 * 40

100 / 5

What is today's date?

---

## Sample Output

You: 25 * 40

Agent: 1000

---

## Future Improvements

- Weather Tool
- Wikipedia Tool
- File Search Tool
- Web Search Tool
- Memory Support
- REST API Integration