// Everything that gets drawn: an arcade cabinet with a grid of light-up panels.
// The rules of the game live in main.js.

const touch = matchMedia("(pointer: coarse)").matches  // phones and tablets get a tighter layout

const CELL = 60
const SIDE = 70      // width of the strips beside the grid
const MARQUEE = touch ? 64 : 90    // height of the title at the top
const PANEL = touch ? 92 : 100     // height of the message panel at the bottom
const WIDTH = 7 * CELL + SIDE * 2
const HEIGHT = 15 * CELL + MARQUEE + PANEL
document.documentElement.style.setProperty("--ratio", WIDTH / HEIGHT)

const BLUE = { off: "#00386f", offEdge: "#004a8c", line: "#0a62ab", lit: "#0808ff", core: "#3f63ff", glow: "#2a4dff" }
const RED = { off: "#6d0612", offEdge: "#8f0d18", line: "#c9584a", lit: "#ff0040", core: "#ff4a78", glow: "#ff1f55" }

const FONT = '"Arial Black", Arial, Helvetica, sans-serif'
const BLINK = 400  // ms for one on-off blink
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")

// Lights shown while waiting for a player, top row first
const WAITING_PATTERN = [
    ".#####.",
    "..###..",
    "..###..",
    "..###..",
    "..###..",
    ".#####.",
    ".......",
    ".##.##.",
    "..###..",
    "...#...",
    "..###..",
    "..#.#..",
    ".##.##.",
    ".......",
    ".##.##.",
]

let cabinet  // the whole machine with its lights off, painted once

function rowColors(gridRow) {
    return gridRow > MINOR_PRIZE_ROW ? RED : BLUE
}

function cellX(col) {
    return SIDE + col * CELL
}

function cellY(gridRow) {
    return MARQUEE + (ROWS - 1 - gridRow) * CELL
}

// --- The cabinet ---

function buildCabinet(scale) {
    cabinet = document.createElement("canvas")
    cabinet.width = WIDTH * scale
    cabinet.height = HEIGHT * scale
    const c = cabinet.getContext("2d")
    c.scale(scale, scale)

    c.fillStyle = "#0b0a0d"
    c.fillRect(0, 0, WIDTH, HEIGHT)

    // Title: chunky chrome letters with a pink outline
    c.font = `italic 900 42px ${FONT}`
    c.textAlign = "center"
    c.textBaseline = "middle"
    c.lineJoin = "round"
    const chrome = c.createLinearGradient(0, MARQUEE / 2 - 20, 0, MARQUEE / 2 + 20)
    chrome.addColorStop(0, "#f3dbe6")
    chrome.addColorStop(0.5, "#8d6c86")
    chrome.addColorStop(0.55, "#4a3550")
    chrome.addColorStop(1, "#d9a9c0")
    c.strokeStyle = "#c2456b"
    c.lineWidth = 9
    c.strokeText(text("title"), WIDTH / 2, MARQUEE / 2, WIDTH - 40)
    c.strokeStyle = "#1a0d18"
    c.lineWidth = 4
    c.strokeText(text("title"), WIDTH / 2, MARQUEE / 2, WIDTH - 40)
    c.fillStyle = chrome
    c.fillText(text("title"), WIDTH / 2, MARQUEE / 2, WIDTH - 40)

    for (let r = 0; r < ROWS; r++) {
        for (let col = 0; col < COLS; col++) paintUnlitCell(c, col, r)
        paintBubble(c, SIDE / 2, r)
        paintBubble(c, WIDTH - SIDE / 2, r)
    }
}

function paintUnlitCell(c, col, r) {
    const colors = rowColors(r)
    const x = cellX(col)
    const y = cellY(r)
    c.fillStyle = colors.line
    c.fillRect(x, y, CELL, CELL)
    const shade = c.createRadialGradient(x + 30, y + 30, 8, x + 30, y + 30, 42)
    shade.addColorStop(0, colors.off)
    shade.addColorStop(1, colors.offEdge)
    c.fillStyle = shade
    c.fillRect(x + 1.5, y + 1.5, CELL - 3, CELL - 3)
}

