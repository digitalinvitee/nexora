# NEXORA image slots

This is a plain HTML site, so there is no `public/` folder: the page loads images from
this `images/` folder (the equivalent of `/images/...` at the site root).

Each slot is marked `IMAGE SLOT` in an HTML comment in `index.html`. If a file is missing, the slot falls
back to a designed CSS placeholder, so the page never shows an empty box or a broken-image
icon.

| Slot | File | Where it appears |
| --- | --- | --- |
| Hero | `nexora-hero.webp` | First screen. The venue terrace at dusk. Navy gradients from the lower left keep the headline readable, and the lit canopy stays visible top-right. |
| Event venue | `nexora-event-venue.webp` | Full-width image above "When & Where": the summit hall with the stage, the NEXORA screen and the seating. |
| Background | `nexora-background.webp` | Behind the navy half of the RSVP section: abstract navy with warm orange curves, under a navy veil. |
| Countdown background | `nexora-countdown-background.webp` | Behind the countdown: the twilight cityscape. The building sits left; the numbers sit in the open sky. |

## Using PNG versions instead

If you export `nexora-hero.png` and the others, put them in this folder and change the
`src` of the matching `<img>` in `index.html` (search for the file name). Also update the
`<link rel="preload">` for the hero in `<head>`. WebP is recommended: the same images are
3–5× smaller.

## Crop points

Each `<img>` sets its crop inline:

```html
<img class="media__img" src="images/nexora-hero.webp" style="--focus: 62% 40%; --focus-m: 58% 50%" …>
```

- `--focus` is the `object-position` on tablet and desktop.
- `--focus-m` is used on phones (≤ 640 px).
- The countdown photo also has a tablet crop (88% 40%) in `css/styles.css`, which keeps
  the numbers over open sky rather than the lit building.

Images are never stretched: every slot uses `object-fit: cover`.

## Tips

- Keep each file under ~500 KB. The current files are 1672 × 941. For large or
  high-DPI screens, export the hero at 2560 px wide.
- Text readability comes from the veils (`.hero__veil`, `.venue__shade`,
  `.rsvp__bg::after`, `.countdown__veil`). If you swap in a brighter photo, darken the
  matching veil.
