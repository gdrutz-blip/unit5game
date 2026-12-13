/*
 * Shortcut Run (Lesson 9: using the Pythagorean theorem, E2.4)
 * Key move: sketch the right triangle and find which side is missing.
 * Missing hypotenuse: c² = a² + b². Missing leg: b² = c² − a². Then take the square root.
 * Traps: adding when a leg is missing (the answer comes out longer than the hypotenuse), forgetting the square root.
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig;
  var TRIPLES = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
  function tri() { var t = U.pick(TRIPLES); return Math.random() < 0.5 ? t : [t[1], t[0], t[2]]; }

  function hypQ(name) {
    var t = tri(), a = t[0], b = t[1], c = t[2];
    return new U.Q({
      prompt: name + ' skates ' + a + ' m east, then ' + b + ' m north. How far is that from the start in a straight line?',
      before: F.rightTri({ a: b + ' m', b: a + ' m', c: '?' }, b, a),
      fields: [{ label: 'Distance', kind: 'num', answer: c, suffix: 'm',
        mistakes: [{ value: a + b, msg: 'That’s the distance skated. The straight line is the hypotenuse: use a² + b² = c².' }, { value: a * a + b * b, msg: 'That’s c². Find the square root.' }] }],
      success: a + '² + ' + b + '² = ' + (a * a + b * b) + ', and √' + (a * a + b * b) + ' = ' + c + ' m.',
      hint: '<p>East and north make a right angle. The straight line back is the hypotenuse.</p>',
      solution: U.steps(['c² = ' + a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + c * c, 'c = √' + c * c + ' = <strong>' + c + ' m</strong>'])
    });
  }

  function legQ(name) {
    var t = tri(), a = t[0], b = t[1], c = t[2];
    return new U.Q({
      prompt: 'A rail is ' + c + ' m long. ' + name + ' measures that its ends are ' + a + ' m apart, measured level. How high does the rail rise?',
      before: F.rightTri({ a: '?', b: a + ' m', c: c + ' m' }, b, a),
      fields: [{ label: 'Rise', kind: 'num', answer: b, suffix: 'm',
        mistakes: [{ test: function (v) { return v > c; }, msg: 'A leg can’t be longer than the hypotenuse (' + c + ' m). When a leg is missing, subtract: c² − a².' },
          { value: c * c - a * a, msg: 'That’s b². Find the square root.' }] }],
      success: c + '² − ' + a + '² = ' + (c * c) + ' − ' + (a * a) + ' = ' + b * b + ', and √' + b * b + ' = ' + b + ' m.',
      hint: '<p>The rail is the hypotenuse. A leg is missing, so subtract: b² = c² − a².</p>',
      solution: U.steps(['b² = ' + c + '² − ' + a + '² = ' + (c * c) + ' − ' + (a * a) + ' = ' + b * b, 'b = √' + b * b + ' = <strong>' + b + ' m</strong>',
        'Check: ' + b + ' is shorter than ' + c + ' ✓'])
    });
  }

  function diagQ(name) {
    var t = tri(), w = t[0], h = t[1], c = t[2];
    return new U.Q({
      prompt: 'The skate park lot is a rectangle ' + w + ' m by ' + h + ' m. ' + name + ' runs a path from corner to corner. How long is the path?',
      before: F.rectDiag(w + ' m', h + ' m', '?', w, h),
      fields: [{ label: 'Path', kind: 'num', answer: c, suffix: 'm',
        mistakes: [{ value: w + h, msg: 'That’s going along two sides. The diagonal is the hypotenuse of a right triangle.' }] }],
      success: w + '² + ' + h + '² = ' + c * c + ', so the path is √' + c * c + ' = ' + c + ' m.',
      hint: '<p>The diagonal cuts the rectangle into two right triangles. The sides are the legs.</p>',
      solution: U.steps([w + '² + ' + h + '² = ' + (w * w) + ' + ' + (h * h) + ' = ' + c * c, '√' + c * c + ' = <strong>' + c + ' m</strong>'])
    });
  }

  function ladderQ(name) {
    var t = U.pick(TRIPLES.filter(function (x) { return x[0] < x[1]; })), foot = t[0], up = t[1], L = t[2];
    return new U.Q({
      prompt: name + ' leans a ' + L + ' m ladder against the scoreboard. The foot of the ladder is ' + foot + ' m from the wall. How high up the wall does it reach?',
      before: F.rightTri({ a: '?', b: foot + ' m', c: L + ' m (ladder)' }, up, foot),
      fields: [{ label: 'Height', kind: 'num', answer: up, suffix: 'm',
        mistakes: [{ test: function (v) { return v > L; }, msg: 'The ladder is the hypotenuse, so the height must be less than ' + L + ' m. Subtract the squares.' }] }],
      success: L + '² − ' + foot + '² = ' + (L * L - foot * foot) + ', and √' + (L * L - foot * foot) + ' = ' + up + ' m.',
      hint: '<p>The ladder is the hypotenuse. The wall height is a leg: subtract.</p>',
      solution: U.steps([L + '² − ' + foot + '² = ' + (L * L) + ' − ' + (foot * foot) + ' = ' + up * up, '√' + up * up + ' = <strong>' + up + ' m</strong>'])
    });
  }

  function shortcutQ(name) {
    var t = tri(), a = t[0], b = t[1], c = t[2], save = a + b - c;
    return new U.Q({
      prompt: 'To cross the lot, ' + name + ' can walk ' + a + ' m along one side and ' + b + ' m along the next, or cut straight across the corner. How many metres does the shortcut save?',
      before: F.rectDiag(a + ' m', b + ' m', 'shortcut', a, b),
      fields: [{ label: 'Saved', kind: 'num', answer: save, suffix: 'm',
        mistakes: [{ value: c, msg: 'That’s the length of the shortcut. Now find how much shorter it is: (' + a + ' + ' + b + ') − ' + c + '.' }] }],
      success: 'Shortcut √(' + a * a + ' + ' + b * b + ') = ' + c + ' m; around the sides ' + (a + b) + ' m; saved ' + (a + b) + ' − ' + c + ' = ' + save + ' m.',
      hint: '<p>Find the shortcut with a² + b² = c². Then compare it with walking both sides.</p>',
      solution: U.steps(['Shortcut: ' + a * a + ' + ' + b * b + ' = ' + c * c + ', √' + c * c + ' = ' + c + ' m', 'Around: ' + a + ' + ' + b + ' = ' + (a + b) + ' m',
        'Saved: ' + (a + b) + ' − ' + c + ' = <strong>' + save + ' m</strong>'])
    });
  }

  function gridQ(name) {
    for (;;) {
      var t = U.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]].filter(function (x) { return x[1] <= 8; })), s = Math.random() < 0.5;
      var dx = (s ? t[0] : t[1]) * U.pick([1, -1]), dy = (s ? t[1] : t[0]) * U.pick([1, -1]);
      var A = [U.randInt(-7, 7), U.randInt(-7, 7)], B = [A[0] + dx, A[1] + dy];
      if (Math.abs(B[0]) > 7 || Math.abs(B[1]) > 7) continue;
      var ax = Math.abs(dx), ay = Math.abs(dy);
      return new U.Q({
        prompt: name + ' plots two jumps on the park map: A' + U.pt(A[0], A[1]) + ' and B' + U.pt(B[0], B[1]) + '. How far apart are they, in grid units?',
        before: F.grid({ points: [{ x: A[0], y: A[1], label: 'A' }, { x: B[0], y: B[1], label: 'B' }] }),
        fields: [{ label: 'Distance AB', kind: 'num', answer: t[2], suffix: 'units',
          mistakes: [{ value: ax + ay, msg: 'That’s across plus up. The straight distance is the hypotenuse of a right triangle with legs ' + ax + ' and ' + ay + '.' }] }],
        success: 'Legs ' + ax + ' and ' + ay + ': ' + ax * ax + ' + ' + ay * ay + ' = ' + t[2] * t[2] + ', and √' + t[2] * t[2] + ' = ' + t[2] + '.',
        hint: '<p>Draw a right triangle from A to B: count across (x) and up or down (y). Those are the legs.</p>',
        solution: U.steps(['Across: ' + ax + ', up or down: ' + ay, ax + '² + ' + ay + '² = ' + ax * ax + ' + ' + ay * ay + ' = ' + t[2] * t[2],
          '√' + t[2] * t[2] + ' = <strong>' + t[2] + '</strong> units'])
      });
    }
  }

  function make(index, nextName) {
    var name = nextName();
    return [hypQ, legQ, diagQ, ladderQ, shortcutQ, gridQ][index](name);
  }
  U.BANK.l9 = make;
})();
