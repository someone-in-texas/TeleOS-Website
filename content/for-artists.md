## Try your art in a scene {#studio}

Imagine a paper boat crossing a painted lake. In the game, a player could steer the boat through lights to add notes to your song. Try the motion here first. Choose **Play scene** for a 12-second crossing, or drag the slider to set your own pace.

[[studio]]

Try a wide drawing as the backdrop and a transparent PNG as the boat. A bird, a beetle or a scrap of folded paper works just as well. Choose a track to hear how it feels in motion. These files stay in this browser preview. To use them in a game, follow the steps below.

## Keep your originals private {#privacy}

> **Studio tip · Let Codex work with stand-ins.** A plain rectangle the size of your character and a silent loop the length of your song are enough to write and test the code. Keep private art, recordings and working files outside the coding environment. You can finish the game without sending them to a model.

1. **Separate the work.** Give your coding tool access to a project containing only placeholders. Keep the masters in a location it cannot read, such as a disconnected drive. Share dimensions, timing and filenames. Leave private files, screenshots, screen access and links to the originals out of the session. A Git ignore rule alone won’t restrict file access.
2. **Check training settings before you start.** For Codex with a personal ChatGPT account, open ChatGPT on the web and turn off **Settings → Data Controls → Improve the model for everyone** before starting a new conversation. Avoid sending feedback on a sensitive conversation. Feedback can include the conversation for training. Review [OpenAI’s data controls](https://help.openai.com/en/articles/7730893-data-controls-faq) or your workspace’s policy. Other coding services have their own settings.
3. **Swap the files yourself.** End the session and close the coding tool. In a separate local play copy, replace the stand-ins with exports using the same names, formats and dimensions. Test in TeleOS yourself. For later code changes, return to the placeholder project.

Training preferences and data retention are separate. Turning off training still allows a service to process what you send and keep saved chats. [How OpenAI uses content](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance).

[[localfiles]]

## Pack a small art kit {#files}

Start with exports. Keep the layered painting, animation project and multitrack recording in your studio folder. The example below uses three files inside the new game’s playable folder.

```text
assets/
  lake.webp
  boat.png
  theme.mp3
```

| Your file | What to tell Codex |
| --- | --- |
| A landscape, 1600 × 900 | “Keep the horizon level. Leave the top quarter clear for text. Show the whole painting on a wide display.” |
| A transparent boat, 240 × 160 | “Place the waterline 12 pixels above the bottom edge. Count only the hull when testing a collision.” |
| A 12-second loop | “Start the music on the player’s first press. Loop on the downbeat and pause with the game. Give the player a mute button.” |

Those sizes are examples. Cropping, alignment, timing and the space around a drawing can matter more than resolution. If you’re using stand-ins, describe the real exports in enough detail to keep those decisions yours.

## Ask Codex to build the first crossing {#prompt}

[Install TeleOS](/install/) and open its project folder in Codex. Change the example to fit your idea, then copy it into a new conversation.

```prompt
Read AGENTS.md and the game authoring guide for my edition of TeleOS. Start a new offline TeleOS game in a fresh MyCartridges project with a unique ID. Show me the folder before adding anything else. If we keep progress between sessions, use Universal Saves.

I’m directing the art and sound. Use simple colored shapes and silence for now. Write the code so I can drop in assets/lake.webp (1600 × 900), assets/boat.png (240 × 160, transparent) and assets/theme.mp3 (12 seconds) later. Leave my source files alone. Don’t seek out or generate replacement art or music.

Let me steer the boat left and right with the arrow keys or D-pad. Place three lights over the water. Each time the hull reaches one, light it up and show a ripple. After all three, offer another crossing. Keep the screen readable with sound off.

Test one complete crossing, restart, mute, suspend and resume with stand-ins. Tell me exactly where the three exports go. Stop so I can play and give you notes. Keep the project local.
```

After testing, give a direction you can check in the next build. “The boat looks like it’s skating. Let it glide half a boat length when I release the button.” Ask to try that change before adding anything else.

## Other ways to begin {#examples}

### Start with four drawings {#drawings}

Export four equally sized frames of a fox stepping through snow. Keep the planted paw on the same baseline. Put the frames in a row with no gaps. A single image containing those frames is called a sprite sheet.

```prompt
Use a 512 × 128 stand-in with four 128-pixel frames. While I hold left or right, cycle the frames at six per second. Stop on the first frame when I let go. Keep the feet at the same height. Let me change the speed in one place and test it with a controller.
```

### Start with a rhythm {#music}

Clap a phrase into a recorder. Mark three moments where the player could answer. Try it once with the sound muted to see whether the picture carries the rhythm too.

```prompt
Make a call-and-response round. Use a silent four-second loop. Flash the three pads at 0.5, 1 and 1.5 seconds. Let me answer with A or Space two seconds later. Use the audio clock, add a timing adjustment and show early or late hits visually. Let me repeat the phrase without a score penalty.
```

## Check the feel on a TV {#playtest}

Open the playable copy in windowed TeleOS using **Add Game → Add Manually… → Choose Local…**. Select the folder containing `cartridge.xml`. Keep one active copy of each game ID in your library.

- Sit where a player will sit. Check your smallest text and the outline of the moving character against the lightest and darkest parts of the scene.
- Play through the music loop twice. Listen for a click or a pause. Suspend the game and resume it. The music should continue once.
- Mute the TV and try again. Make each important sound visible through color, movement or a caption.

[More playtesting ideas](/developers/testing/) · [Using a controller](/developers/input/)

## Frequently asked questions {#faq}

### Can I make a game without writing code? {#no-code}

Yes. Describe one action and what the player should see or hear in return. Ask Codex to write and test the cartridge. Your job is to play each version, choose what feels right and decide when the game is ready.

### Can I use my own drawings, music and recorded voices? {#own-work}

Yes. Export copies in formats the game can play, such as PNG or WebP for pictures and MP3 or WAV for audio. Tell Codex how each file should behave. If you plan to share the game, check the permissions for any collaborators, fonts, samples and recordings.

### Does Codex need to see my finished artwork? {#stand-ins}

No. Use the [stand-in workflow](#privacy) to keep finished work outside the coding session. A description such as “the character’s feet are at pixel 144” is often enough to solve an alignment problem.

### Do I need Codex to play the finished game? {#offline}

No. TeleOS runs the cartridge on your computer. A game built with local files and offline networking can play without an internet connection or a coding account.

### Can I sell the game? {#selling}

Yes. All official TeleOS games are free. Independent creators can [open their own shop](/developers/shops/) and choose how to share or [sell their work](/developers/shops/#selling). Try a free first chapter and a paid full edition. TeleOS takes no share of your sales. You can also approach an independent shop that accepts submissions.

[Make your first game](/make-games/) · [Package and share a finished cartridge](/developers/publishing/)
