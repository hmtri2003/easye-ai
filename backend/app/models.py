from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ============ Auth Models ============

class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    name: str = Field(min_length=2)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class GoogleAuthRequest(BaseModel):
    token: str  # Google ID token from frontend


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    created_at: datetime
    avatar_url: Optional[str] = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# ============ AI Service Models ============

class ConversationMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class ConversationRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None
    topic: Optional[str] = None


class ConversationResponse(BaseModel):
    reply: str
    conversation_id: str
    corrections: Optional[List[str]] = None


class WritingRequest(BaseModel):
    text: str
    type: str = "general"  # general, email, essay, report


class WritingResponse(BaseModel):
    corrected_text: str
    improvements: List[str]
    score: Optional[int] = None
    feedback: str


class GrammarRequest(BaseModel):
    text: str


class GrammarError(BaseModel):
    original: str
    corrected: str
    explanation: str
    rule: str


class GrammarResponse(BaseModel):
    errors: List[GrammarError]
    corrected_text: str
    summary: str


class VocabularyRequest(BaseModel):
    topic: Optional[str] = None
    word: Optional[str] = None
    level: str = "intermediate"  # beginner, intermediate, advanced


class VocabularyWord(BaseModel):
    word: str
    pronunciation: str
    meaning_vi: str
    meaning_en: str
    example: str
    synonyms: List[str] = []


class VocabularyResponse(BaseModel):
    words: List[VocabularyWord]


class PronunciationRequest(BaseModel):
    text: str


class PronunciationResponse(BaseModel):
    phonetic: str
    tips: List[str]
    common_mistakes: List[str]
    practice_words: List[str]


class IELTSWritingRequest(BaseModel):
    text: str
    task_type: str = "task2"  # task1, task2


class IELTSWritingResponse(BaseModel):
    band_score: float
    task_achievement: float
    coherence_cohesion: float
    lexical_resource: float
    grammatical_range: float
    feedback: str
    improvements: List[str]


class IELTSSpeakingRequest(BaseModel):
    message: str
    part: int = 1  # 1, 2, 3
    topic: Optional[str] = None


class IELTSSpeakingResponse(BaseModel):
    reply: str
    feedback: Optional[str] = None
    score_estimate: Optional[float] = None