// Round stickers down the sides, brown next to the blue rows and pink next to the red ones
function paintBubble(c, x, r) {
    const y = cellY(r) + CELL / 2
    const pink = r > MINOR_PRIZE_ROW
    c.fillStyle = pink ? "#d9608a" : "#3a1a16"
    c.strokeStyle = "#efe6e0"
    c.lineWidth = 2
    c.beginPath()
    c.roundRect(x - 31, y - 28, 62, 56, 22)
    c.fill()
    c.stroke()
    const ball = c.createLinearGradient(0, y - 21, 0, y + 21)
    ball.addColorStop(0, pink ? "#f29ab8" : "#a87c5c")
    ball.addColorStop(1, pink ? "#fff3f6" : "#f1dcc6")
    c.fillStyle = ball
    c.beginPath()
    c.arc(x, y, 21, 0, Math.PI * 2)
    c.fill()
}

// --- Lights ---

function drawLitCell(col, r) {
    const colors = rowColors(r)
    const x = cellX(col)
    const y = cellY(r)
    ctx.save()
    ctx.shadowColor = colors.glow
    ctx.shadowBlur = 16 * pixelScale
    ctx.fillStyle = colors.lit
    ctx.beginPath()
    ctx.roundRect(x + 2, y + 2, CELL - 4, CELL - 4, 6)
    ctx.fill()
    ctx.restore()
    const core = ctx.createRadialGradient(x + 30, y + 30, 0, x + 30, y + 30, 32)
    core.addColorStop(0, colors.core)
    core.addColorStop(1, colors.lit)
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.roundRect(x + 2, y + 2, CELL - 4, CELL - 4, 6)
    ctx.fill()
}

// The pause right after landing on the minor prize row
function justWonMinor() {
    return state === "landing" && row === MINOR_PRIZE_ROW + 1
}

// Calls light(col, row) for every panel that should be on right now
function eachLight(now, light) {
    const age = now - stateSince
    const still = reducedMotion.matches
    const blinkOn = still || age % BLINK < BLINK / 2

    if (state === "idle") {
        const shift = still ? 0 : Math.floor(now / 350)
        for (let r = 0; r < ROWS; r++) {
            const line = WAITING_PATTERN[(ROWS - 1 - r + shift) % ROWS]
            for (let col = 0; col < COLS; col++) if (line[col] === "#") light(col, r)
        }
        return
    }

    if (state === "major") {
        // Bands of light run up the whole board
        const shift = still ? 0 : Math.floor(age / 120)
        for (let r = 0; r < ROWS; r++) {
            if (!still && (r - shift % 5 + 5) % 5 > 2) continue
            for (let col = 0; col < COLS; col++) light(col, r)
        }
        return
    }

    const towerBlinks = state === "lost" && age < BLINK * 4
    if (!towerBlinks || blinkOn) placedSquares.forEach((s) => light(s.col, s.row))

    // Missed blocks blink and then go out
    if (blinkOn && age < BLINK * 2.5) missedSquares.forEach((s) => light(s.col, s.row))

    if (state === "moving") {
        for (let i = 0; i < barSize; i++) light(barCol + i, row)
    }
    if (justWonMinor() && blinkOn) {
        for (let col = 0; col < COLS; col++) light(col, MINOR_PRIZE_ROW)
    }
}

// --- Labels ---

function drawPrizeName(name, r, color) {
    ctx.font = `900 36px ${FONT}`
    ctx.textAlign = "center"
    ctx.lineJoin = "round"
    ctx.lineWidth = 2
    ctx.strokeStyle = color
    ctx.strokeText(name, WIDTH / 2, cellY(r) + CELL / 2 + 2)
}

