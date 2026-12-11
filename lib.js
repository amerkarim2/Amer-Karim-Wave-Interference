// Amer Karim Wave Interference - Young's double slit and the diffraction grating (no DOM)
(function (root) {
  'use strict';

  var NM = 1e-9;   // one nanometre in metres
  var MM = 1e-3;   // one millimetre in metres

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function whole(v, name) {
    var n = real(v, name);
    if (n !== Math.round(n) || n < 0) throw new Error(name + ' لازم يكون عدد صحيح من صفر وطالع');
    return n;
  }

  // Double slit: bright fringes at y_n = n L / d, so neighbours are L / d apart.
  // Wavelength in nm, screen distance in m, slit spacing in mm. The answer is in metres.
  function fringeSpacing(wavelengthNm, screenDistanceM, slitSpacingMm) {
    var l = positive(wavelengthNm, 'الطول الموجي') * NM;
    var L = positive(screenDistanceM, 'بعد الشاشة');
    var d = positive(slitSpacingMm, 'المسافة بين الشقين') * MM;
    return l * L / d;
  }

  // Where the nth bright fringe lands, counting the centre as n = 0. Metres.
  function fringePosition(order, wavelengthNm, screenDistanceM, slitSpacingMm) {
    return whole(order, 'الرتبة') * fringeSpacing(wavelengthNm, screenDistanceM, slitSpacingMm);
  }

  // The other way round: the wavelength from a measured fringe spacing. Nanometres.
  function wavelengthFromFringes(spacingM, screenDistanceM, slitSpacingMm) {
    var y = positive(spacingM, 'المسافة بين الهدب');
    var L = positive(screenDistanceM, 'بعد الشاشة');
    var d = positive(slitSpacingMm, 'المسافة بين الشقين') * MM;
    return y * d / L / NM;
  }

  // And the slit spacing from the same measurements. Millimetres.
  function slitSpacingFromFringes(spacingM, screenDistanceM, wavelengthNm) {
    var y = positive(spacingM, 'المسافة بين الهدب');
    var L = positive(screenDistanceM, 'بعد الشاشة');
    var l = positive(wavelengthNm, 'الطول الموجي') * NM;
    return l * L / y / MM;
  }

  // A grating given in lines per millimetre. The spacing between neighbouring lines, in millimetres.
  function gratingSpacingMm(linesPerMm) {
    return 1 / positive(linesPerMm, 'عدد الخطوط في المليمتر');
  }

  // d sin(theta) = n lambda. The angle of the nth maximum, in degrees.
  function gratingAngle(linesPerMm, order, wavelengthNm) {
    var d = gratingSpacingMm(linesPerMm) * MM;
    var l = positive(wavelengthNm, 'الطول الموجي') * NM;
    var n = whole(order, 'الرتبة');
    var s = n * l / d;
    if (s > 1) throw new Error('الرتبة ' + n + ' مش ظاهرة، لأن sinθ طلع ' + s.toFixed(4) + ' وأكبر من 1');
    return Math.asin(s) * 180 / Math.PI;
  }

  // The highest order the grating can show at all: the largest whole number under d / lambda.
  function maxOrder(linesPerMm, wavelengthNm) {
    var d = gratingSpacingMm(linesPerMm) * MM;
    var l = positive(wavelengthNm, 'الطول الموجي') * NM;
    return Math.floor(d / l);
  }

  // The wavelength from a measured grating angle. Nanometres.
  function wavelengthFromGrating(linesPerMm, order, angleDeg) {
    var d = gratingSpacingMm(linesPerMm) * MM;
    var n = whole(order, 'الرتبة');
    if (n === 0) throw new Error('الرتبة صفر هي المركز نفسه، فمش هتحدد طول موجي');
    var a = real(angleDeg, 'الزاوية');
    if (a <= 0 || a >= 90) throw new Error('الزاوية لازم تكون بين صفر و90 درجة');
    return d * Math.sin(a * Math.PI / 180) / n / NM;
  }

  // How many bright fringes sit inside a screen of this width, the centre one counted.
  // Width in mm, fringe spacing in metres.
  function fringesAcross(widthMm, spacingM) {
    var w = positive(widthMm, 'عرض الشاشة') * MM;
    var y = positive(spacingM, 'المسافة بين الهدب');
    return 2 * Math.floor(w / 2 / y + 1e-9) + 1;
  }

  // The bright fringe positions from the centre outwards, as a list, for drawing or checking.
  function fringeList(count, wavelengthNm, screenDistanceM, slitSpacingMm) {
    var y = fringeSpacing(wavelengthNm, screenDistanceM, slitSpacingMm);
    var out = [];
    for (var n = 0; n < whole(count, 'عدد الهدب'); n++) out.push(n * y);
    return out;
  }

  var api = {
    NM: NM,
    MM: MM,
    fringeSpacing: fringeSpacing,
    fringePosition: fringePosition,
    wavelengthFromFringes: wavelengthFromFringes,
    slitSpacingFromFringes: slitSpacingFromFringes,
    gratingSpacingMm: gratingSpacingMm,
    gratingAngle: gratingAngle,
    maxOrder: maxOrder,
    wavelengthFromGrating: wavelengthFromGrating,
    fringesAcross: fringesAcross,
    fringeList: fringeList
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.WaveInterference = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);