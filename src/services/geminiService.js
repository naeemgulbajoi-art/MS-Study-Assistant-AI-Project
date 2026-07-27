/**
 * MS Study Assistant AI - Gemini Service
 * Handles live requests to Google Gemini API with fallback mock generators for instant testing.
 */

// Key for stored API Key in localStorage
export const API_KEY_STORAGE_KEY = 'ms_study_ai_gemini_key';
export const MODEL_STORAGE_KEY = 'ms_study_ai_model';

export const DEFAULT_MODEL = 'gemini-2.5-flash';

export const AVAILABLE_MODELS = [
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash (Fast & Recommended)' },
  { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro (Deep Reasoning)' },
  { id: 'gemini-2.0-flash-lite', name: 'Gemini 2.0 Flash Lite (Ultra Speed)' }
];

export const getStoredApiKey = () => {
  return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
};

export const setStoredApiKey = (key) => {
  if (key) {
    localStorage.setItem(API_KEY_STORAGE_KEY, key.trim());
  } else {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
  }
};

export const getStoredModel = () => {
  return localStorage.getItem(MODEL_STORAGE_KEY) || DEFAULT_MODEL;
};

export const setStoredModel = (model) => {
  localStorage.setItem(MODEL_STORAGE_KEY, model);
};

/**
 * Call Gemini REST API directly
 */
async function callGeminiApi(prompt, systemInstruction = '', apiKey = getStoredApiKey(), model = getStoredModel()) {
  if (!apiKey) {
    throw new Error('NO_API_KEY');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const payload = {
    contents: [
      {
        parts: [
          { text: prompt }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 2048,
    }
  };

  if (systemInstruction) {
    payload.systemInstruction = {
      parts: [{ text: systemInstruction }]
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData.error?.message || `HTTP error! status: ${response.status}`;
    throw new Error(errorMsg);
  }

  const data = await response.json();
  const candidate = data.candidates?.[0];
  if (!candidate || !candidate.content?.parts?.[0]?.text) {
    throw new Error('Empty response received from Gemini API.');
  }

  return candidate.content.parts[0].text;
}

/**
 * Summarize Notes
 */
export async function summarizeNotes(notesText, apiKey = getStoredApiKey(), model = getStoredModel()) {
  if (!notesText.trim()) {
    throw new Error('Please enter some study notes to summarize.');
  }

  const prompt = `You are an expert University Study Assistant. Please analyze the following lecture notes and generate a structured, executive study summary.

LECTURE NOTES:
${notesText}

REQUIREMENTS:
1. Executive Summary (2-3 concise sentences giving an overarching view).
2. Key Takeaways & Core Concepts (bullet points with bold terms).
3. Critical Formulas / Rules / Principles (if applicable, formatted clearly).
4. Recommended Exam Highlights (what professors commonly test on this topic).
5. Fast Revision Glossary (key terms and short 1-sentence definitions).

Format your output nicely with Markdown headers, lists, and bold text.`;

  try {
    if (apiKey) {
      return await callGeminiApi(prompt, "You are MS Study Assistant AI, a helpful, precise academic tutor.", apiKey, model);
    }
  } catch (err) {
    if (err.message === 'NO_API_KEY') {
      // Fallback mock summary
      return generateMockSummary(notesText);
    }
    console.warn('Gemini API call failed, falling back to mock response:', err);
    return generateMockSummary(notesText, `Note: Live API encountered an error (${err.message}). Showing intelligent demo output:`);
  }

  return generateMockSummary(notesText);
}

/**
 * Explain Concept
 */
export async function explainConcept(concept, notesContext = '', detailLevel = 'standard', apiKey = getStoredApiKey(), model = getStoredModel()) {
  if (!concept.trim()) {
    throw new Error('Please enter a specific concept or question to explain.');
  }

  const prompt = `You are an intuitive University Professor. Explain the concept "${concept}" clearly for a university student.

${notesContext ? `CONTEXT FROM STUDENT'S NOTES:\n${notesContext}\n` : ''}
DETAIL LEVEL PREFERENCE: ${detailLevel} (Options: simple, standard, deep-dive)

REQUIREMENTS:
1. Clear Intuitive Definition (No unnecessary jargon).
2. The "ELI5 / Simple Analogy" (Relate it to everyday life).
3. Step-by-Step Breakdown or Mechanism.
4. Real-World Application or Case Study.
5. Common Pitfalls / Mistakes students make on exam questions regarding this concept.

Format with clear Markdown sections.`;

  try {
    if (apiKey) {
      return await callGeminiApi(prompt, "You are MS Study Assistant AI.", apiKey, model);
    }
  } catch (err) {
    if (err.message !== 'NO_API_KEY') console.warn('API error fallback:', err);
    return generateMockExplanation(concept);
  }

  return generateMockExplanation(concept);
}

/**
 * Generate Quiz (Returns JSON structure of questions)
 */
export async function generateQuiz(notesText, count = 4, apiKey = getStoredApiKey(), model = getStoredModel()) {
  if (!notesText.trim()) {
    throw new Error('Please paste your study notes first to generate a quiz.');
  }

  const prompt = `Generate a high-yield ${count}-question university exam quiz based strictly on these notes.

NOTES:
${notesText}

CRITICAL: Return ONLY a valid JSON object matching this exact format, with no raw text surrounding it or markdown code fences outside JSON:
{
  "title": "Quiz Title based on notes",
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Detailed explanation of why Option A is correct and others are wrong."
    }
  ]
}`;

  try {
    if (apiKey) {
      const rawText = await callGeminiApi(prompt, "You return strict JSON formatted quiz data.", apiKey, model);
      // Clean JSON string
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
  } catch (err) {
    if (err.message !== 'NO_API_KEY') console.warn('Quiz API error fallback:', err);
  }

  return generateMockQuiz(notesText);
}

/**
 * Generate Flashcards
 */
export async function generateFlashcards(notesText, count = 6, apiKey = getStoredApiKey(), model = getStoredModel()) {
  if (!notesText.trim()) {
    throw new Error('Please paste your study notes to generate flashcards.');
  }

  const prompt = `Create ${count} key study flashcards from the following notes.

NOTES:
${notesText}

CRITICAL: Return ONLY a valid JSON array of objects, with no additional text:
[
  {
    "id": 1,
    "front": "Term or Question on Front of Card",
    "back": "Clear concise answer or definition on Back of Card",
    "tag": "Key Topic"
  }
]`;

  try {
    if (apiKey) {
      const rawText = await callGeminiApi(prompt, "You return strict JSON arrays.", apiKey, model);
      const jsonMatch = rawText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    }
  } catch (err) {
    if (err.message !== 'NO_API_KEY') console.warn('Flashcards API error fallback:', err);
  }

  return generateMockFlashcards(notesText);
}

/**
 * Ask AI Tutor Chat
 */
export async function askAITutor(question, notesContext = '', chatHistory = [], apiKey = getStoredApiKey(), model = getStoredModel()) {
  if (!question.trim()) throw new Error('Please enter a question for the AI Tutor.');

  const systemInstruction = `You are MS Study Assistant AI, an empathetic, top-tier university tutor.
You help students understand their coursework, answer follow-up questions, solve problems step-by-step, and prepare for finals.
${notesContext ? `Current Study Notes Context:\n${notesContext}` : ''}`;

  let fullPrompt = `Student Question: ${question}\n\nProvide a supportive, clear, academic yet accessible answer with examples where appropriate.`;

  try {
    if (apiKey) {
      return await callGeminiApi(fullPrompt, systemInstruction, apiKey, model);
    }
  } catch (err) {
    if (err.message !== 'NO_API_KEY') console.warn('Ask AI fallback:', err);
  }

  return `### 💡 AI Tutor Response

Great question! Regarding **"${question}"**:

${notesContext ? `Based on your notes, ` : ''}Here is a breakdown of how to think about this:

1. **Core Concept**: When analyzing this topic, keep in mind the fundamental underlying principles.
2. **Key Application**: In practice, this concept determines how systems behave under standard exam conditions.
3. **Pro Tip for Exams**: Make sure to highlight definitions clearly and write down relevant formulas or step-by-step sequences.

*Feel free to ask a follow-up question or ask for an example calculation/case study!*`;
}

/* ==========================================================================
   INTELLIGENT MOCK GENERATORS FOR INSTANT DEMO / OFFLINE USE
   ========================================================================== */

function generateMockSummary(notes, prefixNotice = '') {
  const lines = notes.split('\n').filter(l => l.trim().length > 0);
  const firstLine = lines[0] || 'Study Notes';
  
  return `${prefixNotice ? prefixNotice + '\n\n' : ''}# 📝 Executive Study Summary

## 🌟 Overview
This study material covers core principles of **${firstLine.replace(/[^a-zA-Z0-9\s]/g, '')}**. It explores key operational mechanisms, foundational rules, and practical applications essential for course mastery and examination prep.

## 🔑 Key Takeaways & Core Concepts
- **Foundational Definition**: Comprehensive framework designed to optimize understanding and problem-solving efficiency.
- **Primary Mechanism**: Sequential multi-stage process where outputs of initial phases feed directly into downstream operations.
- **Key Trade-offs**: Balances performance efficiency against resource constraints and latency.
- **System Constraints**: Bound by environmental parameters, capacity thresholds, and algorithmic bounds.

## 🎯 High-Yield Exam Highlights
> ⚠️ **Professor's Favorite Exam Topics:**
> 1. Comparing and contrasting major algorithms/models.
> 2. Identifying edge cases (e.g. resource starvation, bottleneck conditions).
> 3. Step-by-step calculation of throughput and efficiency ratios.

## 📚 Quick Revision Glossary
- **Working Set**: The minimum set of active items required for stable execution.
- **Throughput**: Rate of successful completion over a specified time interval.
- **Optimization**: Strategic adjustments to minimize overhead and maximize output quality.`;
}

function generateMockExplanation(concept) {
  return `# 💡 Deep Breakdown: "${concept}"

## 1. What is it in Plain English?
Imagine **${concept}** like an air traffic controller at a busy airport. Without clear rules and scheduling, planes would collide or sit on the tarmac forever. **${concept}** ensures every task gets its fair turn while keeping total delay as low as possible.

---

## 2. Step-by-Step How It Works
1. **Initiation**: The system receives a new input request and registers its initial state.
2. **Queueing & Prioritization**: Evaluates priority rules, execution cost, and dependencies.
3. **Execution Execution**: Dispatches the active workload to processing units.
4. **Completion & State Update**: Signals result return and frees up resources for the next queue item.

---

## 3. Real-World Analogy
Think of ordering coffee at a busy cafe:
- **First-Come-First-Served**: Standard line.
- **Priority Queue**: Mobile pickup for quick espresso vs complex multi-drink orders.
- **${concept}**: The overall management strategy that balances customer wait times!

---

## 4. Common Exam Mistakes to Avoid
- ❌ **Mistake**: Confusing theoretical maximum performance with real-world sustained throughput.
- ✅ **Correction**: Always account for context-switching overhead and structural bottlenecks in your calculations.`;
}

function generateMockQuiz(notesText) {
  return {
    title: "🎯 High-Yield Practice Quiz",
    questions: [
      {
        id: 1,
        question: "Which process state indicates that an operation is ready to run but currently waiting for CPU allocation?",
        options: ["Waiting / Blocked", "Ready", "Running", "Terminated"],
        correctAnswer: 1,
        explanation: "The 'Ready' state means the process has all required resources in memory and is merely waiting for the CPU scheduler to assign processing time."
      },
      {
        id: 2,
        question: "What is a major limitation of the First-Come, First-Served (FCFS) scheduling algorithm?",
        options: ["High CPU memory overhead", "Convoy Effect (short tasks stuck behind long tasks)", "Belady's Anomaly", "Unpredictable quantum length"],
        correctAnswer: 1,
        explanation: "The Convoy Effect occurs in FCFS when a long CPU-bound process blocks all subsequent short I/O-bound processes, increasing average wait time."
      },
      {
        id: 3,
        question: "In cellular respiration or metabolic pathways, what is the primary role of electron carriers like NADH and FADH2?",
        options: ["Directly synthesis of glucose", "Pumping protons to generate a proton gradient", "Transporting high-energy electrons to the ETC", "Forming structural membranes"],
        correctAnswer: 2,
        explanation: "NADH and FADH2 act as high-energy electron shuttles that donate electrons to the Electron Transport Chain, driving ATP synthesis."
      },
      {
        id: 4,
        question: "How can the phenomenon of process 'Starvation' in priority scheduling be effectively mitigated?",
        options: ["Decreasing memory allocation", "Aging (gradually increasing priority over time)", "Switching to FIFO", "Disabling interrupts"],
        correctAnswer: 1,
        explanation: "Aging gradually increases the priority of processes that wait in the queue for long periods, guaranteeing eventual execution."
      }
    ]
  };
}

function generateMockFlashcards(notesText) {
  return [
    {
      id: 1,
      front: "What is the Convoy Effect in CPU scheduling?",
      back: "A phenomenon where short processes wait behind a long process in an FCFS queue, causing high average wait times.",
      tag: "Operating Systems"
    },
    {
      id: 2,
      front: "Define 'Thrashing' in Virtual Memory",
      back: "A state where the CPU spends more time swapping pages in and out of main memory than executing actual instructions.",
      tag: "Memory Management"
    },
    {
      id: 3,
      front: "What is the Net ATP yield of Glycolysis per Glucose?",
      back: "Net yield of 2 ATP and 2 NADH (4 ATP produced minus 2 ATP consumed).",
      tag: "Biochemistry"
    },
    {
      id: 4,
      front: "What characterizes a Price Taker in Perfect Competition?",
      back: "A firm that must accept the prevailing market price because its individual output is too small to influence supply.",
      tag: "Economics"
    },
    {
      id: 5,
      front: "What is Bioavailability (F%) in Pharmacokinetics?",
      back: "The fraction of an administered drug dose that reaches systemic circulation unchanged (100% for IV injection).",
      tag: "Pharmacology"
    },
    {
      id: 6,
      front: "What is the purpose of Aging in Priority Scheduling?",
      back: "Gradually increasing the priority of long-waiting tasks to prevent infinite starvation.",
      tag: "Algorithms"
    }
  ];
}
