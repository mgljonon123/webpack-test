# Music Player - How Audio Works

This is a complete HTML/CSS/JavaScript music player that demonstrates how audio playback works in web browsers.

## How to Use

1. Open `index.html` in your web browser
2. Click "Choose Files" and select one or more audio files (MP3, WAV, OGG, etc.)
3. Click the play button (▶) to start playing
4. Use the controls to play, pause, skip, adjust volume, and seek through songs

## How Audio Works in Browsers

### 1. **HTMLAudioElement API**
The browser provides the `Audio` object (or `<audio>` element) which handles all audio playback:
- Decodes compressed audio files (MP3, WAV, OGG) into playable digital audio
- Manages playback state (playing, paused, stopped)
- Controls volume and playback position

### 2. **The Audio Pipeline**
```
Audio File (MP3/WAV/etc.)
    ↓
Browser Decodes File
    ↓
Digital Audio Samples
    ↓
Your Computer's Audio System
    ↓
Speakers/Headphones
    ↓
Sound Waves (Vibrations in Air)
    ↓
Your Ears Hear Music! 🎵
```

### 3. **Key Audio Properties**

- **`audio.src`**: The URL/path to the audio file
- **`audio.currentTime`**: Current playback position in seconds
- **`audio.duration`**: Total length of the audio in seconds
- **`audio.volume`**: Volume level (0.0 = silent, 1.0 = maximum)
- **`audio.paused`**: Boolean indicating if audio is paused

### 4. **Key Audio Methods**

- **`audio.play()`**: Starts playback (returns a Promise)
- **`audio.pause()`**: Stops playback immediately
- **`audio.load()`**: Reloads the audio source

### 5. **Important Events**

- **`timeupdate`**: Fires continuously as the song plays (updates progress bar)
- **`loadedmetadata`**: Fires when audio file info (like duration) is loaded
- **`ended`**: Fires when the song finishes playing
- **`play`**: Fires when playback starts
- **`pause`**: Fires when playback is paused

## How Sound is Generated

1. **Audio File**: Contains compressed digital audio data
2. **Decoding**: Browser decodes the file into raw audio samples (numbers representing sound waves)
3. **Digital-to-Analog Conversion**: Your computer converts digital samples to analog electrical signals
4. **Amplification**: Signals are amplified
5. **Speakers**: Convert electrical signals into physical vibrations (sound waves)
6. **Your Ears**: Detect the vibrations as sound!

## Features Explained

### Volume Control
- Volume is controlled by `audio.volume` (0.0 to 1.0)
- We convert percentage (0-100) to decimal (0.0-1.0)
- Changing volume adjusts the output level, not the file itself

### Progress Bar
- Shows current position: `(currentTime / duration) * 100`
- Updates via `timeupdate` event
- User can click to seek: `audio.currentTime = newPosition`

### Play/Pause
- `audio.play()` starts playback
- `audio.pause()` stops playback
- The browser continuously sends audio data to speakers while playing

### Loading Songs
- Set `audio.src` to file URL
- Call `audio.load()` to start loading
- Browser downloads and decodes the audio
- Once ready, call `audio.play()`

## Keyboard Shortcuts

- **Spacebar**: Play/Pause
- **Left Arrow**: Previous song
- **Right Arrow**: Next song

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Opera

## Supported Audio Formats

- MP3
- WAV
- OGG
- AAC
- FLAC (in some browsers)

## Technical Notes

- Uses `URL.createObjectURL()` to create playable URLs from local files
- Audio playback requires user interaction (browser security)
- The `play()` method returns a Promise that resolves when playback starts

Enjoy your music player! 🎵
