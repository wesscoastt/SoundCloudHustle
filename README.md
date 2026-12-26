# SoundCloud Hustle

A rap career game that runs in the browser. Make a beat, write the bars, record the take, put it out, and work your way from a coat closet to an arena.

Play it at https://wesscoastt.win/SoundCloudHustle/

## What is in it

- **A real sampler.** Eight styles, drums and melody on a step grid, your own tempo, key, chords and instrument. What you hear is made on the spot; there are no audio files.
- **A notebook.** Eight subjects, couplets to finish, or write every line yourself. Rhyme and rhythm are scored.
- **The mic.** Ride the beat word by word, or record your own voice and hear it mixed into the song. Songs can be saved as WAV files.
- **Shows and battles.** Four venues with a live crowd, and four rivals on the corner.
- **A career.** Rent, sleep, hype, radio, tapes, a record deal to sign or turn down, gear, a loft, and an arena.
- **A second half, and an ending.** Five cities that each want their own kind of set, an awards season for your best tape, one last night where it started, and credits that remember what you did. After that: a different open mic every week, ten long goals, and New Game+.

Progress is saved in the browser on this device, voice recordings included. Nothing is uploaded. Saves from the older version of the game carry over.

## Controls

| | Walk | Use | Phone | On stage |
|---|---|---|---|---|
| Keyboard | WASD or arrows | E | P | J K L |
| Touch | Drag on the left, or tap where to go | Red button, or tap the thing | Phone button | Tap left, middle, right |
| Controller | Left stick | A | Y | X A B, or the d-pad |

Every screen works with a controller alone: A chooses, B goes back a step, and the strip along the bottom of each panel shows the rest. Menu holds a show, and so does a controller that drops out. The prompts follow whatever you touched last. On a keyboard, Escape holds a show.

## Working on it

```
npm install
node build.mjs .        # writes index.html, game.js and the rest into this folder
node --test tests/*.mjs
```

The source is in `src/`. The files at the top level are the built game, which GitHub Pages serves as they are.

Built with three.js. Fonts: Bricolage Grotesque, Gochi Hand and Doto (SIL Open Font License).

An independent, fictional game. Not affiliated with, endorsed by, or connected to SoundCloud.
