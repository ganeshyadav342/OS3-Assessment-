# Workflow Logic

## Step 1

The user enters a question in the command line.

Example

What is Python?

---

## Step 2

The AI Agent analyzes the user's query.

The agent decides whether a tool is required.

---

## Step 3

If the question is mathematical,

Example

25 * 40

the Calculator Tool is executed.

---

## Step 4

If the question asks for the current date or time,

Example

What is today's date?

the Date & Time Tool is executed.

---

## Step 5

If no tool is required,

Example

Explain Python.

the request is sent to the Ollama Llama 3.2 model.

---

## Step 6

The AI Agent returns the final response to the user.

---

## Workflow Diagram

User

↓

AI Agent

↓

Decision Making

↓

Calculator Tool / Date Tool / Ollama

↓

Final Response