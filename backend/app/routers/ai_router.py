import json
from datetime import datetime, timezone

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException

from app.auth import get_current_user
from app.database import get_conversations_collection
from app.models import (
    ConversationRequest,
    ConversationResponse,
    WritingRequest,
    WritingResponse,
    GrammarRequest,
    GrammarResponse,
    GrammarError,
    VocabularyRequest,
    VocabularyResponse,
    PronunciationRequest,
    PronunciationResponse,
    IELTSWritingRequest,
    IELTSWritingResponse,
    IELTSSpeakingRequest,
    IELTSSpeakingResponse,
)
from app.services.gemini_service import gemini_chat, gemini_generate
from app.services.groq_service import groq_chat
from app.services.prompts import (
    CONVERSATION_PROMPT,
    WRITING_PROMPT,
    GRAMMAR_PROMPT,
    VOCABULARY_GENERATE_PROMPT,
    VOCABULARY_EXPLAIN_PROMPT,
    PRONUNCIATION_PROMPT,
    IELTS_WRITING_PROMPT,
    IELTS_SPEAKING_PROMPT,
)

router = APIRouter(prefix="/api/ai", tags=["AI Services"])


def parse_json_response(text: str) -> dict:
    """Parse JSON from AI response, handling markdown code blocks."""
    text = text.strip()
    if text.startswith("```json"):
        text = text[7:]
    elif text.startswith("```"):
        text = text[3:]
    if text.endswith("```"):
        text = text[:-3]
    return json.loads(text.strip())


# ============ Conversation ============

@router.post("/conversation", response_model=ConversationResponse)
async def conversation(
    data: ConversationRequest,
    current_user: dict = Depends(get_current_user),
):
    user_id = str(current_user["_id"])
    conversations = get_conversations_collection()

    # Load or create conversation
    history = []
    conversation_id = data.conversation_id

    if conversation_id:
        conv = await conversations.find_one(
            {"_id": ObjectId(conversation_id), "user_id": user_id}
        )
        if conv:
            history = conv.get("messages", [])

    # Get AI response
    try:
        reply = await gemini_chat(CONVERSATION_PROMPT, data.message, history)
    except Exception as e:
        # Fallback to Groq
        try:
            reply = await groq_chat(CONVERSATION_PROMPT, data.message)
        except Exception:
            raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    # Save conversation
    new_messages = history + [
        {"role": "user", "content": data.message},
        {"role": "assistant", "content": reply},
    ]

    if conversation_id:
        await conversations.update_one(
            {"_id": ObjectId(conversation_id)},
            {"$set": {"messages": new_messages, "updated_at": datetime.now(timezone.utc)}},
        )
    else:
        result = await conversations.insert_one({
            "user_id": user_id,
            "type": "conversation",
            "topic": data.topic or "General",
            "messages": new_messages,
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc),
        })
        conversation_id = str(result.inserted_id)

    # Extract corrections if any
    corrections = []
    if "[Correction:" in reply:
        import re
        corrections = re.findall(r'\[Correction:.*?\]', reply)

    return ConversationResponse(
        reply=reply,
        conversation_id=conversation_id,
        corrections=corrections if corrections else None,
    )


# ============ Writing ============

@router.post("/writing/check", response_model=WritingResponse)
async def check_writing(
    data: WritingRequest,
    current_user: dict = Depends(get_current_user),
):
    prompt = f"{WRITING_PROMPT}\n\nText type: {data.type}\n\nUser's text:\n{data.text}"

    try:
        response_text = await gemini_generate(prompt)
        result = parse_json_response(response_text)
    except json.JSONDecodeError:
        # If JSON parsing fails, return raw response
        return WritingResponse(
            corrected_text=data.text,
            improvements=["Không thể phân tích chi tiết. Vui lòng thử lại."],
            score=None,
            feedback=response_text,
        )
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    return WritingResponse(
        corrected_text=result.get("corrected_text", data.text),
        improvements=result.get("improvements", []),
        score=result.get("score"),
        feedback=result.get("feedback", ""),
    )


# ============ Grammar ============

