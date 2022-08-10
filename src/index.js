require('dotenv').config();
const express = require('express');
const multer = require('multer');
const { OpenAI } = require('openai');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Setup OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Setup Multer for audio uploads
const upload = multer({ dest: 'uploads/' });

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/transcribe', upload.single('audio'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }

        // Rename the file to have a proper extension for whisper (e.g., .webm)
        const oldPath = req.file.path;
        const newPath = `${req.file.path}.webm`;
        fs.renameSync(oldPath, newPath);

        // 1. Whisper Transcription
        const transcription = await openai.audio.transcriptions.create({
            file: fs.createReadStream(newPath),
            model: 'whisper-1',
        });

        const rawText = transcription.text;

        // Clean up the uploaded audio file immediately
        fs.unlinkSync(newPath);

        // 2. AI Formatting (Second LLM Pass)
        const formattingCompletion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert copyeditor. Format the following transcript. Add paragraphs, fix punctuation, remove filler words like "um" and "uh", and make it highly readable without changing the original meaning.'
                },
                {
                    role: 'user',
                    content: rawText
                }
            ],
            temperature: 0.3
        });

        const formattedText = formattingCompletion.choices[0].message.content;

        res.json({
            rawText,
            formattedText
        });

    } catch (error) {
        console.error('Error during transcription pipeline:', error);
        res.status(500).json({ error: 'Failed to process audio' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
