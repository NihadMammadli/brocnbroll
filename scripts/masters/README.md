# How the masters were made

A record, not a pipeline. These scripts ran once to turn the client's photographs
and menu PDFs into files in `media/masters/`. They read from and write to a working
folder called `.work/`.

| Script | Makes | Needs |
|---|---|---|
| `doors.py` | The film and the stills of the doors: carved panels, brass name, the dining room behind | Blender 4.5 |
| `flat.py`, `mural.py`, `heal.py` | Their painted roses, straightened from a photo and lifted off the boards. `doors.py` paints them on the panels | Python, OpenCV |
| `paper.py` | Their wallpaper as a tile that repeats | Python, OpenCV |
| `photos.mjs` | The photographs of 16 December 2026 as masters: the two dining rooms, the lounge, the long table, the terrace | Node, sharp |
| `room.py` | Puts the dining room behind the doors in the finished frames. No rendering: about ten seconds a film | Python, Pillow |
| `art.py`, `vec.py` | The wordmark, from the bar card PDF | Python, poppler |
| `cut1.py`, `depth.py`, `frame.py`, `masters.py`, `heal2.py` | Cut-outs and a depth map for the first version of the site. No longer used | Python, ONNX |

Rendering the doors again, for example once there is a photograph of the real ones
closed. `tall` is for phones, `wide` for computers, `close` for the last screen. The
arguments are the frames, the samples, the scale and `gpu` for the graphics chip
(without it the processor does the work, ten times slower):

```bash
blender -b --factory-startup -P doors.py -- tall hd/p 1-155 22 1.5 gpu
blender -b --factory-startup -P doors.py -- wide hd/w 1-155 22 1.2 gpu
blender -b --factory-startup -P doors.py -- close hd/close 1 128 2.5 gpu
python finish.py p && python finish.py w
python room.py p media/masters/photos/room-tall.jpg lit room && python room.py w media/masters/photos/room-wide.jpg lit room
python finish.py film p doors-tall && python finish.py film w doors-wide
```

`brass.py` brightens the lettering and nothing else. `finish.py` does that to every
frame and makes the film, at 60 frames per second. The last frame of each film and
the photograph that follows it show exactly the same part of the room. If the camera
changes, change `room-tall` and `room-wide` in `scripts/images.config.mjs` with it.

The doors on the site are our drawing of the entrance, not a photograph of it: the
real ones are flat boards with the roses painted in full colour.

The stew and the beer are the client's own clips, cut short at their natural speed.
`stew-s.mp4` and `beer-s.mp4` are the same clips 810 pixels wide, for phones.
`components/Film.tsx` picks between them by the width of the screen, so replace both
files of a pair together.
