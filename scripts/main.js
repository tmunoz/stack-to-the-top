// The rules of the game. Drawing is in art.js and sound is in sounds.js.
// Rows count from 0 at the bottom, so ROWS - 1 is the top.

const canvas = document.getElementById("board")
const ctx = canvas.getContext("2d")

// Settings to tweak how the game feels
const COLS = 7
const ROWS = 15
const START_BAR_SIZE = 3
const ONE_LESS_ROWS = [3, 7]  // the bar loses a block when it reaches these rows
const MINOR_PRIZE_ROW = 10
const SLOWEST_STEP = 260      // ms per move on the first row
const FASTEST_STEP = 90       // ms per move on the last row
const LANDING_PAUSE = 350     // ms between a landing and the next bar
const MISS_PAUSE = 900        // longer, so the missed blocks can blink
const PRIZE_PAUSE = 1400      // time to celebrate securing the minor prize
const POPUP_DELAY = 1000      // ms between the end of the game and the prize pop-up
const PRESS_DELAY = 600       // ms before Space can restart, so a late press doesn't skip the result

// "idle"    waiting for a player      "lost"    game over
// "moving"  the bar is sliding        "major"   reached the top
// "landing" pause between rows
let state = "idle"
let placedSquares = []  // every block in the tower: { col, row }
let missedSquares = []  // blocks cut off by the last landing
let support = null      // columns of the last placed row, or null before the first one
let row = 0             // current row
let barCol              // leftmost column of the moving bar
let barSize
let direction           // 1 = right, -1 = left
let lostReason          // a key of TEXTS
let prize = null        // "minor", "major" or null. Only the best one counts
let prizeAnswered
let stateSince = 0      // when the state last changed
let timer               // the only timer in the game, so two can never run at once
let best = Number(loadSetting("stacker-best-row")) || 0

function startGame() {
    placedSquares = []
    support = null
    row = 0
    barSize = START_BAR_SIZE
    prize = null
    prizeAnswered = false
    prizePopup.hidden = true
    updateHud()
    startMusic()
    startRow()
}

function startRow() {
    missedSquares = []
    if (ONE_LESS_ROWS.includes(row)) {
        barSize--
        if (barSize === 0) {
            endGame("lost", "noBlocks")
            return
        }
        playOneLess()
    }
    placeBar()
    setState("moving")
    schedule(moveBar, stepTime())
}

// The new bar carries on from the last landing, in the direction it was already moving.
// It starts one step past the tower, so pressing again right away is never a free landing.
function placeBar() {
    if (support === null) {
        barCol = 0
        direction = 1
        return
    }
    const left = support[0]
    const right = support[support.length - 1]
    if (direction === 1 && right === COLS - 1) direction = -1
    else if (direction === -1 && left === 0) direction = 1
    barCol = direction === 1 ? right - barSize + 2 : left - 1
}

function setState(newState) {
    state = newState
    stateSince = performance.now()
}

function schedule(callback, delay) {
    clearTimeout(timer)
    timer = setTimeout(callback, delay)
}

// Goes evenly from SLOWEST_STEP to FASTEST_STEP as the tower grows
function stepTime() {
    const progress = row / (ROWS - 1)
    return SLOWEST_STEP + (FASTEST_STEP - SLOWEST_STEP) * progress
}

function moveBar() {
    const next = barCol + direction
    if (next < 0 || next + barSize > COLS) {
        direction = -direction
    }
    barCol += direction
    playTick()
    schedule(moveBar, stepTime())
}

function dropBar() {
    const landed = []
    for (let i = 0; i < barSize; i++) {
        const col = barCol + i
        if (support === null || support.includes(col)) {
            landed.push(col)
            placedSquares.push({ col, row })
        } else {
            missedSquares.push({ col, row })
        }
    }

    if (missedSquares.length > 0) playMiss()

    if (landed.length === 0) {
        endGame("lost", "missed")
        return
    }

    playLanding(row)
    support = landed
    barSize = landed.length
    row++
    updateHud()

    if (row === ROWS) {
        prize = "major"
        endGame("major")
    } else if (row === MINOR_PRIZE_ROW + 1) {
        prize = "minor"
        setState("landing")
        playPrize()
        schedule(startRow, PRIZE_PAUSE)
    } else {
        setState("landing")
        schedule(startRow, missedSquares.length > 0 ? MISS_PAUSE : LANDING_PAUSE)
    }
}

function endGame(result, reason = "") {
    clearTimeout(timer)
    lostReason = reason
    setState(result)
    stopMusic()
    if (result === "major") playWin()
    else playGameOver()
    if (prize) schedule(showPrize, POPUP_DELAY)
}

const prizePopup = document.getElementById("prize")
const claimButton = document.getElementById("claim")
const yesLink = document.getElementById("yes")
const noButton = document.getElementById("no")
const copyButton = document.getElementById("copy")
const againButton = document.getElementById("again")

let popupStep  // "won", "question", "yes" or "no"

function showPopup(step) {
    popupStep = step
    drawPopup()
}

