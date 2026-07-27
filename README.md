# 🎓 MS Study Assistant AI

**MS Study Assistant AI** is a complete, production-ready React web application designed for university students to accelerate learning, summarize lectures, break down complex concepts, generate interactive practice quizzes and flashcards, and ask context-aware questions powered by Google Gemini AI.

---

## 🌟 Key Features

1. **📝 Bulleted Summarizer**: Condenses dense 20-page lecture notes into clear executive summaries, key terms, formulas, and high-yield exam highlights.
2. **💡 Concept Simplifier**: Explains complex theories with ELI5 plain-English analogies, step-by-step mechanisms, real-world examples, and common exam traps to avoid.
3. **🎯 Interactive Quiz Generator**: Generates multiple-choice practice exams complete with instant scoring, answer tracking, and detailed explanations for each option.
4. **🃏 3D Flashcard Deck**: Interactive 3D flip card viewer with self-assessment mastery buttons (Easy, Medium, Hard) for spaced repetition study.
5. **💬 Ask AI Tutor**: Context-aware Q&A chat anchored directly to your pasted lecture notes.
6. **🔑 Gemini API Integration**: Direct integration with Google Gemini 2.5 Flash & 1.5 Pro models. Includes an **intelligent offline demo fallback mode** so all features work out-of-the-box even prior to adding an API key.
7. **💾 History Persistence**: Automatically saves generated study sessions to `localStorage` for fast revision before exams.

---

## 🚀 Quick Start & How to Run

### Method 1: Using Node & Vite (Recommended)
```bash
cd ms-study-assistant-ai
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

### Method 2: Instant Local HTTP Server (Python)
```bash
cd ms-study-assistant-ai
python -m http.server 3000
```
Open `http://localhost:3000` in your browser.

---

## 📁 Project Structure

```
ms-study-assistant-ai/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx                 # Main layout & state manager
    ├── main.jsx                # React entry
    ├── components/
    │   ├── Navbar.jsx          # Header with branding & navigation
    │   ├── Hero.jsx            # Landing page hero & sample presets
    │   ├── StudyAssistant.jsx  # Main dual-column workspace
    │   ├── InteractiveQuiz.jsx # Quiz runner with auto-grading & explanations
    │   ├── FlashcardDeck.jsx   # 3D flip flashcard deck player
    │   ├── AskAITutor.jsx      # Notes-anchored interactive AI chat
    │   ├── SavedSessions.jsx   # History viewer for saved study sessions
    │   ├── AboutPage.jsx       # Purpose, tech stack & privacy overview
    │   ├── ApiKeyModal.jsx     # Gemini API key & model settings modal
    │   └── Toast.jsx           # Notification toast alerts
    ├── data/
    │   └── sampleNotes.js      # University sample lecture notes (CS, Bio, Econ, Pharm)
    ├── services/
    │   └── geminiService.js    # Gemini REST API service & smart offline fallbacks
    └── styles/
        └── custom.css          # Glassmorphism, 3D flip animations, scrollbars
```

---

## 🔒 Privacy & API Key Setup
- Click the **API Settings** button in the header to enter your free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
- API keys are stored strictly inside your browser's local storage and sent directly to Google Gemini endpoints.
