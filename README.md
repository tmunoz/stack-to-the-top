# Stack to the Top

A retro arcade stacking game for the browser. Stop the sliding blocks right above the tower and climb to the top. Playable in English and Spanish.

## How to play

- Press **Space**, click the board or tap the screen to stop the blocks.
- Blocks that hang over the tower are lost, and the next row has fewer.
- Rows marked **ONE BLOCK LESS** take one more. Run out of blocks and the game is over.
- Row 11 secures the **minor prize**. Row 15 wins the **major prize**.
- Press **M** to mute, and use the **ES / EN** button to switch languages.

## Run it

Download the files and open `index.html` in your browser. There is nothing to install.

## Make it yours

- `scripts/prizes.js`: the prize questions and your email address. With your address set, answering "Yes" opens an email to you, already written. Anyone who opens the game can see that address.
- `scripts/main.js`: speed, number of blocks and special rows.
- `scripts/texts.js`: every other text, in both languages.
- `scripts/art.js`: colors and drawing.
- `scripts/sounds.js`: sound effects and music, all generated in code.
