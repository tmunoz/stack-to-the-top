// The prizes: edit the texts here to make the game your own.
// Everything in this file can be read by anyone who opens the game, the email address too.

// Put your own address here and "Yes" will open the player's email app with the message ready.
// While it is the placeholder, "Yes" shows yesMessage instead and no email is opened.
const PLACEHOLDER_EMAIL = "you@example.com"
const PRIZE_EMAIL = PLACEHOLDER_EMAIL

const PRIZES = {
    minor: {
        en: {
            question: "Would you share your last slice of pizza?",
            yesMessage: "Now that's true friendship!",
            subject: "I won the minor prize!",
            body: "Hi!\n\nI won the minor prize and my answer is YES.",
        },
        es: {
            question: "¿Compartirías tu última porción de pizza?",
            yesMessage: "¡Eso es amistad de verdad!",
            subject: "¡Gané el premio menor!",
            body: "¡Hola!\n\nLlegué al premio menor y mi respuesta es SÍ.",
        },
    },
    major: {
        en: {
            question: "Are you officially an arcade legend?",
            yesMessage: "We knew it! Take a screenshot and show off.",
            subject: "I won the MAJOR prize!",
            body: "Hi!\n\nI made it to the top, won the major prize and my answer is YES.",
        },
        es: {
            question: "¿Eres oficialmente una leyenda del arcade?",
            yesMessage: "¡Lo sabíamos! Haz una captura y presume.",
            subject: "¡Gané el PREMIO MAYOR!",
            body: "¡Hola!\n\nLlegué a la cima, gané el premio mayor y mi respuesta es SÍ.",
        },
    },
}

const sendsEmail = PRIZE_EMAIL !== PLACEHOLDER_EMAIL

// A link that opens the player's email app with everything filled in
function emailLink({ subject, body }) {
    const lines = body.replace(/\n/g, "\r\n")  // the line breaks email links expect
    return `mailto:${PRIZE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`
}
