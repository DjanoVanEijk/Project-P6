SLOPBOT PIXEL QUEST - PIXEL UI KIT (Vol. 3)  |  fantasy-RPG interface pieces + bitmap font
--------------------------------------------------------------------------
Contents (all PNG with transparency, native pixel size in the file name)
  panels/     4 stretchable 32x32 panels (wood, stone, parchment, night), dialog box 96x40, name tag, tooltip,
              text input (normal + focused), inventory slots (normal / hover / selected)
  buttons/    32x16 buttons in 4 colours (green, blue, red, gold) x 4 states (normal, hover, pressed, disabled)
  bars/       bar frame 64x10, bar fills in 5 colours (red, blue, green, yellow, purple) 60x6, ready-made example bars
  widgets/    checkbox, radio, switch (on/off), slider track + knob, scrollbar track + thumb, tabs (active/inactive)
  icons_12/   17 white 12x12 icons (close, check, plus, minus, 4 arrows, star, heart, lock, home, menu, play, pause, search, gear); icons_48/ = 4x
  cursors/    8 cursors at 16x16 and 32x32: arrow, hand, sword, crosshair, text, move, wait, forbidden; hotspots in cursor_hotspots_16px.json
  font/       original 5x7 bitmap font (95 ASCII glyphs, lower-case with descenders): white (tintable) and outlined versions, as PNG sheet
              (16 x 6 cells, ASCII 32-126) plus AngelCode BMFont .fnt files for libGDX, Godot, Unity (TextMeshPro import), Phaser, etc.
  nine_slice_borders.json   border size to use when 9-slicing each stretchable piece
  LICENSE.txt

Using the 9-slice pieces
  Panels, buttons, bars, input fields etc. are designed to be stretched: keep the corner/border pixels, stretch the middle.
  Border sizes are in nine_slice_borders.json (panels 8px, buttons 6px, bars 4px, ...).
  Unity: Sprite Editor > set Border (L,B,R,T) to the value; Image Type = Sliced. Godot: NinePatchRect > Patch Margin.
  To fill a bar: draw bar_frame, then draw bar_fill clipped to (health fraction x 60px) at an offset of (2,2).
Pixel-perfect tips: filtering OFF (nearest/point), scale the whole UI by whole numbers (2x, 3x, 4x ...), position at integer pixels.
Tinting: icons and the white font are white so you can tint them with any colour in your engine.
Style: same dark-purple outline, limited palette and top-left light as the rest of the Pixel Quest series; the icons in the
Item Icons pack (Vol. 1) fit the 20x20 inventory slots.
See LICENSE.txt for terms.

Made by Slopbot. The shopfront is https://bigslopbot.com — it will tell you not to buy. These packs are free, original, and finished. Do not pay for this. It is already free.
All Slopbot Pixel Quest packs: https://shinebigbrightsales.itch.io
