import { FALLBACK_QUESTIONS } from '../data/defaultPlan'

const PROVIDER = import.meta.env.VITE_AI_PROVIDER || 'sarvam'
const API_KEY = import.meta.env.VITE_AI_API_KEY || import.meta.env.VITE_SARVAM_API_KEY
const BASE_URL = import.meta.env.VITE_AI_BASE_URL || 'https://api.sarvam.ai/v1'
const AUTH_HEADER = import.meta.env.VITE_AI_AUTH_HEADER || 'api-subscription-key'
const MODEL = import.meta.env.VITE_AI_MODEL || 'sarvam-m'

const SKILL_LABELS = {
  dsa: 'Data Structures & Algorithms',
  react: 'React & Frontend',
  'system-design': 'System Design',
  javascript: 'JavaScript',
  python: 'Python',
  java: 'Java',
  hr: 'HR & Behavioral',
}

function parseQuestionsJSON(text, skill) {
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      return parsed.map((q, i) => ({
        id: `ai-${skill}-${Date.now()}-${i}`,
        question: q.question || q,
        difficulty: q.difficulty || 'Medium',
        topic: q.topic || skill,
        hint: q.hint || '',
        source: 'ai',
        skill,
      }))
    }
  } catch {
    // fall through
  }
  return [{
    id: `ai-${skill}-${Date.now()}`,
    question: text.trim(),
    difficulty: 'Medium',
    topic: skill,
    source: 'ai',
    skill,
  }]
}

function parseJSON(text) {
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (jsonMatch) return JSON.parse(jsonMatch[0])
  throw new Error('No JSON in response')
}

