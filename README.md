# Voice-to-Text AI Editor 💯

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green.svg)
![Vanilla JS](https://img.shields.io/badge/JavaScript-Frontend-yellow.svg)

> **🎉 CAPSTONE PROJECT - 100 DAYS REACHED! 🎉**
> We have successfully hit Day 100 of the 365 AI Projects journey!

## Description
The "Voice-to-Text AI Editor" allows users to record their voice directly in the browser. The audio is sent to a Node.js backend, transcribed using OpenAI's Whisper API, and the raw text is then passed through an LLM to automatically format it (adding paragraphs, punctuation, and removing filler words like "um" and "uh"), returning a perfect transcript to a rich text editor in the UI.

## Features
- **Web Audio API**: Browser-based microphone recording with a built-in 5-minute safety limit.
- **Whisper Integration**: Accurate speech-to-text transcription.
- **AI Formatting Pass**: Second-stage LLM processing to clean up grammar, remove filler words, and format into coherent paragraphs.
- **Rich Text Editor**: `contenteditable` UI for manual review and tweaking.

## Setup
1. Define your OpenAI API key in a `.env` file:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open `http://localhost:3000` in your web browser.

## Usage
1. Click the "Start Recording" button.
2. Speak into your microphone (recording will auto-stop after 5 minutes for safety).
3. Click "Stop & Transcribe".
4. Wait for the AI to process and format your speech.
5. Edit the cleaned text directly in the provided editor box.

---
**White-Hat Educational Disclaimer:** This project is strictly for educational purposes and productivity enhancement. Ensure you have consent before recording any conversations. Fully compliant with GitHub's TOS.
