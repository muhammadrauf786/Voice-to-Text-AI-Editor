let mediaRecorder;
let audioChunks = [];
let recordingInterval;
let startTime;
const MAX_RECORDING_TIME_MS = 5 * 60 * 1000; // 5 minutes safety limit

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const timerDisplay = document.getElementById('timer');
const statusMsg = document.getElementById('statusMsg');
const editor = document.getElementById('editor');
const progressContainer = document.querySelector('.progress-container');
const copyBtn = document.getElementById('copyBtn');

startBtn.addEventListener('click', startRecording);
stopBtn.addEventListener('click', stopRecording);
copyBtn.addEventListener('click', copyText);

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.addEventListener('dataavailable', event => {
            audioChunks.push(event.data);
        });

        mediaRecorder.addEventListener('stop', handleStopAndUpload);

        mediaRecorder.start();
        
        // UI Updates
        startBtn.disabled = true;
        stopBtn.disabled = false;
        statusMsg.textContent = 'Recording in progress... (Max 5 mins)';
        statusMsg.style.color = 'var(--danger-color)';
        
        // Timer
        startTime = Date.now();
        recordingInterval = setInterval(updateTimer, 1000);

        // Auto stop after 5 mins
        setTimeout(() => {
            if(mediaRecorder.state === 'recording') {
                stopRecording();
                statusMsg.textContent = 'Recording stopped automatically (5 min limit).';
            }
        }, MAX_RECORDING_TIME_MS);

    } catch (err) {
        console.error('Error accessing microphone', err);
        alert('Could not access microphone. Please ensure permissions are granted.');
    }
}

function stopRecording() {
    if(mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        clearInterval(recordingInterval);
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
        
        startBtn.disabled = true;
        stopBtn.disabled = true;
        statusMsg.textContent = 'Processing audio with AI...';
        statusMsg.style.color = 'var(--text-secondary)';
        progressContainer.style.display = 'block';
    }
}

function updateTimer() {
    const elapsed = Date.now() - startTime;
    const seconds = Math.floor((elapsed / 1000) % 60);
    const minutes = Math.floor((elapsed / 1000) / 60);
    
    const displaySeconds = seconds < 10 ? `0${seconds}` : seconds;
    const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
    
    timerDisplay.textContent = `${displayMinutes}:${displaySeconds}`;
}

async function handleStopAndUpload() {
    const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    try {
        const response = await fetch('/api/transcribe', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Transcription failed');
        }

        const data = await response.json();
        
        // Output formatting
        editor.innerHTML = data.formattedText.replace(/\n/g, '<br>');
        
        statusMsg.textContent = 'Done! You can now edit your text.';
    } catch (error) {
        console.error(error);
        statusMsg.textContent = 'Error processing audio. Check console.';
        statusMsg.style.color = 'var(--danger-color)';
    } finally {
        progressContainer.style.display = 'none';
        startBtn.disabled = false;
        timerDisplay.textContent = '00:00';
    }
}

function copyText() {
    const text = editor.innerText;
    if(text.trim() === '') return;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
}