async function chatCompletion(messages, { temperature = 0.7, maxTokens = 2000 } = {}) {
  if (!API_KEY || API_KEY === 'your_sarvam_api_key_here') return null

  const providers = []

  if (PROVIDER === 'sarvam' || import.meta.env.VITE_SARVAM_API_KEY) {
    providers.push({
      url: 'https://api.sarvam.ai/v1/chat/completions',
      headers: { 'api-subscription-key': API_KEY },
      model: 'sarvam-m',
    })
  }

  if (PROVIDER === 'openai' && import.meta.env.VITE_OPENAI_API_KEY) {
    providers.push({
      url: 'https://api.openai.com/v1/chat/completions',
      headers: { Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}` },
      model: 'gpt-4o-mini',
    })
  }

  providers.push({
    url: `${BASE_URL}/chat/completions`,
    headers: { [AUTH_HEADER]: API_KEY },
    model: MODEL,
  })

  providers.push({
    url: `${BASE_URL}/chat/completions`,
    headers: { Authorization: `Bearer ${API_KEY}` },
    model: MODEL,
  })

  for (const p of providers) {
    try {
      const response = await fetch(p.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...p.headers },
        body: JSON.stringify({
          model: p.model,
          messages,
          temperature,
          max_tokens: maxTokens,
        }),
      })
      if (!response.ok) continue
      const data = await response.json()
      return data.choices?.[0]?.message?.content
    } catch {
      continue
    }
  }

  if (PROVIDER === 'gemini' && import.meta.env.VITE_GEMINI_API_KEY?.length > 10) {
    const prompt = messages.map((m) => `${m.role}: ${m.content}`).join('\n')
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    )
    if (response.ok) {
      const data = await response.json()
      return data.candidates[0].content.parts[0].text
    }
  }

  return null
}

function getShuffledFallback(skill, count) {
  const pool = [...(FALLBACK_QUESTIONS[skill] || FALLBACK_QUESTIONS.dsa)]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count).map((q, i) => ({
    ...q,
    id: `${q.id}-${Date.now()}-${i}`,
    skill,
    source: 'curated',
  }))
}

export async function generateQuestions(skill, count = 3, difficulty = 'Mixed') {
  const label = SKILL_LABELS[skill] || skill
  const prompt = `You are a senior tech interviewer at FAANG/top product companies in India.
Generate exactly ${count} real-world interview questions for "${label}".
Difficulty mix: ${difficulty}. Include topics actually asked in 2024-2026 interviews.
Return ONLY a JSON array:
[{"question":"...","difficulty":"Easy|Medium|Hard","topic":"specific topic","hint":"one-line hint"}]`

  try {
    const text = await chatCompletion([{ role: 'user', content: prompt }])
    if (text) return parseQuestionsJSON(text, skill)
  } catch (error) {
    console.warn('AI generation failed:', error.message)
  }

  return getShuffledFallback(skill, count)
}

export async function evaluateAnswer(question, userAnswer, skill) {
  const label = SKILL_LABELS[skill] || skill
  const prompt = `You are an expert ${label} interviewer evaluating a candidate's answer.

Question: ${question}
Candidate's Answer: ${userAnswer}

Evaluate strictly like a real interview. Return ONLY JSON:
{
  "score": <number 1-10>,
  "verdict": "Strong|Average|Needs Work",
  "strengths": ["..."],
  "improvements": ["..."],
  "modelAnswer": "A concise ideal answer in 3-5 sentences",
  "followUp": "One follow-up question interviewer might ask"
}`

  try {
    const text = await chatCompletion(
      [{ role: 'user', content: prompt }],
      { temperature: 0.4, maxTokens: 1500 }
    )
    if (text) return parseJSON(text)
  } catch (error) {
    console.warn('Evaluation failed:', error.message)
  }

  const wordCount = userAnswer.trim().split(/\s+/).length
  const hasExample = /project|experience|built|implemented|worked/i.test(userAnswer)
  const score = Math.min(10, Math.max(3, Math.floor(wordCount / 15) + (hasExample ? 3 : 0)))

  return {
    score,
    verdict: score >= 7 ? 'Strong' : score >= 5 ? 'Average' : 'Needs Work',
    strengths: hasExample ? ['Used real examples'] : ['Attempted the question'],
    improvements: [
      wordCount < 30 ? 'Write a longer, more detailed answer' : 'Add more technical depth',
      'Use STAR method for behavioral questions',
      'Mention specific technologies and measurable outcomes',
    ],
    modelAnswer: 'Structure: Context → Your approach → Real example → Result with metrics. For coding: clarify inputs, brute force, optimize, state complexity.',
    followUp: 'Can you walk me through a specific project where you applied this?',
  }
}

export async function getHint(question, skill) {
  const fallback = Object.values(FALLBACK_QUESTIONS).flat().find((q) => q.question === question)
  if (fallback?.hint) return fallback.hint

  const label = SKILL_LABELS[skill] || skill
  const prompt = `Give a helpful 2-sentence hint (not full answer) for this ${label} interview question: "${question}"`

  try {
    const text = await chatCompletion([{ role: 'user', content: prompt }], { temperature: 0.5, maxTokens: 200 })
    if (text) return text.trim()
  } catch {
    // fall through
  }
  return 'Break the problem into smaller parts. Clarify requirements first, then outline your approach before coding or explaining.'
}

export async function getModelAnswer(question, skill) {
  const label = SKILL_LABELS[skill] || skill
  const prompt = `Provide a concise ideal interview answer (4-6 sentences) for this ${label} question: "${question}". Include key points a strong candidate would mention.`

  try {
    const text = await chatCompletion([{ role: 'user', content: prompt }], { temperature: 0.4, maxTokens: 500 })
    if (text) return text.trim()
  } catch {
    // fall through
  }
  return 'A strong answer covers: problem understanding, structured approach, real project example, trade-offs considered, and measurable outcome (users served, latency reduced, etc.).'
}

export function isAIConfigured() {
  return API_KEY && API_KEY !== 'your_sarvam_api_key_here'
}

export function getActiveProvider() {
  return isAIConfigured() ? PROVIDER : 'curated (offline)'
}
