/*
 * Rail Rider (Lesson 1: angles on intersecting and parallel lines, E2.2)
 * Key move: a straight line is 180°, across an X the angles are equal, and on parallel rails
 * F (corresponding) and Z (alternate) angles are equal while C (co-interior) angles add to 180°.
 * Traps from the handout: calling every pair "equal", using F/Z/C when the lines are not parallel.
 */
(function () {
  'use strict';
  var U = window.U5, f = U.fmt, F = U.fig;

  /** A tilt that is clearly not a right angle. */
  function tilt() { return Math.random() < 0.5 ? U.randInt(40, 80) : U.randInt(100, 140); }
  /** The angle at a position: 1 and 3 equal the tilt, 2 and 4 are 180 − tilt (same at both crossings). */
  function at(a, pos) { return pos === 1 || pos === 3 ? a : 180 - a; }
  var SPOT = { 1: 'upper right', 2: 'upper left', 3: 'lower left', 4: 'lower right' };

  /** How two spots are related, for feedback. p, q like 't3', 'b1'. */
  function pairType(p, q) {
    var key = [p, q].sort().join(' ');
    if (p.charAt(0) === q.charAt(0)) {
      var d = Math.abs(+p.charAt(1) - +q.charAt(1));
      return d === 2 ? 'X' : 'line';
    }
    if (p.charAt(1) === q.charAt(1)) return 'F';
    if (key === 'b1 t3' || key === 'b2 t4') return 'Z';
    if (key === 'b2 t3' || key === 'b1 t4') return 'C';
    return 'other';
  }
  var PAIR_TEXT = {
    F: 'corresponding (F) angles: equal',
    Z: 'alternate (Z) angles: equal',
    C: 'co-interior (C) angles: add to 180°',
    X: 'across an X: equal',
    line: 'on a straight line: add to 180°'
  };

  function straightQ(name) {
    var a = tilt(), target = U.pick(['t2', 't4']), ans = 180 - a, lab = { t1: a + '°' };
    lab[target] = 'x';
    return new U.Q({
      prompt: name + ' measures one angle where the ramp edge crosses a rail. Find x.',
      before: F.parallel(lab, a),
      fields: [{ label: 'x', kind: 'num', answer: ans, suffix: '°',
        mistakes: [{ value: a, msg: 'x and ' + a + '° sit side by side on a straight line, so they add to 180°. They aren’t equal.' },
          { value: 360 - a, msg: 'A straight line is 180°, not 360°.' }] }],
      success: 'x and ' + a + '° make a straight line: 180 − ' + a + ' = ' + ans + '°.',
      hint: '<p>x and ' + a + '° share a straight line. Angles on a straight line add to 180°.</p>',
      solution: U.steps(['x and ' + a + '° are on a straight line, so they add to 180°.', 'x = 180 − ' + a + ' = <strong>' + ans + '°</strong>'])
    });
  }

  function oppositeQ(name) {
    var a = tilt(), top = Math.random() < 0.5, c = top ? 't' : 'b';
    var given = U.pick([1, 2]), target = given + 2, g = at(a, given), lab = {};
    lab[c + given] = g + '°'; lab[c + target] = 'y';
    return new U.Q({
      prompt: 'Two paths cross at ' + name + '’s skate spot. Find y.',
      before: F.parallel(lab, a),
      fields: [{ label: 'y', kind: 'num', answer: g, suffix: '°',
        mistakes: [{ value: 180 - g, msg: 'y is across the X from ' + g + '°, not next to it. Angles across an X are equal.' }] }],
      success: 'Across an X, the opposite angles are equal: y = ' + g + '°.',
      hint: '<p>Look where y is: across the X from ' + g + '°, or next to it on a straight line?</p>',
      solution: U.steps(['y is across the X from ' + g + '° (vertically opposite).', 'Opposite angles are equal: y = <strong>' + g + '°</strong>.'])
    });
  }

  var NAME_OPTS = ['Corresponding (F)', 'Alternate (Z)', 'Co-interior (C)'];
  function nameQ(name) {
    var a = tilt(), kind = U.randInt(0, 2), pair;
    if (kind === 0) { var k = U.randInt(1, 4); pair = ['t' + k, 'b' + k]; }
    else if (kind === 1) pair = U.pick([['t3', 'b1'], ['t4', 'b2']]);
    else pair = U.pick([['t3', 'b2'], ['t4', 'b1']]);
    if (Math.random() < 0.5) pair.reverse();
    var lab = {}; lab[pair[0]] = 'p'; lab[pair[1]] = 'q';
    var t = ['F', 'Z', 'C'][kind];
    return new U.Q({
      prompt: name + ' marks two angles, p and q, on Rio’s parallel rails. What kind of pair are they?',
      before: F.parallel(lab, a),
      fields: [{ label: 'p and q are…', kind: 'choice', options: NAME_OPTS, answer: kind,
        mistakes: [{ test: function () { return true; }, msg: 'F: same spot at each crossing. Z: inside the rails, on opposite sides of the ramp edge. C: inside the rails, on the same side.' }] }],
      success: 'p and q are ' + PAIR_TEXT[t] + '.',
      hint: '<p>Are both angles between the rails (inside)? Then it’s Z (opposite sides of the ramp edge) or C (same side). ' +
        'If they sit in the same spot at each crossing, it’s F.</p>',
      solution: '<p>p and q are <strong>' + NAME_OPTS[kind] + '</strong>: ' + PAIR_TEXT[t] + '.</p>'
    });
  }

  function findQ(name) {
    var a = tilt(), gp = 't' + U.randInt(1, 4), tp = 'b' + U.randInt(1, 4);
    var g = at(a, +gp.charAt(1)), ans = at(a, +tp.charAt(1));
    var lab = {}; lab[gp] = g + '°'; lab[tp] = 'w';
    var type = pairType(gp, tp);
    var bridge = 'b' + gp.charAt(1);
    var lines = type !== 'other'
      ? ['w and ' + g + '° are ' + PAIR_TEXT[type] + '.', 'w = <strong>' + ans + '°</strong>']
      : ['The angle in the same spot at the bottom crossing is ' + g + '° (F, corresponding).',
        'w is ' + (pairType(bridge, tp) === 'X' ? 'across the X from it, so it’s equal' : 'next to it on a straight line, so 180 − ' + g) + ': w = <strong>' + ans + '°</strong>'];
    return new U.Q({
      prompt: 'The rails are parallel. ' + name + ' knows one angle. Find w.',
      before: F.parallel(lab, a),
      fields: [{ label: 'w', kind: 'num', answer: ans, suffix: '°',
        mistakes: [{ value: 180 - ans, msg: 'There are only two sizes here: ' + g + '° and ' + (180 - g) + '°. Check whether w is the same size as ' + g + '° or the other one.' }] }],
      success: lines[0].replace(/<[^>]+>/g, '') + ' So w = ' + ans + '°.',
      hint: '<p>On parallel rails, every angle is one of two sizes, and the two sizes add to 180°. ' +
        'Copy ' + g + '° to the same spot at the bottom crossing (F), then use a straight line or an X.</p>',
      solution: U.steps(lines)
    });
  }

  function parallelQ(name) {
    var kind = U.pick(['F', 'Z', 'C']), a = tilt(), yes = Math.random() < 0.5;
    var pair = kind === 'F' ? (function () { var k = U.randInt(1, 4); return ['t' + k, 'b' + k]; })() :
      kind === 'Z' ? U.pick([['t3', 'b1'], ['t4', 'b2']]) : U.pick([['t3', 'b2'], ['t4', 'b1']]);
    var v1 = at(a, +pair[0].charAt(1)), v2 = at(a, +pair[1].charAt(1));
    if (!yes) v2 += U.pick([-4, -3, -2, 2, 3, 4]);
    var lab = {}; lab[pair[0]] = v1 + '°'; lab[pair[1]] = v2 + '°';
    var why = kind === 'C'
      ? v1 + ' + ' + v2 + ' = ' + (v1 + v2) + (yes ? ', so the C angles add to 180°: parallel.' : ', not 180. C angles on parallel lines add to 180°, so these lines are NOT parallel.')
      : (yes ? 'The ' + kind + ' angles are equal (' + v1 + '° and ' + v2 + '°), so the lines are parallel.'
        : v1 + '° and ' + v2 + '° are ' + kind + ' angles, but they aren’t equal, so the lines are NOT parallel.');
    return new U.Q({
      prompt: name + ' measures two angles where a ramp edge crosses two new rails. Are the rails parallel?',
      before: F.parallel(lab, a, { marks: false }),
      fields: [{ label: 'The rails are…', kind: 'choice', options: ['Parallel', 'Not parallel'], answer: yes ? 0 : 1,
        mistakes: [{ test: function () { return true; }, msg: kind === 'C' ? 'These are C angles. Add them: do they make exactly 180°?' : 'These are ' + kind + ' angles. Are they exactly equal?' }] }],
      success: why,
      hint: '<p>Name the pair first. Parallel lines need F and Z angles to be <strong>equal</strong> and C angles to add to <strong>180°</strong>. Close isn’t enough.</p>',
      solution: '<p>' + why + '</p>'
    });
  }

  function algebraQ(name) {
    var a = tilt(), kind = U.pick(['F', 'Z']);
    var pair = kind === 'F' ? (function () { var k = U.randInt(1, 4); return ['t' + k, 'b' + k]; })() : U.pick([['t3', 'b1'], ['t4', 'b2']]);
    var A = at(a, +pair[0].charAt(1)), k = U.randInt(2, Math.min(5, Math.floor((A - 1) / 8))), x = U.randInt(8, Math.floor((A - 1) / k)), b = A - k * x;
    var expr = k + 'x' + (b ? (b > 0 ? ' + ' + b : ' − ' + (-b)) : '');
    var lab = {}; lab[pair[0]] = A + '°'; lab[pair[1]] = '(' + expr + ')°';
    var wrongX = (180 - A - b) / k;
    return new U.Q({
      prompt: 'The rails are parallel. ' + name + ' labels one angle (' + expr + ')°. Find x.',
      before: F.parallel(lab, a),
      fields: [{ label: 'x', kind: 'num', answer: x,
        mistakes: [{ value: wrongX, msg: 'These are ' + kind + ' angles, so they are equal. Set them equal, not adding to 180.' },
          { value: A - b, msg: 'That’s ' + k + 'x. Divide by ' + k + ' to get x.' }] }],
      success: kind + ' angles are equal: ' + expr + ' = ' + A + ', so ' + k + 'x = ' + (A - b) + ' and x = ' + x + '.',
      hint: '<p>Name the pair. ' + kind + ' angles are equal, so write ' + expr + ' = ' + A + ' and solve.</p>',
      solution: U.steps([kind + ' angles are equal: ' + expr + ' = ' + A,
        (b ? (b > 0 ? 'Subtract ' + b : 'Add ' + (-b)) + ': ' : '') + k + 'x = ' + (A - b),
        'Divide by ' + k + ': x = <strong>' + x + '</strong>', 'Check: ' + k + ' × ' + x + (b ? (b > 0 ? ' + ' : ' − ') + Math.abs(b) : '') + ' = ' + A + ' ✓'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return straightQ(name);
    if (index === 1) return oppositeQ(name);
    if (index === 2) return nameQ(name);
    if (index === 3) return findQ(name);
    if (index === 4) return parallelQ(name);
    return Math.random() < 0.5 ? algebraQ(name) : findQ(name);
  }
  U.BANK.l1 = make;
})();
