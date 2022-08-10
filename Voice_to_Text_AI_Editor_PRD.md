# Product Requirements Document (PRD)

**Project Title:** Voice-to-Text AI Editor
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Writers, Podcasters, Note-takers.

## 1. Executive Summary & Objective
A milestone project for Day 100! The "Voice-to-Text AI Editor" allows users to record their voice directly in the browser. The audio is sent to the Node.js backend, transcribed using OpenAI's Whisper API, and the raw text is then passed through an LLM to automatically format it (adding paragraphs, punctuation, and removing filler words like "um" and "uh"), returning a perfect transcript to the UI.

## 2. Core Features & Capabilities
- **Web Audio API:** Uses native browser APIs (`MediaRecorder`) to capture microphone audio and convert it to a `.webm` or `.wav` blob.
- **Whisper Integration:** Transcribes the audio into raw text.
- **AI Formatting:** A secondary LLM pass cleans up the transcription, making it readable.
- **Rich Text Editor:** Displays the final text in a `contenteditable` div for final human tweaks.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Audio Blob handling and multi-stage pipeline.
- **Dependencies (Backend):** `express`, `openai`, `multer` (for handling audio file uploads).

### 3.1 Required Directory Structure
```text
Voice_to_Text_AI_Editor/
├── Voice_to_Text_AI_Editor_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Capstone Project" style. Celebrates hitting 100 projects.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Day 100 init: Voice to Text Editor`.
  - **Commit 2:** Message: `Add Web Audio API for browser microphone recording`.
  - **Commit 3:** Message: `Integrate multer for blob uploads and Whisper API`.
  - **Commit 4:** Message: `Add secondary LLM pass for punctuation formatting`.

## 5. Security & Edge Cases
- **File Size Limits:** `MediaRecorder` can create massive files if left running. The frontend must implement a max recording time (e.g., 5 minutes) and automatically stop recording to prevent crashing the Node.js backend.
