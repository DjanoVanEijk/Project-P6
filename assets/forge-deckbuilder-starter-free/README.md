# Forge Deckbuilder Starter (free)

Everything a card battler needs in one consistent pixel style: card frames, card-game icons, battle UI,
pixel fonts, sound effects and music loops. Made for deckbuilders, roguelikes and turn-based battles.

## What is inside (counted by the build)

- 5 card frames (one per card type, common rarity) + 5 without labels, 5 art backdrops, 2 card backs, 2 cost gems, 2 glows
- 24 card-game icons (16x16)
- 22 battle UI parts (button with 4 states, panel, tooltip, bars, gauge cells, map badges, orb, target arrow)
- Every image at 1x, 2x and 4x, plus atlases with JSON
- 2 pixel fonts (Forge Sans, Ember Tiny) as TTF and BMFont
- 32 sound effects, WAV + OGG
- 1 seamless music loop (Embers on the Road, 40 s)

## Card layout (1x pixels, card is 88 x 124)

- Title plate: x 5, y 5, 78 x 13
- Art window: x 6, y 20, 76 x 40. It is transparent: draw your art first, then the frame on top.
  `cards/art_backgrounds` has a ready backdrop per card type.
- Type tab: centred on the bottom edge of the art. `frames_no_label` has blank tabs if you localise.
- Text box: x 6, y 70, 76 x 48 (five lines of Forge Sans).
- Cost gem: 17 x 17, placed at x 1, y 14 in the previews.
The same numbers are in `cards/layout.json`.

## Import

Use nearest-neighbour (point) filtering and no compression, or the pixels blur.
9-slice borders for buttons, panels, bars and ribbons are in `ui/atlas_ui.json` as [left, top, right, bottom] at 1x.

- Godot: Texture Filter = Nearest. NinePatchRect patch margins = the 9-slice values. Fonts: use the .ttf (turn off antialiasing,
  size = a multiple of the "crisp at" size) or import the .fnt as FontFile.
- Unity: Filter Mode = Point, Compression = None, Pixels Per Unit = 16 x your scale. Sprite Editor border = the 9-slice values.
- Web / Phaser / PixiJS: `image-rendering: pixelated`; load the .fnt with the bitmap-font loader, or the .ttf with @font-face.

## Fonts

- **Forge Sans** (`forge-sans`): 5x7 body font with true lowercase. Crisp at 8, 16, 24, 32 px.
- **Ember Tiny** (`ember-tiny`): 3x5 capitals and digits for labels, damage numbers and tiny HUDs (lowercase shows as capitals). Crisp at 6, 12, 18 px.

## Honest notes

- Sounds and music are synthesised (chiptune style), not recorded. The music loops are simple generated beds.
- Forge Sans Bold and Forge Display are made from Forge Sans by code (thickened / doubled with smoothed corners).
- Ember Tiny has capitals, digits and punctuation; lowercase letters show as capitals.
- Characters in the battle mock-up come from the Pixel Sprites pack and are not part of this kit.

## The full kit

The full Forge Deckbuilder Kit has:
- 20 card frames (5 types x 4 rarities) + the same 20 without the type label
- 6 card backs, 5 art backdrops, 6 cost gems, 5 card glows, 5 mini cards
- 69 card-game icons (16x16): 12 intent, 23 status, 13 resource, 10 map, 11 action
- 50 battle UI parts: buttons (4 colours x 4 states), panels, tooltip, intent bubble, bars, heat/energy gauge cells, map node badges, orbs, target arrow, ribbons
- Every image at 1x, 2x and 4x, plus atlases with JSON (rects + 9-slice borders)
- 4 pixel fonts (Forge Sans, Forge Sans Bold, Forge Display, Ember Tiny) as TTF and BMFont (.fnt + PNG at 1x and 2x)
- 268 sound effects (67 sounds x 4 variations, 133 s), WAV 44.1 kHz 16-bit + OGG: 12 cards, 4 economy, 8 forge, 13 combat, 10 status, 12 flow, 8 ui
- 5 seamless music loops (169 s): Embers on the Road (map / menu, 96 bpm), Sparks Fly (battle, 140 bpm), The Forge Heart (boss, 158 bpm), By the Hearth (rest / shop, 84 bpm), Anvil Song (title / victory, 120 bpm)

Get it at https://whop.com/erick-muteti/ or on itch.io. This free starter is complete enough to ship a small game on its own.

`previews/battle-mockup-full-kit.png` shows the full kit; some parts in it are not in this free starter.

