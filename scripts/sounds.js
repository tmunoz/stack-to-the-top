// Every sound is generated with the Web Audio API, there are no audio files.

const MASTER_VOLUME = 0.7
const MUSIC_VOLUME = 0.35

let audio = null        // created on the first key press, browsers block sound before that
let master
let noiseBuffer
let musicOut = null     // a fresh volume node per game, so old notes fade out with it
let musicTimer
let musicStep
let nextStepAt
let muted = loadSetting("stacker-muted") === "true"

// Storage can be blocked by the browser, the game should still work without it
function loadSetting(key) {
    try { return localStorage.getItem(key) } catch { return null }
}

function saveSetting(key, value) {
    try { localStorage.setItem(key, value) } catch { /* not saved */ }
}

function unlockAudio() {
    if (audio) {
        if (audio.state !== "running") audio.resume()
        return
    }
    audio = new AudioContext()
    master = audio.createGain()
    master.gain.value = muted ? 0 : MASTER_VOLUME
    const limiter = audio.createDynamicsCompressor()
    master.connect(limiter).connect(audio.destination)

    noiseBuffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
}

function toggleMute() {
    muted = !muted
    saveSetting("stacker-muted", muted)
    if (audio) master.gain.setTargetAtTime(muted ? 0 : MASTER_VOLUME, audio.currentTime, 0.01)
}

document.addEventListener("visibilitychange", () => {
    if (!audio) return
    if (document.hidden) audio.suspend()
    else audio.resume()
})

// --- Building blocks ---

function midi(note) {
    return 440 * 2 ** ((note - 69) / 12)
}

// Volume that jumps up quickly and fades away
function envelope(at, volume, length, attack, out) {
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.linearRampToValueAtTime(volume, at + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    gain.connect(out)
    return gain
}

function tone({ freq, slideTo, type = "sine", delay = 0, at, length = 0.2, volume = 0.2, attack = 0.005, out = master }) {
    if (!audio) return
    const start = at ?? audio.currentTime + delay
    const osc = audio.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length)
    osc.connect(envelope(start, volume, length, attack, out))
    osc.start(start)
    osc.stop(start + length)
}

function noise({ filter, freq, delay = 0, at, length = 0.1, volume = 0.2, out = master }) {
    if (!audio) return
    const start = at ?? audio.currentTime + delay
    const source = audio.createBufferSource()
    source.buffer = noiseBuffer
    source.loop = true
    const shape = audio.createBiquadFilter()
    shape.type = filter
    shape.frequency.value = freq
    source.connect(shape).connect(envelope(start, volume, length, 0.003, out))
    source.start(start)
    source.stop(start + length)
}

// --- Sound effects: square waves, like an old arcade machine ---

function beeps(notes, spacing, { length = 0.12, volume = 0.1, delay = 0 } = {}) {
    notes.forEach((note, i) =>
        tone({ freq: midi(note), type: "square", delay: delay + i * spacing, length, volume }))
}

const PENTATONIC = [0, 2, 4, 7, 9]

function playTick() {
    tone({ freq: 660, type: "square", length: 0.03, volume: 0.025 })
}

// The note climbs with every row
function playLanding(landedRow) {
    const note = 55 + PENTATONIC[landedRow % 5] + 12 * Math.floor(landedRow / 5)
    beeps([note, note + 12], 0.06, { length: 0.14, volume: 0.11 })
}

function playMiss() {
    tone({ freq: 220, slideTo: 70, type: "sawtooth", length: 0.35, volume: 0.13 })
}

function playOneLess() {
    beeps([76, 70, 64], 0.08)
}

function playPrize() {
    beeps([72, 76, 79, 84, 79, 84], 0.1, { delay: 0.2, length: 0.16 })
}

function playGameOver() {
    beeps([64, 60, 57, 52], 0.2, { delay: 0.3, length: 0.3 })
}

function playWin() {
    beeps([60, 64, 67, 72, 64, 67, 72, 76, 67, 72, 76, 79, 84, 84, 84], 0.11, { delay: 0.2, length: 0.18 })
}

// --- Music: a short bleepy loop that gains a layer at each marked row ---

const BASS = [45, 41, 48, 43]    // one note per bar: A, F, C, G
const MELODY = [0, 7, 12, 7, 14, 12, 7, 12]  // steps above the bass, no thirds so it fits every bar
const STEP_LENGTH = 60 / 125 / 2  // an eighth note at 125 beats per minute

function startMusic() {
    if (!audio) return
    stopMusic()
    musicOut = audio.createGain()
    musicOut.gain.value = MUSIC_VOLUME
    musicOut.connect(master)
    musicStep = 0
    nextStepAt = audio.currentTime + 0.1
    musicTimer = setInterval(scheduleMusic, 50)
}

function stopMusic() {
    clearInterval(musicTimer)
    if (musicOut) musicOut.gain.setTargetAtTime(0, audio.currentTime, 0.1)
    musicOut = null
}

// Queues notes slightly ahead of time, which keeps the rhythm steady
function scheduleMusic() {
    while (nextStepAt < audio.currentTime + 0.2) {
        playMusicStep(musicStep, nextStepAt)
        musicStep++
        nextStepAt += STEP_LENGTH
    }
}

function playMusicStep(step, at) {
    const out = musicOut
    const beat = step % 8
    const bass = BASS[Math.floor(step / 8) % BASS.length]
    tone({ freq: midi(bass + (beat % 2 ? 12 : 0)), type: "triangle", at, length: 0.2, volume: 0.35, out })
    if (row >= ONE_LESS_ROWS[0] && beat % 2 === 1) {
        noise({ filter: "highpass", freq: 6000, at, length: 0.04, volume: 0.18, out })
    }
    if (row >= ONE_LESS_ROWS[1]) {
        tone({ freq: midi(bass + 24 + MELODY[beat]), type: "square", at, length: 0.12, volume: 0.08, out })
    }
    if (row > MINOR_PRIZE_ROW && beat % 4 === 0) {
        tone({ freq: 120, slideTo: 45, at, length: 0.14, volume: 0.6, out })
    }
}
