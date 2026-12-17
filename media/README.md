# Media

Everything that is not code: photographs, films, menus, the logo and the files that
go back and forth with the client. Both versions of the site use this one folder.

| Folder | What | In git |
|---|---|---|
| `client/` | The Excel workbook with all texts and prices, and the list of pictures we still need | The list, not the workbook |
| `originals/` | What the client sent, exactly as it came. **Never edit a file here** | No |
| `masters/` | Pictures cut, cleaned and prepared from the originals. `npm run images` makes the pictures of the site from these | No |

`originals/` and `masters/` are about 1.1 GB and exist only where somebody copied
them. They need a backup of their own.

## originals/

| Folder | What |
|---|---|
| `photos/interior` · `lounge` · `entrance` | The dining room, the corner with the fire, the hall |
| `photos/details` | Wallpaper, cuckoo clock, lamps, plants, chandelier |
| `photos/exterior` · `terrace` | The painted front door, the street sign, the terrace beside the cathedral |
| `photos/food` | Burgers, stew, ribs, fries, buns, salad, ice cream |
| `photos/people` | Staff and guests one can recognise. **Not for the site until they agree** |
| `videos` | Five finished films, by date. People are recognisable in them too |
| `menus` | The food menu and the bar card, as the printer got them |
| `logo` | Three versions of the logo, as JPG on white |

A few rooms and terrace pictures also show faces. Their names say so: `-with-waiter`,
`-with-guests`, `-with-passer-by`.

`index.csv` lists every file with its first name, date, camera, size and whether
people are in it. It opens in Excel.

## masters/

| Folder | What |
|---|---|
| `photos` | Photographs, turned upright and resized. `flower-wall` is the dining room with the flowered wallpaper |
| `cutouts` · `burgers` · `sauces` | Objects without a background |
| `mussels` | The client's photographs of 17 December 2026, as they came. Cheese and tomato are not on the menu |
| `textures` | The roses and the boards of the front door, and the wallpaper as a tile |
| `doors` | The 3D doors of the first and the last screen |
| `film-frames` | The last frame of the beer and stew films |
| `workings` | Steps in between, and the tools that photographed the site for review |

## Names

Small letters, hyphens, no spaces: `subject-number.ext`. The number is the one the
camera gave, so `front-door-8235.heic` was `IMG_8235.HEIC`. `-edited` is the client's
own retouched copy, and an `.acr` file beside it holds the settings of that edit.

A new photograph goes into the folder of its subject with a name like its
neighbours. To use it on the site, put a master in `masters/photos`, add a line to
`scripts/images.config.mjs`, and run `npm run images`.
