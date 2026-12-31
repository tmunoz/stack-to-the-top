<p align="center">
  <b>🇬🇧 English</b> &nbsp;|&nbsp; <a href="README.es.md"><b>🇪🇸 Leer en español</b></a>
</p>

# Stack to the Top

A retro arcade stacking game for the browser. Stop the sliding blocks right above the tower, climb to the top and win a prize: **a question that you choose**.

The game can be played in English and Spanish.

<p align="center">
  <img src="images/gameplay.gif" width="300" alt="A full game: blocks are stacked row by row up to the major prize, which is then claimed">
</p>

**Jump to:** [How to play](#how-to-play) · [Screenshots](#screenshots) · [Put your own questions](#put-your-own-questions) · [Put your game online](#put-your-game-online) · [Fix a problem](#something-went-wrong)

## How to play

- Press **Space**, click the board or tap the screen to stop the blocks.
- Blocks that hang over the tower are lost, and the next row has fewer.
- Rows marked **ONE BLOCK LESS** take one more. Run out of blocks and the game is over.
- Row 11 secures the **minor prize**. Row 15 wins the **major prize**. You can only win one per game.
- Press **M** to mute, and use the **ES / EN** button to switch languages.

## Screenshots

| Start screen | Stacking | Minor prize secured |
|:---:|:---:|:---:|
| <img src="images/start.png" width="250" alt="Start screen with the waiting lights and the words Press Space"> | <img src="images/playing.png" width="250" alt="A tower nine rows high with a single block sliding above it"> | <img src="images/minor-secured.png" width="250" alt="Row 11 lit up with the message Minor prize secured"> |

| Winning the minor prize | Winning the major prize | Answering the question |
|:---:|:---:|:---:|
| <img src="images/minor-prize.png" width="250" alt="Pop-up saying You won the minor prize, with a Claim prize button"> | <img src="images/major-prize.png" width="250" alt="Pop-up saying You won the major prize over a board full of lights"> | <img src="images/major-question.png" width="250" alt="Sparks around a yes or no question"> |

## Put your own questions

You don't need to know how to program. You will change some text in **one file**, and you can do it all from your browser.

> [!IMPORTANT]
> Anyone who can see your copy of this project can read your questions and your email address. If they are a surprise, or private, use the **On your computer** option below and don't put the files online publicly.

### Step 1: Get your own copy

- **On GitHub** (best if you want a link to share): sign in to GitHub and press **Fork** at the top of this page, then **Create fork**.
- **On your computer:** press the green **Code** button, then **Download ZIP**, and unzip it.

### Step 2: Open the questions file

The file is called **`prizes.js`** and it's inside the **`scripts`** folder.

- **On GitHub:** in your copy, open `scripts`, then `prizes.js`, and press the **pencil** icon (✏️) to edit it.
- **On your computer:** open it with Notepad (Windows) or TextEdit (Mac).

### Step 3: Change the texts

You will find one block for the `minor` prize and one for the `major` prize. Inside each, `en` is what people see in English and `es` in Spanish. This is the minor prize in English:

```js
en: {
    question: "Would you share your last slice of pizza?",
    yesMessage: "Now that's true friendship!",
    subject: "I won the minor prize!",
    body: "Hi!\n\nI won the minor prize and my answer is YES.",
},
```

| Line | What it is |
|---|---|
| `question` | The yes or no question the winner gets |
| `yesMessage` | What the game says when they answer **Yes** |
| `subject` | The subject of the email. Only used if you [add your email](#step-4-optional-get-the-answers-by-email) |
| `body` | The message of the email. Only used if you add your email |

**Change only the words between the quotes.** For example, to ask someone to the movies:

```js
en: {
    question: "Do you want to go to the movies with me?",
    yesMessage: "Great! I'll bring the popcorn.",
    subject: "Yes to the movies!",
    body: "Hi!\n\nMy answer is YES.\n\nPick me up at: [write the address here]\nTime: [write the time here]",
},
```

Do the same for the other prize, and for `es` too, because players can switch languages.

**Three rules to keep the game working:**

1. Keep the quotes `"` at both ends and the comma `,` at the end of each line.
2. Don't use double quotes inside your text. Write `'hello'` instead of `"hello"`.
3. To start a new line in the email, write `\n`. Write it twice, `\n\n`, to leave an empty line. Don't press Enter inside the quotes.

### Step 4 (optional): Get the answers by email

Near the top of the same file, find this line:

```js
const PRIZE_EMAIL = PLACEHOLDER_EMAIL
```

Replace `PLACEHOLDER_EMAIL` with your address between quotes:

```js
const PRIZE_EMAIL = "your.name@example.com"
```

Now **Yes** opens the winner's email app with your `subject` and `body` already written, and they only have to press send. The game asks them to send it, so `yesMessage` is no longer shown.

If you skip this step, no email is opened and the winner sees your `yesMessage`.

### Step 5: Save

- **On GitHub:** press **Commit changes**, and again to confirm.
- **On your computer:** save the file.

### Step 6: See how it looks

Open `index.html` in your browser, or your game's link if it's already [online](#put-your-game-online). You don't have to win to see your questions:

1. On a computer, press **F12** and open the **Console** tab. On a Mac, press **Option + Command + J** in Chrome.
2. Type this line and press **Enter**. Your browser may ask you to type a phrase first to allow pasting.

```js
prize = "minor"; showPrize()
```

3. Press **Claim prize** to see your question, and answer it. To see the other one, refresh the page and use `"major"` instead of `"minor"`.

### Other texts you can change

These are in **`scripts/texts.js`**, also in English (`en`) and Spanish (`es`). The same three rules apply.

| Line | What it is |
|---|---|
| `noAnswer` | What the game says when they answer **No** (the same for both prizes) |
| `won` | "You won the minor prize!" and "You won the major prize!" |
| `title` | The name at the top of the game |

## Put your game online

GitHub can give your copy a link for free:

1. In your copy, open **Settings**, then **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main** and **/ (root)**, and press **Save**.
4. Wait a minute or two and refresh the page to see your link.

Each time you change a text, wait a minute or two and refresh your game to see it.

## Something went wrong?

- **The board is blank or nothing happens:** a quote or a comma is probably missing in the last text you changed. Compare it with the examples above.
- **My change doesn't show:** refresh the page, and check that you changed the language you are looking at.
- **Yes doesn't open an email:** the device needs an email app set up. The winner can press **Copy message** and send it by hand.

## For developers

There is nothing to install or build: open `index.html`. The rules and speed are in `scripts/main.js`, the drawing in `scripts/art.js`, and the sounds, all generated in code, in `scripts/sounds.js`.

<p align="center">
  <a href="README.es.md"><b>🇪🇸 Leer en español</b></a>
</p>
