from langchain_ollama import ChatOllama
from langgraph.prebuilt import create_react_agent

from tools import calculator, current_datetime

llm = ChatOllama(
    model="llama3.2",
    temperature=0
)

tools = [calculator, current_datetime]

agent = create_react_agent(
    model=llm,
    tools=tools
)