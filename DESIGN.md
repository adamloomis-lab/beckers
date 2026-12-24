# Becker's Restaurant: design notes

## Brief
A family restaurant at 1601 West Prospect Road, Ashtabula, Ohio. People come to the site to check hours and the menu, get directions or call. The owners also want catering jobs, private room bookings and applications. Most visitors are local and on a phone.

## Three concepts
| Concept | Anchor | Original | Fit | Buildable | Portable (low is good) |
|---|---|---|---|---|---|
| **Ashtabula's home plate** | "Becker" is the owner's softball nickname, the logo has a jersey tail, and the food is homestyle plates | 5 | 5 | 5 | 1 |
| The bakery case | Hand-lettered flavor cards in the real glass case | 4 | 4 | 4 | 3 |
| Lake effect | Ashtabula weather decides what you order | 4 | 3 | 3 | 4 |

The first wins because nobody else can use it. The bakery case became the muffin box inside it.

## Concept card
- **Idea:** the restaurant is home plate, and every meal slides into a base.
- **Metaphor:** a ball diamond, dyed like the crew's purple tie-dye shirts.
- **Signature:** a home plate on slowly turning tie-dye. Pick a meal and the real dish slides in. A chalk line then draws itself from base to base, down to home at the bottom.
- **Emotion:** hungry, and among friends.
- **Motion verb:** slide in. Fast start, long skid, a puff of chalk.
- **Screenshot:** the pancakes on home plate over the purple swirl.

## System
- **Color:** dye `#45269c`, bright `#5a35bd`, deep `#2b1466`, night `#150733`, black `#0b0614`, chalk `#fdfcff`, lilac `#e9e1fb`, mid `#b9a0ec`. Purple, black and white only. Never red.
- **Type:** Chicle for headings, because its swelling strokes echo the logo. Atkinson Hyperlegible Next for everything you read.
- **Shape:** square corners, except the bases, which are rounded like the real ones. Buttons are home plates turned on their side.
- **Chalk line:** any section with `data-field` gets one. It joins every base and `data-way` marker in order. Home, catering and our story use it.
- **Page openings:** each one is different. Home has the plate picker, catering has one huge plate on its side, the private room has 40 seats to fill, careers has the shirt, and visit has the hours board. The seat count goes into the booking form.
- **Phones:** the chalk line only runs in the gaps between stops, so it never crosses words.
- **Cookie bar:** asks once per visit, steps aside while you scroll down, and never blocks anything.
- **Easing:** `cubic-bezier(0.06, 0.82, 0.14, 1)` everywhere.
- **Idle:** the dye keeps turning, only while it is on screen.
- **Reduced motion:** nothing moves, and every plate is already on its base.

## How it's built
Plain HTML files made at build time, one small script, no framework in the browser. `src/data` holds every fact, price and review. `scripts/test-site.mjs` clicks through the site with form posts intercepted. `scripts/vitals.mjs` measures speed on a slowed-down phone.

## Assumptions the owners need to confirm
- Prices come from the printed menu PDF. Is that menu still current?
- Weekly specials come from recent reviews and posts.
- "Since 1985" was removed. The press says Becky Rogers opened Becker's in 2019.
- The room seats 40 and the bar is called The Breakroom.
- Muffin boxes can be requested online. The form asks; it does not take an order.
- Catering for 12 to 200, by drop-off, buffet or full setup, comes from the old site.
- Holiday hours are unknown, so the site says to call first on holidays.

## Photos
All food and crew photos are the restaurant's own. No stock and no generated photos.

The home plate and the bases crop the photos. Straight edges trim the sides and bottom, and tall food can spill over the top. Only the strawberry pie and the chocolate cake stand alone, because only those were photographed whole. Some backgrounds were removed. Never invent a plate edge that isn't in the photo. The crop settings are `FIT` and `KEEP` in `src/components/ui.tsx`.

The muffins and the crew shirt are drawings made in code. A photo of the private room and a second crew photo are still missing.
