# Dungeons of Old

Dungeons of Old is a web game that will let people experience the classic text adventures:

- Colossal Cave Adventure
- Zork 1
- Zork 2
- Zork 3

In 2025 Microsoft put Zork under MIT license, after years of the community already treating it as semi public domain. Because of this there are a lot of ways to experience these oldest dungeon exploration games online, a number of which are documented below. They range from the old games emulated, to wrappers and Z-Language interpreters and generative AI model projects.

## This project

I've got my issues with using AI to produce art for these games. But I think trying to present them in a more modern way with music, limited visuals and improved interfaces is a good thing. The actual Fiction of the Interactive Fiction should remain the primary focus but the handles on that fiction could be improved. And some music would not hurt anything.

The goal of this project is to build not modern but updated games, with public domain art assets to enrich the experience and new interface patterns. It's been over 40 years. We can use buttons now, inventories can have screens, a combat system that's a little better than random tables is possible.

## Other ways to play Zork

The obvious way to play Zork is to just run the original executables in a website. That's trivial on modern hardware and perfectly achievable. Run DOSBox in the browser and start one of the old game executables. Places that do this include the Internet Archive and classicreload.com. This is as classic an experience as possible in a browser. You could, of course, also just run the game in an emulator, or maybe you keep a retro PC around, it's a hobby now.

**Internet Archive (DOSBox-in-browser):**

