# Amer Karim - Wave Interference

The interference chapter of the Thanawiya physics course as a working page: the spacing between the
bright fringes of Young's double slit, where each fringe lands, the wavelength worked back out of a
measured pattern, and the diffraction grating with its orders and angles.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Double slit**: `dy = lambda L / d` from the wavelength in nanometres, the screen distance in metres
  and the slit spacing in millimetres, together with the position of any order (`y = n dy`), the list of
  the first fringes, and how many bright fringes a screen of a given width catches, the centre one
  counted.
- **The wavelength back**: `lambda = y d / L` from a measured fringe spacing, printed in nanometres with
  the colour of light it falls in, including the two cases that fall outside the visible range.
- **The grating**: the line spacing from lines per millimetre, the angle of any order from
  `d sin(theta) = n lambda`, and the highest order the grating can show at all, `floor(d / lambda)`.
- **The wavelength from an angle**: `lambda = d sin(theta) / n`, refusing the centre order, which
  determines nothing, and angles outside 0 to 90 degrees.
- Refusals: a wavelength, distance or spacing of zero or less, an order that is not a whole number, an
  order whose sine comes out above 1 (that order simply is not there), and text that is not a number.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/wave-interference.test.mjs` - the suite.

## License

MIT, Amer Karim.