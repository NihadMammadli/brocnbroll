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
| `heal.py` | The repairs after the design review: mural joint and edge, ribs, burger shadows, depth map |

The right door leaf is the left one mirrored and moved up, because no
photograph shows the right leaf straight on. Replace it when there is one.

## The opening doors

| Script | Makes | Needs |
|---|---|---|
| `doors.py` | The frames and the stills of the 3D doors | Blender 4.5 |
| `photos.mjs` | The photographs of 16 December 2026 as masters, the two dining rooms included | Node, sharp |
| `room.py` | Puts the dining room behind the doors in the finished frames. No rendering: about ten seconds a film | Python, Pillow |
| `finish.py`, `brass.py` | Brighter lettering, then the films in `public/film` | Python, ffmpeg |

Another room behind the doors is a new photograph, `room.py` and `finish.py film`. Only
new doors need Blender. The branch `v2` has the commands in its README.