@router.post("/grammar/check", response_model=GrammarResponse)
async def check_grammar(
    data: GrammarRequest,
    current_user: dict = Depends(get_current_user),
):
    prompt = f"{GRAMMAR_PROMPT}\n\nText to check:\n{data.text}"

    try:
        response_text = await gemini_generate(prompt)
        result = parse_json_response(response_text)
    except json.JSONDecodeError:
        return GrammarResponse(
            errors=[],
            corrected_text=data.text,
            summary="Không thể phân tích. Vui lòng thử lại.",
        )
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    errors = [
        GrammarError(**err) for err in result.get("errors", [])
    ]

    return GrammarResponse(
        errors=errors,
        corrected_text=result.get("corrected_text", data.text),
        summary=result.get("summary", ""),
    )


# ============ Vocabulary ============

@router.post("/vocabulary/generate", response_model=VocabularyResponse)
async def generate_vocabulary(
    data: VocabularyRequest,
    current_user: dict = Depends(get_current_user),
):
    topic = data.topic or "daily life"
    prompt = f"{VOCABULARY_GENERATE_PROMPT}\n\nTopic: {topic}\nLevel: {data.level}\n\nGenerate vocabulary words."

    try:
        response_text = await gemini_generate(prompt)
        result = parse_json_response(response_text)
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    return VocabularyResponse(words=result.get("words", []))


@router.post("/vocabulary/explain", response_model=VocabularyResponse)
async def explain_vocabulary(
    data: VocabularyRequest,
    current_user: dict = Depends(get_current_user),
):
    if not data.word:
        raise HTTPException(status_code=400, detail="Word is required")

    prompt = f"{VOCABULARY_EXPLAIN_PROMPT}\n\nWord to explain: {data.word}\nLevel: {data.level}"

    try:
        response_text = await gemini_generate(prompt)
        result = parse_json_response(response_text)
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    return VocabularyResponse(words=result.get("words", []))


# ============ Pronunciation ============

@router.post("/pronunciation/analyze", response_model=PronunciationResponse)
async def analyze_pronunciation(
    data: PronunciationRequest,
    current_user: dict = Depends(get_current_user),
):
    prompt = f"{PRONUNCIATION_PROMPT}\n\nText/Word to analyze: {data.text}"

    try:
        # Use Groq for faster response
        response_text = await groq_chat(PRONUNCIATION_PROMPT, f"Analyze pronunciation of: {data.text}")
        result = parse_json_response(response_text)
    except Exception:
        # Fallback to Gemini
        try:
            response_text = await gemini_generate(prompt)
            result = parse_json_response(response_text)
        except Exception as e:
            raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    return PronunciationResponse(
        phonetic=result.get("phonetic", ""),
        tips=result.get("tips", []),
        common_mistakes=result.get("common_mistakes", []),
        practice_words=result.get("practice_words", []),
    )


# ============ IELTS ============

@router.post("/ielts/writing", response_model=IELTSWritingResponse)
async def ielts_writing(
    data: IELTSWritingRequest,
    current_user: dict = Depends(get_current_user),
):
    prompt = f"{IELTS_WRITING_PROMPT}\n\nTask type: {data.task_type}\n\nEssay:\n{data.text}"

    try:
        response_text = await gemini_generate(prompt)
        result = parse_json_response(response_text)
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    return IELTSWritingResponse(
        band_score=result.get("band_score", 0),
        task_achievement=result.get("task_achievement", 0),
        coherence_cohesion=result.get("coherence_cohesion", 0),
        lexical_resource=result.get("lexical_resource", 0),
        grammatical_range=result.get("grammatical_range", 0),
        feedback=result.get("feedback", ""),
        improvements=result.get("improvements", []),
    )


@router.post("/ielts/speaking", response_model=IELTSSpeakingResponse)
async def ielts_speaking(
    data: IELTSSpeakingRequest,
    current_user: dict = Depends(get_current_user),
):
    system_prompt = IELTS_SPEAKING_PROMPT.format(part=data.part)
    if data.topic:
        system_prompt += f"\nTopic: {data.topic}"

    try:
        reply = await groq_chat(system_prompt, data.message)
    except Exception:
        try:
            reply = await gemini_chat(system_prompt, data.message)
        except Exception as e:
            raise HTTPException(status_code=503, detail=f"AI service unavailable: {str(e)}")

    return IELTSSpeakingResponse(
        reply=reply,
        feedback=None,
        score_estimate=None,
    )
