# Stack to the Top

A retro arcade stacking game for the browser. Stop the sliding blocks right above the tower and climb to the top. Playable in English and Spanish.

<p align="center">
  <img src="images/gameplay.gif" width="300" alt="A full game: blocks are stacked row by row up to the major prize, which is then claimed">
</p>

## How to play

- Press **Space**, click the board or tap the screen to stop the blocks.
- Blocks that hang over the tower are lost, and the next row has fewer.
- Rows marked **ONE BLOCK LESS** take one more. Run out of blocks and the game is over.
- Row 11 secures the **minor prize**. Row 15 wins the **major prize**.
- Press **M** to mute, and use the **ES / EN** button to switch languages.

## Screenshots

| Start screen | Stacking | Minor prize secured |
|:---:|:---:|:---:|
| <img src="images/start.png" width="250" alt="Start screen with the waiting lights and the words Press Space"> | <img src="images/playing.png" width="250" alt="A tower nine rows high with a single block sliding above it"> | <img src="images/minor-secured.png" width="250" alt="Row 11 lit up with the message Minor prize secured"> |

| Winning the minor prize | Winning the major prize | Answering the question |
|:---:|:---:|:---:|
| <img src="images/minor-prize.png" width="250" alt="Pop-up saying You won the minor prize, with a Claim prize button"> | <img src="images/major-prize.png" width="250" alt="Pop-up saying You won the major prize over a board full of lights"> | <img src="images/major-question.png" width="250" alt="Sparks around a yes or no question"> |

The same game in Spanish:

<img src="images/spanish.png" width="250" alt="The game with all its texts in Spanish">

## Run it

Download the files and open `index.html` in your browser. There is nothing to install.

## Make it yours

- `scripts/prizes.js`: the prize questions and your email address. With your address set, answering "Yes" opens an email to you, already written. Anyone who opens the game can see that address.
- `scripts/main.js`: speed, number of blocks and special rows.
- `scripts/texts.js`: every other text, in both languages.
- `scripts/art.js`: colors and drawing.
- `scripts/sounds.js`: sound effects and music, all generated in code.
