from langchain.tools import tool
from datetime import datetime


@tool
def calculator(expression: str) -> str:
    """
    Evaluate a mathematical expression.
    Example: 25+10, 50/2, 12*8
    """
    try:
        result = eval(expression)
        return str(result)
    except Exception:
        return "Invalid mathematical expression."


@tool
def current_datetime(_: str = "") -> str:
    """
    Returns the current date and time.
    """
    now = datetime.now()
    return now.strftime("%d-%m-%Y %I:%M:%S %p")