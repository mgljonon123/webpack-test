// ============================================
// HOW AUDIO WORKS IN THE BROWSER
// ============================================
// 
// 1. HTMLAudioElement API:
//    - The browser provides the HTMLAudioElement (via <audio> tag or Audio() constructor)
//    - This API handles decoding audio files (MP3, WAV, OGG, etc.) into playable sound
//    - Audio is converted to digital signals that your speakers can play
//
// 2. How Sound is Generated:
//    - Audio files contain compressed digital audio data
//    - The browser decodes this data into raw audio samples
//    - These samples are sent to your computer's audio system
//    - Your speakers convert electrical signals into sound waves (vibrations in air)
//    - Your ears detect these vibrations as sound!
//
// 3. Key Properties:
//    - src: The URL/path to the audio file
//    - volume: Volume level (0.0 to 1.0)
//
// 4. Key Methods:
//    - play(): Starts audio playback
//    - load(): Reloads the audio source
//
// ============================================

// Create the audio element that will play our music
// This is the core object that handles all audio playback
const audio = new Audio();

// Get references to UI elements
const fileInput = document.getElementById('fileInput');
const playBtn = document.getElementById('playBtn');

// Set initial volume (70% = 0.7)
audio.volume = 0.7;

// ============================================
// HOW LOADING AND PLAYING A SONG WORKS
// ============================================
// 1. User selects a file using the file input
// 2. We create an object URL from the selected file
// 3. Set audio.src to that URL
// 4. Call audio.load() to start loading the file
// 5. Browser downloads/reads and decodes the audio
// 6. Once ready, we call audio.play() to start playback
// ============================================

// Handle file selection
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    
    if (file) {
        // Create an object URL from the selected file
        // Object URLs allow us to play local files
        const url = URL.createObjectURL(file);
        
        // Set the audio source to the file's URL
        audio.src = url;
        
        // Load the audio file (browser will decode it)
        audio.load();
        
        console.log('Audio file loaded:', file.name);
    }
});

// ============================================
// HOW PLAY WORKS
// ============================================
// - audio.play() starts playback (returns a Promise)
// - When playing, the browser continuously sends audio data to speakers
// - The play() method returns a Promise that resolves when playback starts
// ============================================

// Play button click handler
playBtn.addEventListener('click', () => {
    // Check if a file has been selected
    if (!audio.src) {
        alert('Please select an audio file first!');
        return;
    }
    
    // The play() method returns a Promise
    // This is because browsers require user interaction before playing audio
    audio.play().then(() => {
        console.log('Audio is playing!');
        playBtn.textContent = '▶ Playing...';
        playBtn.disabled = true;
    }).catch(error => {
        console.error('Error playing audio:', error);
        alert('Could not play audio. Please try selecting the file again.');
    });
});

// When song ends, reset the button
audio.addEventListener('ended', () => {
    playBtn.textContent = '▶ Play';
    playBtn.disabled = false;
});
