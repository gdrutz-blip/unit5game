/*
 * Deck Builder (Lesson 2: angles in polygons, E2.2)
 * Key move: split the polygon into triangles from one corner: (n − 2) triangles, so the inside
 * angles add to (n − 2) × 180°. A regular polygon shares that sum equally. Exterior angles add to 360°.
 * Traps: n × 180, (n − 1) × 180, using 360 as the sum for every polygon.
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig;
  var NAMES = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
  function sum(n) { return (n - 2) * 180; }

  function sumQ(name) {
    var n = U.pick([5, 6, 7, 8, 9, 10, 12]), s = sum(n);
    return new U.Q({
      prompt: name + ' is building a deck shaped like a ' + NAMES[n] + ' (' + n + ' sides). What do its inside angles add to?',
      before: F.polygon(n, [], { regular: false, caption: 'Any ' + NAMES[n] + ': it doesn’t have to be regular.' }),
      fields: [{ label: 'Sum of the angles', kind: 'num', answer: s, suffix: '°',
        mistakes: [{ value: n * 180, msg: 'A ' + NAMES[n] + ' splits into ' + (n - 2) + ' triangles from one corner, not ' + n + '. Use (n − 2) × 180.' },
          { value: (n - 1) * 180, msg: 'Count the triangles again: from one corner there are ' + (n - 2) + ' triangles. Use (n − 2) × 180.' },
          { value: 360, msg: '360° is the sum for a quadrilateral (and for the exterior angles). Use (n − 2) × 180.' }] }],
      success: '(' + n + ' − 2) × 180 = ' + (n - 2) + ' × 180 = ' + s + '°.',
      hint: '<p>Draw lines from one corner. How many triangles do you get? Each triangle adds 180°.</p>',
      solution: U.steps(['From one corner, a ' + NAMES[n] + ' splits into ' + n + ' − 2 = ' + (n - 2) + ' triangles.',
        (n - 2) + ' × 180 = <strong>' + s + '°</strong>'])
    });
  }

  function eachQ(name) {
    var n = U.pick([5, 6, 8, 9, 10, 12]), s = sum(n), e = s / n;
    return new U.Q({
      prompt: name + ' cuts a regular ' + NAMES[n] + ' for a bench top. How big is each inside angle?',
      before: F.polygon(n, [], { regular: true, caption: 'Regular: all sides and all angles are equal.' }),
      fields: [{ label: 'Each angle', kind: 'num', answer: e, suffix: '°',
        mistakes: [{ value: s, msg: 'That’s the sum of all ' + n + ' angles. A regular polygon shares it equally: divide by ' + n + '.' },
          { value: 360 / n, msg: 'That’s the exterior angle (360 ÷ ' + n + '). The inside angle is 180 minus that.' },
          { value: 180, msg: 'Each inside angle of a polygon is less than 180°. Find the sum with (n − 2) × 180, then divide by ' + n + '.' }] }],
      success: 'Sum (' + n + ' − 2) × 180 = ' + s + '°, then ' + s + ' ÷ ' + n + ' = ' + e + '°.',
      hint: '<p>Find the sum first with (n − 2) × 180. All ' + n + ' angles are equal, so divide the sum by ' + n + '.</p>',
      solution: U.steps(['Sum: (' + n + ' − 2) × 180 = ' + s + '°', 'Share it equally: ' + s + ' ÷ ' + n + ' = <strong>' + e + '°</strong>'])
    });
  }

  function missingQ(name) {
    var n = U.pick([4, 5, 5, 6]), s = sum(n), angles = [], left = s, i;
    for (i = 0; i < n - 1; i++) {
      var a = 5 * U.randInt(n === 4 ? 13 : 19, n === 4 ? 24 : 28);
      angles.push(a); left -= a;
    }
    if (left < 40 || left > 175) return missingQ(name);
    var known = angles.reduce(function (p, c) { return p + c; }, 0);
    var labels = angles.map(function (a) { return a + '°'; }).concat(['x']);
    return new U.Q({
      prompt: name + '’s deck is a ' + NAMES[n] + '. Find the missing angle x.',
      before: F.polygon(n, labels, { regular: false }),
      fields: [{ label: 'x', kind: 'num', answer: left, suffix: '°',
        mistakes: [{ value: 360 - known, msg: 'Only a quadrilateral adds to 360°. A ' + NAMES[n] + ' adds to (' + n + ' − 2) × 180 = ' + s + '°.' },
          { value: n * 180 - known, msg: 'Use (n − 2) × 180 for the sum, not n × 180.' }] }],
      success: 'Sum ' + s + '°, known angles ' + angles.join(' + ') + ' = ' + known + '°, so x = ' + s + ' − ' + known + ' = ' + left + '°.',
      hint: '<p>Find the sum for a ' + NAMES[n] + ', add the angles you know, then subtract.</p>',
      solution: U.steps(['Sum: (' + n + ' − 2) × 180 = ' + s + '°', 'Known: ' + angles.join(' + ') + ' = ' + known + '°',
        'x = ' + s + ' − ' + known + ' = <strong>' + left + '°</strong>'])
    });
  }

  function exteriorQ(name) {
    var n = U.pick([5, 6, 8, 9, 10, 12]), ext = 360 / n;
    if (Math.random() < 0.5) {
      return new U.Q({
        prompt: name + ' walks around a regular ' + NAMES[n] + ' path, turning the same amount at each corner. How big is each exterior angle (each turn)?',
        before: F.polygon(n, [], { regular: true, caption: 'Walking all the way around is one full turn: 360°.' }),
        fields: [{ label: 'Each turn', kind: 'num', answer: ext, suffix: '°',
          mistakes: [{ value: sum(n) / n, msg: 'That’s the inside angle. The turn at each corner is the exterior angle: 360 ÷ ' + n + '.' }] }],
        success: 'All the turns make one full turn: 360 ÷ ' + n + ' = ' + ext + '°.',
        hint: '<p>All the exterior angles of any polygon add to 360°. There are ' + n + ' equal turns.</p>',
        solution: U.steps(['Exterior angles add to 360°.', '360 ÷ ' + n + ' = <strong>' + ext + '°</strong>'])
      });
    }
    return new U.Q({
      prompt: 'Each exterior angle of a regular polygon in ' + name + '’s design is ' + ext + '°. How many sides does it have?',
      fields: [{ label: 'Number of sides', kind: 'num', answer: n,
        mistakes: [{ value: 180 - ext, msg: 'That’s the inside angle. Exterior angles add to 360°, so divide 360 by ' + ext + '.' }] }],
      success: '360 ÷ ' + ext + ' = ' + n + ' sides: a ' + NAMES[n] + '.',
      hint: '<p>The exterior angles add to 360°, and each one is ' + ext + '°. How many fit into 360?</p>',
      solution: U.steps(['Exterior angles add to 360°.', '360 ÷ ' + ext + ' = <strong>' + n + '</strong> sides (a ' + NAMES[n] + ')'])
    });
  }

  function sidesFromSumQ(name) {
    var n = U.pick([5, 6, 7, 8, 9, 10, 12]), s = sum(n);
    return new U.Q({
      prompt: 'The inside angles of ' + name + '’s deck add to ' + s + '°. How many sides does the deck have?',
      fields: [{ label: 'Number of sides', kind: 'num', answer: n,
        mistakes: [{ value: s / 180, msg: s + ' ÷ 180 = ' + (n - 2) + ' is the number of triangles. A polygon has 2 more sides than triangles.' }] }],
      success: s + ' ÷ 180 = ' + (n - 2) + ' triangles, and ' + (n - 2) + ' + 2 = ' + n + ' sides.',
      hint: '<p>Work backwards: how many triangles of 180° make ' + s + '°? Then add 2.</p>',
      solution: U.steps([s + ' ÷ 180 = ' + (n - 2) + ' triangles', 'n − 2 = ' + (n - 2) + ', so n = <strong>' + n + '</strong> (a ' + NAMES[n] + ')'])
    });
  }

  function sidesFromEachQ(name) {
    var n = U.pick([5, 6, 8, 9, 10, 12]), e = sum(n) / n, ext = 180 - e;
    return new U.Q({
      prompt: 'Each inside angle of a regular polygon on ' + name + '’s ramp is ' + e + '°. How many sides does it have?',
      fields: [{ label: 'Number of sides', kind: 'num', answer: n,
        mistakes: [{ value: 360 / e, msg: 'Divide 360 by the exterior angle, not the inside angle. Exterior = 180 − ' + e + ' = ' + ext + '°.' }] }],
      success: 'Exterior angle 180 − ' + e + ' = ' + ext + '°, and 360 ÷ ' + ext + ' = ' + n + ' sides.',
      hint: '<p>Find the exterior angle first (inside + exterior = 180°). Exterior angles add to 360°.</p>',
      solution: U.steps(['Exterior: 180 − ' + e + ' = ' + ext + '°', '360 ÷ ' + ext + ' = <strong>' + n + '</strong> sides',
        'Check: (' + n + ' − 2) × 180 ÷ ' + n + ' = ' + e + '° ✓'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [sumQ, eachQ, missingQ, exteriorQ, sidesFromSumQ, sidesFromEachQ][index](name);
  }
  U.BANK.l2 = make;
})();