// Arrow stickers on both sides, pointing at a row
function drawArrows(r, lines, fill, textColor) {
    const y = cellY(r)
    for (const side of [1, -1]) {
        ctx.save()
        ctx.translate(side === 1 ? 0 : WIDTH, y)
        ctx.beginPath()
        ctx.moveTo(side * 1, 3)
        ctx.lineTo(side * 58, 3)
        ctx.lineTo(side * 80, CELL / 2)
        ctx.lineTo(side * 58, CELL - 3)
        ctx.lineTo(side * 1, CELL - 3)
        ctx.closePath()
        ctx.fillStyle = fill
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = "#0b0a0d"
        ctx.stroke()
        ctx.fillStyle = textColor
        ctx.textAlign = "center"
        ctx.font = `italic 900 14px ${FONT}`
        lines.forEach((line, i) =>
            ctx.fillText(line, side * 33, CELL / 2 + 1 + (i - (lines.length - 1) / 2) * 16, 56))
        ctx.restore()
    }
}

function endHint() {
    if (prize) return prizeAnswered ? "" : text("claimHint")
    return text(touch ? "againTouch" : "again")
}

function panelText() {
    switch (state) {
        case "idle": return text(touch ? "startTouch" : "start")
        case "lost": return [text("gameOver"), `${text(lostReason)} ${endHint()}`]
        case "major": return [text("reachedTop"), endHint()]
    }
    if (justWonMinor()) return text("minorSecured")
    return [ONE_LESS_ROWS.includes(row) ? text("oneLess") : "", text(touch ? "stopTouch" : "stop")]
}

function drawPanel() {
    const [title, hint] = panelText()
    const middle = HEIGHT - PANEL / 2
    ctx.textAlign = "center"
    ctx.fillStyle = "#ff2e5f"
    ctx.font = `900 ${touch ? 36 : 30}px ${FONT}`
    ctx.fillText(title, WIDTH / 2, middle - (hint ? 18 : 0), WIDTH - 40)
    ctx.fillStyle = "#e8e8ea"
    ctx.font = `bold ${touch ? 28 : 21}px Arial, Helvetica, sans-serif`
    ctx.fillText(hint, WIDTH / 2, middle + (title ? 22 : 0), WIDTH - 40)
}

// Little square sparks flying out of the prize pop-up
function addSparks(popup) {
    if (reducedMotion.matches) return
    const colors = ["#ff0040", "#ff4a78", "#3f63ff", "#ffe14a", "#ffffff"]
    for (let i = 0; i < 60; i++) {
        const spark = document.createElement("span")
        spark.className = "spark"
        spark.style.background = colors[i % colors.length]
        popup.append(spark)
        const angle = Math.random() * Math.PI * 2
        const distance = 60 + Math.random() * 220
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance
        spark.animate([
            { transform: "translate(0, 0)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: 0.6 },
            { transform: `translate(${x * 1.1}px, ${y + 60}px)`, opacity: 0 },
        ], { duration: 700 + Math.random() * 600, easing: "ease-out" }).onfinish = () => spark.remove()
    }
}

// --- The frame ---

function drawFrame(now) {
    ctx.textBaseline = "middle"
    ctx.drawImage(cabinet, 0, 0, WIDTH, HEIGHT)
    eachLight(now, drawLitCell)
    drawPrizeName(text("majorPrize"), ROWS - 1, "#ffc2cf")
    drawPrizeName(text("minorPrize"), MINOR_PRIZE_ROW, "#dfe8ff")
    drawArrows(MINOR_PRIZE_ROW, text("minorSticker"), "#2b1a94", "#ffffff")
    const playing = state === "moving" || state === "landing"
    ONE_LESS_ROWS.forEach((r) =>
        drawArrows(r, text("oneLessSticker"), playing && r === row ? "#ffe14a" : "#f4f2ee", "#111111"))
    drawPanel()
    requestAnimationFrame(drawFrame)
}
