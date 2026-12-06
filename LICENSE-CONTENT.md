# Licence of the content

The code of this repository, including the simulations, is under the MIT licence ([LICENSE](LICENSE)). Three other
things live here under other terms.

## Articles and text: CC BY 4.0

Everything written for the site is licensed under
[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
(full text: [LICENSES/CC-BY-4.0.txt](LICENSES/CC-BY-4.0.txt)). That covers:

- `src/content/techniques`, `schools`, `people`, `timeline`, `glossary`: the articles in Vietnamese
- `src/content/en`: the same articles in English
- the text of the site's pages and of its simulations, in both languages
- `docs/`: the writing guide, the translation guide and the screenshots
- `public/og.png`: the sharing image

You may copy, change and republish it, also commercially, as long as you give credit, for example:

> Scene, p10node, https://scene.p10node.org, CC BY 4.0

The site shows no frame, clip or sound from any film. Film titles, credits and scene descriptions are facts and
commentary written for the site.

## Sounds: public domain and CC0

The editing and sound simulations play short recordings, `src/demos/audio/*.mp3`. Each one is cut and mixed
from recordings that are in the public domain or dedicated to it under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Anyone may copy, change and republish them, also
commercially, without asking and without giving credit. No other licence is accepted for these files:
`bun run sounds:check`, part of `bun run check`, fails if a source in `scripts/sounds.ts` is declared under any
other licence. The check trusts that declaration, so a new source is checked by hand on its page first.

For music, the composition and the recording both have to be free. The pieces were written between 1875 and 1899
by composers who all died before 1935. The recordings were either released into the public domain by Musopen or
made by the United States Marine Band (1906, 2017), which as works of the US government are in the public domain.
The voices are LibriVox recordings, which LibriVox places in the public domain.

[`scripts/sounds.ts`](scripts/sounds.ts) records where each file comes from and exactly how it was cut and
levelled. `bun run sounds` downloads the sources and rebuilds the files. The credits below are a courtesy, not a
condition:

- `room.mp3`: [Apartment Room Tone.wav](https://freesound.org/s/426767/), cMilan, Freesound, CC0 1.0
- `night.mp3`: [Ambience_Night_Loop_Stereo.wav](https://freesound.org/s/482118/), Nox_Sound, Freesound, CC0 1.0
- `country.mp3`: [Countryside](https://freesound.org/s/458113/), brunoboselli, Freesound, CC0 1.0
- `walk.mp3`: Countryside (above) mixed with
  [Footsteps_6_Dirt_shoe.wav](https://freesound.org/s/353799/), monte32, Freesound, CC0 1.0
- `steps.mp3`: Footsteps_6_Dirt_shoe.wav (above)
- `train.mp3`: [steam-train-whistle.wav](https://freesound.org/s/188240/), gadzooks, Freesound, CC0 1.0
- `knock.mp3`: [Knock on the door](https://freesound.org/s/256513/), HunteR4708, Freesound, CC0 1.0
- `thunder.mp3`: [Thunder Clap OWB KY 441x16.wav](https://freesound.org/s/194364/), Dave Welsh, Freesound, CC0 1.0
- `radio.mp3`: Maple Leaf Rag (Scott Joplin, 1899), played by the United States Marine Band in 1906,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1906_-_Scott_Joplin's_Maple_Leaf_Rag_(1899)_played_by_the_United_States_Marine_Band.ogg),
  public domain
- `score.mp3`: Morning Mood from Peer Gynt (Edvard Grieg, 1875), Musopen Symphony,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Grieg_-_Peer_Gynt_Suite_No._1,_Op._46_-_I._Morning_Mood_(Musopen_Symphony).flac),
  public domain
- `motif.mp3`: In the Hall of the Mountain King from Peer Gynt (Edvard Grieg, 1875), Musopen Symphony Orchestra,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg),
  public domain
- `happy.mp3`: The Washington Post (John Philip Sousa, 1889), United States Marine Band, 2017,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sousa%27s_%22The_Washington_Post%22_-_United_States_Marine_Band_(2017).mp3),
  public domain (a work of the US federal government)
- `voice-a.mp3`, `voice-b.mp3`, `talk.mp3`, `phone.mp3`: Pride and Prejudice (Jane Austen), chapter 1,
  dramatic reading by LibriVox volunteers, [LibriVox](https://librivox.org/pride-and-prejudice-by-jane-austen-3/),
  public domain
- `narrator.mp3`: Moby Dick (Herman Melville), chapter 1, read by Stewart Wills,
  [LibriVox](https://librivox.org/moby-dick-by-herman-melville), public domain

## Typefaces: SIL Open Font License

Big Shoulders Display, Literata and JetBrains Mono are installed from npm (`@fontsource-variable/*`) and shipped
with the built site under the SIL Open Font License 1.1.
