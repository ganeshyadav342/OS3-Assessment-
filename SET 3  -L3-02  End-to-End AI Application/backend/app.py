from fastapi import FastAPI
from pydantic import BaseModel

from agent import agent

app = FastAPI(
    title="AI Agent API",
    description="End-to-End AI Application",
    version="1.0"
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {"message": "AI Agent API is running"}


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        result = agent.invoke(
            {
                "messages": [
                    {
                        "role": "user",
                        "content": request.message
                    }
                ]
            }
        )

        return {
            "response": result["messages"][-1].content
        }

    except Exception as e:
        return {
            "error": str(e)
        }