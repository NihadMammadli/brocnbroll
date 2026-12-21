# How the masters were made

A record, not a pipeline: these scripts ran once, in this order, to turn the
client's photographs and menu PDFs into the files in `media/masters/`. They expect
Python with pillow-heif, opencv, onnxruntime and svgpathtools, the PDF pages
converted with poppler, and a working folder called `.work/`.

| Script | Makes |
|---|---|
| `flat.py` | The left door leaf, straightened from `exterior/front-door-8235.heic` |
| `mural.py` | The painted roses without the boards, and the boards without the roses |
| `cut1.py` | One object cut out of a photo (ISNet model) |
| `depth.py` | The room's depth map (Depth Anything V2, small) |
| `paper.py` | The wallpaper as a repeating tile |
| `frame.py` | The empty gold frame, from the one around the goat |
| `art.py`, `vec.py` | The wordmark, monogram and drink drawings in `lib/art.ts` |
| `masters.py` | Everything above, cleaned and written to `media/masters/` |
| `wine-roses.mjs` | The roses of the printed wine card, cut free from their dark ground (Node, sharp) |
| `weight.mjs` | The lower end of the clock's weight and the rings of its chains, which the photograph cuts off (Node, sharp) |
| `heal.py` | The repairs after the design review: mural joint and edge, ribs, burger shadows, depth map |

The right door leaf is the left one mirrored and moved up, because no
photograph shows the right leaf straight on. Replace it when there is one.

`photos.mjs` (Node, sharp) made the masters of the photographs of 16 December 2026, with
the two dining rooms that stand behind the doors. The carved 3D doors of version 2 and
their scripts are on the branch `v2`.
