# Voice-to-Text AI Editor: Speak, Clean, Edit

Record your voice in the browser, transcribe it with Whisper, then run a second model pass that adds paragraphs and punctuation and removes filler words, landing in an editable box with a copy button.

Write-up with honest limits: https://muhammadrauf.com/voice-to-text-ai-editor-record-voice-clean-transcript/

## Honest scope

- Two passes are real. Whisper transcribes, then a low temperature copyeditor pass formats. Microphone tracks stop after recording, a timer runs, recording auto stops at five minutes in the browser, and the uploaded audio is deleted after successful transcription.
- The five minute limit is browser only. The server upload handler has no file size limit, type filter, duration check, authentication, rate limit or quota, so direct posts of any size bill both model passes to the owner key. Silent or accidental recordings also bill both passes.
- Every recording is labelled webm whatever container the browser produced. Recorder format is never checked or chosen, there is no support check or fallback, and microphone failure gets one generic alert.
- The raw transcript is returned by the server and discarded by the page. Only the formatted version shows, with no side by side view, diff or toggle, so names, numbers and meaning changes cannot be verified.
- New recordings replace the editor contents without warning, erasing manual edits. No autosave, download, history or export beyond copy, and copy failure is silent. Formatted text is inserted as raw markup, so transcript markup becomes live page structure. The editable box has no formatting toolbar.
- Consent and provider disclosure live in the old README, not the page. Audio goes to the server and then a third party transcription and editing service with no notice in the interface. If transcription fails, the uploaded recording is not deleted, because cleanup is not in a finally path.
- No cancel, upload timeout or stage progress, the progress bar is indeterminate. Status changes and the editor are not screen reader ready. The auto stop timeout is never cleared, so an old timer can stop a later recording early. No pause, level meter, device picker or existing voice memo upload. Older hardcoded models. Test asserts one plus one.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Voice-to-Text-AI-Editor.git
cd Voice-to-Text-AI-Editor
npm install
# Create a .env file with OPENAI_API_KEY, then:
npm start
```

## Usage

Open the local page, allow microphone access, record up to five minutes, stop, then edit and copy the cleaned transcript. Copy it out immediately, the page keeps nothing. Keep it local until server limits and raw transcript review exist.

## Testing

Syntax checks were run on all three JavaScript files on 28 December 2026 and passed. The existing test was run and passed, but it only asserts one plus one. No server, browser, microphone or model was run. This README is based on a static trace of the committed source.

## Build order

1. Server size, type, duration and quota limits.
2. Check recorder format, label it honestly.
3. Show raw beside formatted with diff.
4. Insert text safely, never as markup.
5. Append or warn before replacing edits.
6. Autosave, download and history.
7. Delete audio in a finally path.
8. Consent and provider notice on page.
9. Cancel, timeout and stage progress.
10. Clear timers, pause, level meter, upload.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every cleanup claim needs the raw transcript beside it.

## License

MIT, see [LICENSE](LICENSE).
