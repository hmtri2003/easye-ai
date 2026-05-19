import google.generativeai as genai
from app.config import get_settings

settings = get_settings()


def get_gemini_model(model_name: str = "gemini-2.0-flash"):
    """Get a configured Gemini model instance."""
    genai.configure(api_key=settings.gemini_api_key)
    return genai.GenerativeModel(model_name)


async def gemini_chat(system_prompt: str, user_message: str, history: list = None) -> str:
    """Send a message to Gemini and get a response."""
    model = get_gemini_model()

    # Build conversation history
    messages = []
    if history:
        for msg in history:
            role = "user" if msg["role"] == "user" else "model"
            messages.append({"role": role, "parts": [msg["content"]]})

    chat = model.start_chat(history=messages)

    # Combine system prompt with user message for first message
    full_prompt = f"{system_prompt}\n\nUser message: {user_message}" if not history else user_message

    response = chat.send_message(full_prompt)
    return response.text


async def gemini_generate(prompt: str) -> str:
    """Simple text generation with Gemini."""
    model = get_gemini_model()
    response = model.generate_content(prompt)
    return response.text