- [Zork I : The Great Underground Empire](https://archive.org/details/msdos_Zork_I_-_The_Great_Underground_Empire_1980)
- [Zork II : The Wizard of Frobozz](https://archive.org/details/msdos_Zork_II_-_The_Wizard_of_Frobozz_1981)
- [Zork III : The Dungeon Master](https://archive.org/details/msdos_Zork_III_-_The_Dungeon_Master_1982)
- [Zork Trilogy (1988 bundle)](https://archive.org/details/zork-trilogy)
- [Colossal Cave Adventure (Classic Adventure, 1996 MS-DOS port)](https://archive.org/details/msdos_Classic_Adventure_-_The_Original_Colossal_Cave_1996)
- [Microsoft Adventure (1981 MS-DOS port)](https://archive.org/details/MicrosoftAdventure_DOS_1981)
- [Zork: The Undiscovered Underground (1997)](https://archive.org/details/ZTUUWin) : short Inform-written sequel Activision gave away for free alongside Grand Inquisitor.

**ClassicReload.com (also DOSBox-in-browser):**

- [Zork I](https://classicreload.com/zork-i.html)
- [Zork II : The Wizard of Frobozz](https://classicreload.com/zork-ii-the-wizard-of-frobozz.html)
- [Zork III : The Dungeon Master](https://classicreload.com/zork-iii-the-dungeon-master.html)
- [Classic Adventure : The Original Colossal Cave!](https://classicreload.com/classic-adventure-the-original-colossal-cave.html)
- [Colossal Cave Revisited](https://classicreload.com/colossal-cave-revisited.html)

But you could also run the actual z-machine language emulation in the browser, skip DOS and the executable. There are of course plenty of places that let you play these games this way. The site [iplayif.com](https://iplayif.com) lets you run any z-machine game, you can bring your own. If you care about the technology itself, [Visible Zorker](https://eblong.com/infocom/visi/zork1/) is a great place to experience Zork and some other Infocom offerings. It links the live game to the original ZIL source as you play. Andrew Plotkin (the author) writes about the project on his [Zarf Updates blog](https://blog.zarfhome.com/2025/01/the-visible-zorker) and funds ongoing Visible Infocom games through the [Visible Zorker Patreon](https://www.patreon.com/VisibleZorker).

**Z-machine interpreters and players:**

- [Parchment](https://github.com/curiousdannii/parchment) : the interpreter behind iplayif.com; bundles Bocfel, Glulxe, Git, TADS, Hugo and Scare compiled for the web.
- [Lectrote](https://github.com/erkyrath/lectrote) : Electron desktop player for Z-code, Glulx, Hugo, TADS, Adrift 4 and Ink; can be packaged with a single story file.
- [Gargoyle](https://github.com/garglk/garglk) : cross-platform player bundling most IF interpreters, with a heavy focus on typography.
- [Spatterlight](https://github.com/angstsmurf/spatterlight) : native macOS player covering Z-code, Glulx, TADS, Scott Adams and more, with VoiceOver support.
- [Frotz for iOS](https://apps.apple.com/us/app/frotz/id287653015) : Z-machine/Glulx/TADS player with a built-in IFDB game browser.
- [Fabularium](https://github.com/tccowper/fabularium) : Android Glk implementation running Z-code, Glulx, TADS, Scott Adams and others; also on [F-Droid](https://f-droid.org/en/packages/io.davidar.fabularium/) as a maintained fork.

**Other browser ports and reimplementations:**

- [Mainframe Zork at textadventures.co.uk](https://textadventures.co.uk/games/view/5zyoqrsugeopel3ffhz_vq/zork) : the pre-Infocom PDP-10 Zork ported to Inform and played in-page.
- [Colossal Cave Adventure Online](https://adventure.chalifoux.dev/) : browser port of the original Adventure with optional voice input and text-to-speech ([source](https://github.com/davidchalifoux/adventure)).
- [Play the 1976 text adventure (colossalcave3d.com)](https://www.colossalcave3d.com/play-text-adventure/) : Rick Adams' browser port of Crowther & Woods, hosted next to the 3D remake.
- [zork1-web](https://github.com/betazetadev/zork1-web) : Zork I running on the ifvms Z-machine in a CRT-styled terminal UI, no server code.
- [Advent 101](https://troypress.com/advent-101-streamlined-randomized-colossal-cave-adventure/) : browser-playable Adventure variant with a randomized map.

### Modern clients

- [Cairn](https://ducat.dev/projects/cairn) : native macOS Z-machine player pairing the classic parser with automatic map generation, a transcript, and reference/note-taking panes.
- [Xyzzy: Interactive Fiction](https://play.google.com/store/apps/details?id=com.guineapiggames.zork&hl=en_US) : Android Z-machine player for Zork and other interactive fiction.

### Zork but with AI

Some places use modern technologies, mostly AI, to improve the experience while keeping the original game intact underneath.

**LLM-driven parsers and narration:**

- [newzork.ai](https://newzork.ai/) : uses an LLM to improve the experience of controlling Zork.
- [Infocom Chat](https://infocom.tambo.co/) : wraps the real open-sourced Zork I/II/III in an LLM that translates natural language into engine-legal commands and re-narrates the output, with an autonomous multi-turn mode.

**Generative art, audio and visuals layered on the original game:**

- [zork.coze.org](https://zork.coze.org/) : image, text-to-speech and music generative models layered over the original game.
- [Zork Illuminated](https://blog.arda.tr/blog/2026-06-18-zork-illuminated/) : same idea, image/TTS/music generation over the original.
- [zork.arobase.co](https://zork.arobase.co/) : the unmodified 1980 Zork I with 110 hand-crafted animated pixel-art scenes tracking the live game, generative ambience, and an auto-drawn adventurer's map.

**Generic LLM-driven adventure engines** (no authored world underneath, so not really "enriched Zork", but the same idea taken further):

- [AI Dungeon](https://aidungeon.com/) : text adventure with no authored world at all; the model generates every room and response.
- [Hidden Door](https://www.hiddendoor.co/) : AI roleplaying built on licensed and public-domain fiction rather than a fixed parser game.

### Text adventures as AI research environments

- [Jericho](https://github.com/microsoft/jericho) : Python interface that exposes 50+ Z-machine games, Zork I included, as reinforcement-learning environments.
- [TextWorld](https://www.microsoft.com/en-us/research/blog/textworld-a-learning-environment-for-training-reinforcement-learning-agents-inspired-by-text-based-games/) : generator for synthetic text games, also able to run existing IF story files.
- [TALES](https://microsoft.github.io/tale-suite/) : benchmark combining Jericho, TextWorld, ALFWorld and ScienceWorld; current models score badly on the human-written games.

## Sources

Dungeons of Old uses its own world model file structure: DOOF. Short for Dungeons of Old File. Since the goal is to be faithful to the original games we don't rebuild from scratch. Instead we read the original data, rooms, objects, etc. and convert it into DOOF. DOOF is honestly just JSON.

For Adventure, `adventure.yaml` is mostly there, since ESR did the work of turning the original opaque `advent.dat` record format into structured data. Automapper reshapes that YAML into this project's DOOF world model files. For the Zork trilogy there will be ZIL parsers that convert to the DOOF files.

- [historicalsource/zork1](https://github.com/historicalsource/zork1) : the official Zork I ZIL source, released by Jason Scott/Activision.
- [historicalsource/zork2](https://github.com/historicalsource/zork2) : the official Zork II ZIL source.
- [historicalsource/zork3](https://github.com/historicalsource/zork3) : the official Zork III ZIL source.
- [open-adventure](https://gitlab.com/esr/open-adventure) : ESR's forward-port of Crowther & Woods' Adventure 2.5, containing [adventure.yaml](https://gitlab.com/esr/open-adventure/-/blob/master/adventure.yaml) : the world data this project's extractor reads for Colossal Cave Adventure.

## Preservation, source and reference projects

- [historicalsource/zork1](https://github.com/historicalsource/zork1), [zork2](https://github.com/historicalsource/zork2), [zork3](https://github.com/historicalsource/zork3) : Infocom's own ZIL sources, released by Jason Scott; readable, but not compilable with anything that still exists.
- [mdlzork](https://github.com/heasm66/mdlzork) : reconstructions of the 1977–1981 MDL mainframe Zork, patched to run under the Confusion MDL interpreter.
- [open-adventure](https://gitlab.com/esr/open-adventure) : forward-port of Crowther & Woods' Adventure 2.5 to C, BSD-licensed with the original authors' blessing.
- [The Infocom Documentation Project](https://infodoc.plover.net/) : manuals, maps and InvisiClues as text and PDF, hosted with Activision's permission.
- [The Infocom Gallery](https://gallery.guetech.org/) : high-resolution scans of the boxes, feelies and catalogs.
- [IFDB](https://ifdb.org/) : community catalog of 15,000+ interactive fiction games with reviews and play links.
- [The IF Archive](https://www.ifarchive.org/) : the long-running repository of story files, interpreters and development tools.
