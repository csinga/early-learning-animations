# Little Lessons

A browser companion to my Baby Dodo animation work on the alphabet, preschool routines, school buses and street awareness. This interactive version uses an original illustrated school scene, moving clouds, a traveling bus and short questions.

## Play together

Download the repository and open `index.html`. Choose one of four lessons and answer with a click or the keyboard. A correct answer unlocks the next card. At the end, play the set again or change topics. Motion can be paused and the scene respects the system's reduced-motion setting.

The 35 cards comprise 26 letter prompts and three questions per routine. The page runs locally with no account, tracking, external libraries or network calls. An adult can read the questions aloud.

## Edit a lesson

The data and interaction code live in [lessons.js](lessons.js). Each card needs a title, prompt, visual cue, correct answer, two alternatives and scene. Run `node test.cjs` to check alphabet coverage and every answer set. The browser version stands on its own and does not require the original video files.

Author · Cedric Singa
