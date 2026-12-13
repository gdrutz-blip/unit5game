/*
 * Poster Zoom (Lesson 5: dilations, E1.4)
 * Key move: a dilation about the origin multiplies every coordinate by k: (x, y) → (kx, ky).
 * Lengths are multiplied by k and area by k². k > 1 enlarges; k between 0 and 1 reduces. Angles stay the same.
 * Traps: adding k instead of multiplying, multiplying the area by k instead of k².
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig, pt = U.pt, fmt = U.fmt;
  // Scale factors as the unit writes them (plain fractions).
  var KS = [{ v: 2, t: '2' }, { v: 3, t: '3' }, { v: 4, t: '4' }, { v: 0.5, t: '1/2' }];
  function kText(k) { return k.t; }

  function dilateQ(name) {
    var k = U.pick(KS), x, y;
    if (k.v === 0.5) { x = 2 * U.nonZero(-4, 4); y = 2 * U.nonZero(-4, 4); }
    else { x = U.nonZero(-3, 3); y = U.nonZero(-3, 3); }
    var q = { x: k.v * x, y: k.v * y };
    return new U.Q({
      prompt: name + ' zooms the poster about the origin by k = ' + kText(k) + '. Where does the corner P' + pt(x, y) + ' land?',
      fields: [{ label: 'P′', kind: 'point', answer: q,
        mistakes: [{ value: pt(x + k.v, y + k.v), msg: 'A dilation multiplies each coordinate by k. It doesn’t add k.' },
          { value: pt(k.v * x, y), msg: 'Multiply both coordinates by k, not just x.' }] }],
      success: '(' + kText(k) + ' × ' + U.br(x) + ', ' + kText(k) + ' × ' + U.br(y) + ') = ' + pt(q.x, q.y) + '.',
      hint: '<p>Use (x, y) → (kx, ky): multiply x by ' + kText(k) + ' and y by ' + kText(k) + '.</p>',
      solution: U.steps(['x: ' + kText(k) + ' × ' + U.br(x) + ' = ' + fmt(q.x), 'y: ' + kText(k) + ' × ' + U.br(y) + ' = ' + fmt(q.y),
        'P′ = <strong>' + pt(q.x, q.y) + '</strong>'])
    });
  }

  function findKQ(name) {
    var k = U.pick(KS), x, y;
    if (k.v === 0.5) { x = 2 * U.randInt(1, 5); y = 2 * U.randInt(1, 5); } else { x = U.randInt(1, 4); y = U.randInt(1, 4); }
    var q = [k.v * x, k.v * y];
    return new U.Q({
      prompt: 'On ' + name + '’s poster, the dilation about the origin sends A' + pt(x, y) + ' to A′' + pt(q[0], q[1]) + '. What is the scale factor k?',
      fields: [{ label: 'k', kind: 'num', answer: k.v,
        mistakes: [{ value: q[0] - x, msg: 'k is what you multiply by, not what you add. Divide: ' + fmt(q[0]) + ' ÷ ' + x + '.' },
          { value: 1 / k.v, msg: 'Divide the new coordinate by the old one (A′ ÷ A), not the other way.' }] }],
      success: fmt(q[0]) + ' ÷ ' + x + ' = ' + kText(k) + ', and ' + fmt(q[1]) + ' ÷ ' + y + ' = ' + kText(k) + ', so k = ' + kText(k) + '.',
      hint: '<p>Each coordinate was multiplied by k. Divide a new coordinate by the old one.</p>',
      solution: U.steps(['x: ' + fmt(q[0]) + ' ÷ ' + x + ' = ' + fmt(k.v), 'y: ' + fmt(q[1]) + ' ÷ ' + y + ' = ' + fmt(k.v), 'k = <strong>' + kText(k) + '</strong>' +
        (k.v < 1 ? ' (a reduction)' : ' (an enlargement)')])
    });
  }

  function lengthQ(name) {
    var k = U.pick(KS), side = k.v === 0.5 ? 2 * U.randInt(3, 12) : U.randInt(3, 12), ans = k.v * side;
    return new U.Q({
      prompt: name + ' dilates a sticker by k = ' + kText(k) + '. One side is ' + side + ' cm. How long is that side on the new sticker?',
      fields: [{ label: 'New side', kind: 'num', answer: ans, suffix: 'cm',
        mistakes: [{ value: side + k.v, msg: 'Multiply the length by k. Don’t add.' }, { value: side * k.v * k.v, msg: 'Lengths are multiplied by k. It’s area that gets k².' }] }],
      success: kText(k) + ' × ' + side + ' = ' + fmt(ans) + ' cm.',
      hint: '<p>Every length is multiplied by the scale factor.</p>',
      solution: U.steps([kText(k) + ' × ' + side + ' = <strong>' + fmt(ans) + ' cm</strong>'])
    });
  }

  function areaQ(name) {
    var k = U.pick(KS), area = k.v === 0.5 ? 4 * U.randInt(2, 9) : U.randInt(3, 12), ans = k.v * k.v * area;
    return new U.Q({
      prompt: name + '’s logo has an area of ' + area + ' cm². It is dilated by k = ' + kText(k) + '. What is the new area?',
      fields: [{ label: 'New area', kind: 'num', answer: ans, suffix: 'cm²',
        mistakes: [{ value: k.v * area, msg: 'Both the length and the width are multiplied by ' + kText(k) + ', so the area is multiplied by k² = ' + fmt(k.v * k.v) + '.' }] }],
      success: 'k² = ' + (k.v === 0.5 ? '1/4' : fmt(k.v * k.v)) + ', and ' + area + ' × ' + (k.v === 0.5 ? '1/4' : fmt(k.v * k.v)) + ' = ' + fmt(ans) + ' cm².',
      hint: '<p>Area grows (or shrinks) by k², because the length and the width both change by k.</p>',
      solution: U.steps(['k² = ' + kText(k) + ' × ' + kText(k) + ' = ' + (k.v === 0.5 ? '1/4' : fmt(k.v * k.v)),
        area + ' × ' + (k.v === 0.5 ? '1/4' : fmt(k.v * k.v)) + ' = <strong>' + fmt(ans) + ' cm²</strong>'])
    });
  }

  var KIND_OPTS = ['An enlargement', 'A reduction', 'Same size'];
  function kindQ(name) {
    var all = [{ v: 2, t: '2' }, { v: 3, t: '3' }, { v: 1.5, t: '1.5' }, { v: 0.5, t: '1/2' }, { v: 0.25, t: '1/4' }, { v: 1 / 3, t: '1/3' }, { v: 0.8, t: '0.8' }, { v: 1, t: '1' }];
    var k = U.pick(all), ans = k.v > 1 ? 0 : k.v < 1 ? 1 : 2;
    if (Math.random() < 0.5 && ans !== 2) {
      var angle = U.randInt(35, 140);
      return new U.Q({
        prompt: name + ' dilates a triangle by k = ' + k.t + '. One angle was ' + angle + '°. What is that angle on the new triangle?',
        fields: [{ label: 'New angle', kind: 'num', answer: angle, suffix: '°',
          mistakes: [{ value: k.v * angle, msg: 'A dilation changes lengths, not angles. The shape stays the same.' }] }],
        success: 'Angles don’t change in a dilation: still ' + angle + '°.',
        hint: '<p>A dilation makes a bigger or smaller copy of the same shape. Does the shape change?</p>',
        solution: '<p>Only lengths are multiplied by k. The angle stays <strong>' + angle + '°</strong>.</p>'
      });
    }
    return new U.Q({
      prompt: name + ' uses a scale factor of k = ' + k.t + '. What does it make?',
      fields: [{ label: 'k = ' + k.t + ' makes…', kind: 'choice', options: KIND_OPTS, answer: ans,
        mistakes: [{ test: function () { return true; }, msg: 'Compare k with 1: bigger than 1 enlarges, between 0 and 1 reduces.' }] }],
      success: 'k = ' + k.t + (ans === 0 ? ' is greater than 1, so it’s an enlargement.' : ans === 1 ? ' is between 0 and 1, so it’s a reduction.' : ' keeps every length the same.'),
      hint: '<p>Is k more than 1, less than 1, or exactly 1?</p>',
      solution: '<p><strong>' + KIND_OPTS[ans] + '</strong>: k = ' + k.t + (ans === 0 ? ' > 1.' : ans === 1 ? ' is between 0 and 1.' : '.') + '</p>'
    });
  }

  function rectQ(name) {
    var k = U.pick([2, 3]), w = U.randInt(2, 4), h = U.randInt(1, 3);
    var shape = [[0, 0], [w, 0], [w, h], [0, h]], img = shape.map(function (p) { return [k * p[0], k * p[1]]; });
    return new U.Q({
      prompt: name + ' enlarges the rectangle poster by k = ' + k + ' about the origin. Find the new width and the new area.',
      before: F.grid({ m: 8, shapes: [{ pts: shape, labels: ['O', 'A', 'B', 'C'] }] }),
      fields: [{ label: 'New width', kind: 'num', answer: k * w, suffix: 'units' },
        { label: 'New area', kind: 'num', answer: k * k * w * h, suffix: 'square units',
          mistakes: [{ value: k * w * h, msg: 'The area is multiplied by k² = ' + (k * k) + ', not by k.' }] }],
      success: 'Width ' + k + ' × ' + w + ' = ' + k * w + '; area ' + w * h + ' × ' + k * k + ' = ' + k * k * w * h + '.',
      hint: '<p>Read the width from the grid (A is at ' + pt(w, 0) + '). Lengths × ' + k + '; area × ' + k * k + '.</p>',
      solution: U.steps(['Old rectangle: ' + w + ' by ' + h + ', area ' + w * h, 'New: ' + k * w + ' by ' + k * h + ' (B′ is at ' + pt(img[2][0], img[2][1]) + ')',
        'New width <strong>' + k * w + '</strong>, new area ' + k * w + ' × ' + k * h + ' = <strong>' + k * k * w * h + '</strong> (' + w * h + ' × ' + k * k + ')'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [dilateQ, findKQ, lengthQ, areaQ, kindQ, rectQ][index](name);
  }
  U.BANK.l5 = make;
})();
