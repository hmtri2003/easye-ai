const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface FetchOptions extends RequestInit {
  token?: string;
}

async function fetchAPI<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Network error" }));
    throw new Error(error.detail || `HTTP ${response.status}`);
  }

  return response.json();
}

// ============ Auth ============

export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
  avatar_url?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export const authAPI = {
  register: (email: string, password: string, name: string) =>
    fetchAPI<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    }),

  login: (email: string, password: string) =>
    fetchAPI<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  googleAuth: (googleToken: string) =>
    fetchAPI<AuthResponse>("/api/auth/google", {
      method: "POST",
      body: JSON.stringify({ token: googleToken }),
    }),

  getMe: (token: string) =>
    fetchAPI<User>("/api/auth/me", { token }),
};

// ============ AI Services ============

export interface ConversationResponse {
  reply: string;
  conversation_id: string;
  corrections?: string[];
}

export interface WritingResponse {
  corrected_text: string;
  improvements: string[];
  score?: number;
  feedback: string;
}

export interface GrammarError {
  original: string;
  corrected: string;
  explanation: string;
  rule: string;
}

export interface GrammarResponse {
  errors: GrammarError[];
  corrected_text: string;
  summary: string;
}

export interface VocabularyWord {
  word: string;
  pronunciation: string;
  meaning_vi: string;
  meaning_en: string;
  example: string;
  synonyms: string[];
}

export interface VocabularyResponse {
  words: VocabularyWord[];
}

export interface PronunciationResponse {
  phonetic: string;
  tips: string[];
  common_mistakes: string[];
  practice_words: string[];
}

export interface IELTSWritingResponse {
  band_score: number;
  task_achievement: number;
  coherence_cohesion: number;
  lexical_resource: number;
  grammatical_range: number;
  feedback: string;
  improvements: string[];
}

export interface IELTSSpeakingResponse {
  reply: string;
  feedback?: string;
  score_estimate?: number;
}

export const aiAPI = {
  conversation: (token: string, message: string, conversationId?: string, topic?: string) =>
    fetchAPI<ConversationResponse>("/api/ai/conversation", {
      method: "POST",
      token,
      body: JSON.stringify({ message, conversation_id: conversationId, topic }),
    }),

  checkWriting: (token: string, text: string, type: string = "general") =>
    fetchAPI<WritingResponse>("/api/ai/writing/check", {
      method: "POST",
      token,
      body: JSON.stringify({ text, type }),
    }),

  checkGrammar: (token: string, text: string) =>
    fetchAPI<GrammarResponse>("/api/ai/grammar/check", {
      method: "POST",
      token,
      body: JSON.stringify({ text }),
    }),

  generateVocabulary: (token: string, topic: string, level: string = "intermediate") =>
    fetchAPI<VocabularyResponse>("/api/ai/vocabulary/generate", {
      method: "POST",
      token,
      body: JSON.stringify({ topic, level }),
    }),

  explainWord: (token: string, word: string) =>
    fetchAPI<VocabularyResponse>("/api/ai/vocabulary/explain", {
      method: "POST",
      token,
      body: JSON.stringify({ word }),
    }),

  analyzePronunciation: (token: string, text: string) =>
    fetchAPI<PronunciationResponse>("/api/ai/pronunciation/analyze", {
      method: "POST",
      token,
      body: JSON.stringify({ text }),
    }),

  ieltsWriting: (token: string, text: string, taskType: string = "task2") =>
    fetchAPI<IELTSWritingResponse>("/api/ai/ielts/writing", {
      method: "POST",
      token,
      body: JSON.stringify({ text, task_type: taskType }),
    }),

  ieltsSpeaking: (token: string, message: string, part: number = 1, topic?: string) =>
    fetchAPI<IELTSSpeakingResponse>("/api/ai/ielts/speaking", {
      method: "POST",
      token,
      body: JSON.stringify({ message, part, topic }),
    }),
};