// Fills the pop-up and shows only the buttons this step needs
function drawPopup() {
    const texts = PRIZES[prize][language]
    const steps = {
        won: [text("won")[prize], "", [claimButton]],
        question: [texts.question, "", [yesLink, noButton]],
        yes: sendsEmail
            ? [text("sendEmail"), `${text("emailHelp")} ${PRIZE_EMAIL}`, [yesLink, copyButton, againButton]]
            : [texts.yesMessage, "", [againButton]],
        no: [text("noAnswer"), "", [againButton]],
    }
    const [title, note, buttons] = steps[popupStep]
    document.getElementById("prize-text").textContent = title
    document.getElementById("prize-note").textContent = note
    document.getElementById("prize-note").hidden = !note
    for (const button of [claimButton, yesLink, noButton, copyButton, againButton]) {
        button.hidden = !buttons.includes(button)
    }
    claimButton.textContent = text("claim")
    yesLink.textContent = text(popupStep === "yes" ? "openAgain" : "yes")
    yesLink.href = sendsEmail ? emailLink(texts) : "#"
    noButton.textContent = text("no")
    copyButton.textContent = text("copy")
    againButton.textContent = text("playAgain")
}

function showPrize() {
    prizePopup.className = prize
    showPopup("won")
    prizePopup.hidden = false
}

function claimPrize() {
    if (prizePopup.hidden || popupStep !== "won") return
    showPopup("question")
    prizePopup.focus()  // the next Tab goes to Yes, but Space or Enter can't answer by accident
    playPrize()
    addSparks(prizePopup)
}

// With a real address the link itself opens the email app. The page can't know if that
// worked, so the pop-up also shows the address and lets the player copy the message.
function answerYes(e) {
    if (!sendsEmail) e.preventDefault()
    prizeAnswered = true
    showPopup("yes")
    addSparks(prizePopup)
}

function answerNo() {
    prizeAnswered = true
    showPopup("no")
}

async function copyMessage() {
    const { subject, body } = PRIZES[prize][language]
    try {
        await navigator.clipboard.writeText(
            `${text("emailTo")}: ${PRIZE_EMAIL}\n${text("emailSubject")}: ${subject}\n\n${body}`)
        copyButton.textContent = text("copied")
    } catch {
        copyButton.textContent = text("copyFailed")
    }
}

claimButton.addEventListener("click", claimPrize)
yesLink.addEventListener("click", answerYes)
noButton.addEventListener("click", answerNo)
copyButton.addEventListener("click", copyMessage)
againButton.addEventListener("click", () => {
    againButton.blur()
    startGame()
})

function updateHud() {
    if (row > best) {
        best = row
        saveSetting("stacker-best-row", best)
    }
    document.getElementById("row").textContent = row
    document.getElementById("best").textContent = best
}

const muteButton = document.getElementById("mute")

function updateMuteButton() {
    muteButton.textContent = text(muted ? "soundOff" : "soundOn")
}

muteButton.addEventListener("click", () => {
    toggleMute()
    updateMuteButton()
    muteButton.blur()  // so the next Space drops a bar instead of pressing the button
})

const languageButton = document.getElementById("language")

function updateLanguage() {
    document.documentElement.lang = language
    document.title = text("pageTitle")
    document.getElementById("row-label").textContent = text("row")
    document.getElementById("best-label").textContent = text("best")
    document.getElementById("turn").textContent = text("turnPhone")
    languageButton.textContent = text("otherLanguage")
    languageButton.title = text("switchLanguage")
    languageButton.ariaLabel = text("switchLanguage")
    muteButton.title = text("soundShortcut")
    updateMuteButton()
    buildCabinet(pixelScale)  // the title is painted on it
    if (!prizePopup.hidden) drawPopup()
}

languageButton.addEventListener("click", () => {
    language = language === "en" ? "es" : "en"
    saveSetting("stacker-language", language)
    updateLanguage()
    languageButton.blur()
})

window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m" && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
        toggleMute()
        updateMuteButton()
        return
    }
    if ((e.key !== " " && e.key !== "Enter") || e.target.closest?.("a, button")) return
    e.preventDefault()    // stops the page from scrolling
    if (e.repeat) return  // ignores the key being held down

    if (e.key === "Enter") {
        claimPrize()
        return
    }

    press()
})

// Clicking the board does the same as Space. On a touch screen, so does tapping anywhere
document.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest("#prize, #hud button, #turn")) return
    if (e.target === canvas || e.pointerType === "touch") press()
})
document.addEventListener("click", unlockAudio)  // phones only allow sound once the finger lifts

function press() {
    unlockAudio()
    if (state === "moving") dropBar()
    else if (state === "idle") startGame()
    else if (state !== "landing" && canRestart()) startGame()
}

// After a prize only the pop-up's own button starts a new game, so a stray tap can't throw it away
function canRestart() {
    return performance.now() - stateSince > PRESS_DELAY && !prize
}

// Extra pixels keep the picture sharp on high resolution screens
const pixelScale = Math.min(Math.max(window.devicePixelRatio, 1), 2)
canvas.width = WIDTH * pixelScale
canvas.height = HEIGHT * pixelScale
ctx.scale(pixelScale, pixelScale)

updateLanguage()
updateHud()
requestAnimationFrame(drawFrame)
