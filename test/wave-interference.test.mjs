import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const W = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the spacing between neighbouring fringes", () => {
  close(W.fringeSpacing(600, 2, 0.5) * 1000, 2.4, 1e-12, "600 nm, 2 m screen, slits 0.5 mm apart");
  close(W.fringeSpacing(500, 1, 0.2) * 1000, 2.5, 1e-12, "500 nm, 1 m, 0.2 mm");
  close(W.fringeSpacing(600, 2, 0.25) * 1000, 4.8, 1e-12, "halving the slit spacing doubles the spacing");
  assert.throws(() => W.fringeSpacing(0, 2, 0.5), /أكبر من صفر/);
  assert.throws(() => W.fringeSpacing(600, -2, 0.5), /أكبر من صفر/);
  assert.throws(() => W.fringeSpacing("blue", 2, 0.5), /مش رقم/);
});

test("where the nth bright fringe lands", () => {
  close(W.fringePosition(0, 600, 2, 0.5), 0, 1e-15, "the centre is zero");
  close(W.fringePosition(1, 600, 2, 0.5) * 1000, 2.4, 1e-12, "the first");
  close(W.fringePosition(3, 600, 2, 0.5) * 1000, 7.2, 1e-12, "the third");
  assert.throws(() => W.fringePosition(1.5, 600, 2, 0.5), /عدد صحيح/);
  assert.throws(() => W.fringePosition(-1, 600, 2, 0.5), /عدد صحيح/);
});

test("the wavelength worked back out of a measured spacing", () => {
  close(W.wavelengthFromFringes(2.4e-3, 2, 0.5), 600, 1e-9, "2.4 mm on a 2 m screen from 0.5 mm slits");
  close(W.wavelengthFromFringes(1.5e-3, 1.5, 0.3), 300, 1e-9, "1.5 mm, 1.5 m, 0.3 mm gives ultraviolet");
  assert.throws(() => W.wavelengthFromFringes(0, 2, 0.5), /أكبر من صفر/);
});

test("the slit spacing worked back out, and it feeds the spacing again", () => {
  close(W.slitSpacingFromFringes(2.4e-3, 2, 600), 0.5, 1e-12, "2.4 mm with 600 nm over 2 m");
  const d = W.slitSpacingFromFringes(3e-3, 2.5, 550);
  close(W.fringeSpacing(550, 2.5, d) * 1000, 3, 1e-9, "the answer fed back gives the measurement");
});

test("the grating spacing and the angles of the maxima", () => {
  close(W.gratingSpacingMm(500), 0.002, 1e-15, "500 lines per millimetre is 0.002 mm apart");
  close(W.gratingAngle(500, 0, 600), 0, 1e-12, "the centre");
  close(W.gratingAngle(500, 1, 600), 17.4576, 1e-4, "the first maximum");
  close(W.gratingAngle(500, 2, 600), 36.8699, 1e-4, "the second");
  assert.throws(() => W.gratingAngle(500, 4, 600), /أكبر من 1/);
  assert.throws(() => W.gratingAngle(0, 1, 600), /أكبر من صفر/);
});

test("the highest order the grating shows, and the wavelength from an angle", () => {
  assert.equal(W.maxOrder(500, 600), 3, "d = 2000 nm against 600 nm gives three");
  assert.equal(W.maxOrder(300, 500), 6, "d = 3333 nm against 500 nm gives six");
  close(W.wavelengthFromGrating(500, 2, 36.8699), 600, 0.01, "two orders out at 36.87 degrees");
  assert.throws(() => W.wavelengthFromGrating(500, 0, 30), /الرتبة صفر/);
  assert.throws(() => W.wavelengthFromGrating(500, 1, 90), /بين صفر و90/);
});

test("counting the fringes a screen catches, and the list from the centre out", () => {
  assert.equal(W.fringesAcross(10, 2.4e-3), 5, "10 mm of screen at 2.4 mm a fringe holds five");
  assert.equal(W.fringesAcross(1, 2.4e-3), 1, "a screen narrower than one spacing holds the centre alone");
  assert.equal(W.fringesAcross(12, 2.4e-3), 5, "12 mm still holds five, the next pair falls outside");
  const list = W.fringeList(4, 600, 2, 0.5);
  assert.equal(list.length, 4);
  close(list[3] * 1000, 7.2, 1e-12, "the list ends at the third fringe");
  assert.throws(() => W.fringesAcross(10, 0), /أكبر من صفر/);
});