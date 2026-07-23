from agent import agent

print("=" * 50)
print("AI Agent Started")
print("Type 'exit' to quit")
print("=" * 50)

while True:
    query = input("\nYou: ").strip()

    if query.lower() == "exit":
        print("Goodbye!")
        break

    if not query:
        print("Please enter a question.")
        continue

    try:
        result = agent.invoke(
            {
                "messages": [
                    {
                        "role": "user",
                        "content": query
                    }
                ]
            }
        )

        print("\nAgent:", result["messages"][-1].content)

    except Exception as e:
        print("\nError:", e)
        print("Please make sure Ollama is running.")