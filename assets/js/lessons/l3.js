/*
 * Plaza Tiles (Lesson 3: tessellations, E1.1 / E2.2)
 * Key move: tiles fit around a point with no gaps or overlaps only when the angles there add to exactly 360°.
 * Regular triangles (60°), squares (90°) and hexagons (120°) tessellate on their own.
 * Any triangle or quadrilateral tessellates, because its angles add to 180° or 360°.
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig;
  var NAMES = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
  function each(n) { return (n - 2) * 180 / n; }

  function tessQ(name) {
    var n = U.pick([3, 4, 5, 6, 8, 10, 12]), e = each(n), yes = 360 % e === 0;
    var opts = ['Yes, it tessellates', 'No, it leaves gaps or overlaps'];
    var why = yes ? e + '° × ' + (360 / e) + ' = 360°, so ' + (360 / e) + ' tiles meet at each point with no gaps.'
      : '360 ÷ ' + e + ' = ' + U.fmt(U.clean(360 / e)) + ', not a whole number, so the tiles leave a gap or overlap.';
    return new U.Q({
      prompt: name + ' wants to tile the plaza with regular ' + NAMES[n] + 's only. Will they tessellate?',
      before: F.polygon(n, [], { regular: true, caption: 'Each angle of a regular ' + NAMES[n] + ' is ' + e + '°.' }),
      fields: [{ label: 'Regular ' + NAMES[n] + 's…', kind: 'choice', options: opts, answer: yes ? 0 : 1,
        mistakes: [{ test: function () { return true; }, msg: 'Check whether copies of ' + e + '° can make exactly 360°.' }] }],
      success: why,
      hint: '<p>Each angle is ' + e + '°. Does ' + e + '° go into 360° a whole number of times?</p>',
      solution: '<p>' + why + '</p>'
    });
  }

  function countQ(name) {
    var n = U.pick([3, 4, 6]), e = each(n), k = 360 / e;
    return new U.Q({
      prompt: name + ' tiles the plaza with regular ' + NAMES[n] + 's. How many tiles meet at each corner point?',
      fields: [{ label: 'Tiles at a point', kind: 'num', answer: k,
        mistakes: [{ value: n, msg: 'That’s the number of sides. Use the angle: each corner is ' + e + '°, and a point is 360°.' }] }],
      success: 'Each angle is ' + e + '°, and 360 ÷ ' + e + ' = ' + k + ' tiles.',
      hint: '<p>A full turn around the point is 360°. Each tile brings one ' + e + '° corner.</p>',
      solution: U.steps(['Each angle of a regular ' + NAMES[n] + ': ' + e + '°', '360 ÷ ' + e + ' = <strong>' + k + '</strong> tiles'])
    });
  }

  var GOOD = [[8, 8, 4], [3, 3, 3, 4, 4], [12, 12, 3], [4, 6, 12], [3, 6, 3, 6], [3, 3, 3, 3, 6], [3, 12, 12]];
  var BAD = [[5, 5, 4], [8, 8, 3], [6, 6, 4], [5, 5, 6], [10, 10, 3], [4, 4, 4, 3], [8, 8, 8], [12, 12, 4], [6, 6, 5], [10, 10, 4]];
  function mixQ(name) {
    var good = Math.random() < 0.5, set = U.pick(good ? GOOD : BAD);
    var angles = set.map(each), total = angles.reduce(function (a, b) { return a + b; }, 0);
    var words = set.map(function (n) { return 'a ' + NAMES[n]; });
    var opts = ['They fit exactly (360°)', 'They leave a gap (less than 360°)', 'They overlap (more than 360°)'];
    var ans = total === 360 ? 0 : total < 360 ? 1 : 2;
    var sumText = angles.map(function (a) { return U.fmt(a); }).join(' + ') + ' = ' + U.fmt(total) + '°';
    return new U.Q({
      prompt: name + ' tries a pattern of regular tiles. At one point they put ' + words.slice(0, -1).join(', ') + ' and ' + words[words.length - 1] + '. What happens?',
      before: U.table(['Tile', 'Angle'], set.map(function (n) { return ['Regular ' + NAMES[n], U.fmt(each(n)) + '°']; })),
      fields: [{ label: 'At the point, the tiles…', kind: 'choice', options: opts, answer: ans,
        mistakes: [{ test: function () { return true; }, msg: 'Add the angles at the point: ' + sumText + '. Compare with 360°.' }] }],
      success: sumText + (ans === 0 ? ': exactly 360°, so they fit.' : ans === 1 ? ': less than 360°, so there’s a gap.' : ': more than 360°, so they overlap.'),
      hint: '<p>Add up one corner from each tile. A point needs exactly 360°.</p>',
      solution: '<p>' + sumText + '. ' + opts[ans] + '.</p>'
    });
  }

  function gapQ(name) {
    var n = U.pick([5, 5, 8, 10]), k = Math.floor(360 / each(n)), used = k * each(n), gap = 360 - used;
    return new U.Q({
      prompt: name + ' puts regular ' + NAMES[n] + 's around a point. ' + k + ' fit without overlapping. How big is the gap left over?',
      before: F.polygon(n, [], { regular: true, caption: 'Each angle of a regular ' + NAMES[n] + ': ' + each(n) + '°.' }),
      fields: [{ label: 'Gap', kind: 'num', answer: gap, suffix: '°',
        mistakes: [{ value: used, msg: 'That’s the angle the tiles fill. The gap is what’s left of 360°.' }] }],
      success: k + ' × ' + each(n) + ' = ' + used + '°, and 360 − ' + used + ' = ' + gap + '° left as a gap.',
      hint: '<p>Find what ' + k + ' tiles fill (' + k + ' × ' + each(n) + '°), then subtract from 360°.</p>',
      solution: U.steps([k + ' × ' + each(n) + ' = ' + used + '°', '360 − ' + used + ' = <strong>' + gap + '°</strong>',
        'That’s why regular ' + NAMES[n] + 's can’t tessellate on their own.'])
    });
  }

  function quadQ(name) {
    var a = 5 * U.randInt(14, 24), b = 5 * U.randInt(14, 24), c = 5 * U.randInt(12, 22), d = 360 - a - b - c;
    if (d < 45 || d > 170) return quadQ(name);
    return new U.Q({
      prompt: name + ' cuts paving stones shaped like this quadrilateral. Find x. Then the four corners can meet at one point.',
      before: F.polygon(4, [a + '°', b + '°', c + '°', 'x'], { regular: false }),
      fields: [{ label: 'x', kind: 'num', answer: d, suffix: '°',
        mistakes: [{ value: 180 - a - b - c, msg: 'A quadrilateral’s angles add to 360°, not 180°.' }, { value: 540 - a - b - c, msg: 'A quadrilateral has 4 sides: (4 − 2) × 180 = 360°.' }] }],
      success: '360 − (' + a + ' + ' + b + ' + ' + c + ') = ' + d + '°. One of each corner around a point makes 360°, so any quadrilateral tessellates.',
      hint: '<p>A quadrilateral’s angles add to 360°.</p>',
      solution: U.steps([a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + '°', 'x = 360 − ' + (a + b + c) + ' = <strong>' + d + '°</strong>',
        'Put one of each corner at a point: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = 360°, so the stones tessellate.'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [tessQ, countQ, mixQ, gapQ, quadQ, Math.random() < 0.5 ? mixQ : tessQ][index](name);
  }
  U.BANK.l3 = make;
})();
