/*
 * Blueprint (Lesson 6: scale drawings, E1.3)
 * Key move: the scale 1 cm : s m means every centimetre on the plan is s metres for real.
 * Plan → real: multiply by s. Real → plan: divide by s. For real area, find the real lengths first.
 * Traps: dividing when you should multiply, multiplying the plan area by s instead of finding real lengths.
 */
(function () {
  'use strict';
  var U = window.U5, fmt = U.fmt;
  var THINGS = ['half-pipe', 'bowl', 'snack bar', 'pump track', 'rail zone', 'stage', 'bike rack', 'shade tent'];

  function realQ(name) {
    var s = U.pick([2, 3, 4, 5, 10]), p = U.randInt(2, 9) + (Math.random() < 0.3 ? 0.5 : 0), r = U.clean(p * s), th = U.pick(THINGS);
    return new U.Q({
      prompt: 'On ' + name + '’s plan the scale is 1 cm : ' + s + ' m. The ' + th + ' is ' + fmt(p) + ' cm long on the plan. How long is it for real?',
      fields: [{ label: 'Real length', kind: 'num', answer: r, suffix: 'm',
        mistakes: [{ value: U.clean(p / s), msg: 'Going from the plan to real life, the length gets bigger. Multiply by ' + s + '.' },
          { value: p + s, msg: 'Each 1 cm is ' + s + ' m, so multiply, don’t add.' }] }],
      success: fmt(p) + ' × ' + s + ' = ' + fmt(r) + ' m.',
      hint: '<p>Each centimetre on the plan is ' + s + ' m. How many metres is ' + fmt(p) + ' cm?</p>',
      solution: U.steps(['1 cm → ' + s + ' m', fmt(p) + ' cm → ' + fmt(p) + ' × ' + s + ' = <strong>' + fmt(r) + ' m</strong>'])
    });
  }

  function planQ(name) {
    var s = U.pick([2, 4, 5, 10]), p = U.randInt(2, 12) + (s !== 4 && Math.random() < 0.3 ? 0.5 : 0), r = U.clean(p * s), th = U.pick(THINGS);
    return new U.Q({
      prompt: 'The real ' + th + ' is ' + fmt(r) + ' m long. ' + name + ' draws it at 1 cm : ' + s + ' m. How long is it on the plan?',
      fields: [{ label: 'Plan length', kind: 'num', answer: p, suffix: 'cm',
        mistakes: [{ value: r * s, msg: 'The plan is smaller than real life. Divide by ' + s + '.' }] }],
      success: fmt(r) + ' ÷ ' + s + ' = ' + fmt(p) + ' cm.',
      hint: '<p>How many groups of ' + s + ' m are in ' + fmt(r) + ' m? Each group is 1 cm on the plan.</p>',
      solution: U.steps(['Real → plan: divide by ' + s + '.', fmt(r) + ' ÷ ' + s + ' = <strong>' + fmt(p) + ' cm</strong>'])
    });
  }

  function areaQ(name) {
    var s = U.pick([2, 3, 4, 5]), a = U.randInt(2, 8), b = U.randInt(2, 6), A = a * s, B = b * s, th = U.pick(THINGS);
    return new U.Q({
      prompt: 'On the plan (1 cm : ' + s + ' m), ' + name + '’s ' + th + ' is a rectangle ' + a + ' cm by ' + b + ' cm. What is its real area?',
      fields: [{ label: 'Real area', kind: 'num', answer: A * B, suffix: 'm²',
        mistakes: [{ value: a * b * s, msg: 'Find both real lengths first (' + A + ' m and ' + B + ' m), then multiply them.' },
          { value: a * b, msg: 'That’s the area on the plan. Change each length to metres first.' }] }],
      success: 'Real sides ' + a + ' × ' + s + ' = ' + A + ' m and ' + b + ' × ' + s + ' = ' + B + ' m; area ' + A + ' × ' + B + ' = ' + A * B + ' m².',
      hint: '<p>Change each plan length to a real length (× ' + s + '). Then multiply length × width.</p>',
      solution: U.steps(['Real length: ' + a + ' × ' + s + ' = ' + A + ' m', 'Real width: ' + b + ' × ' + s + ' = ' + B + ' m',
        'Area: ' + A + ' × ' + B + ' = <strong>' + A * B + ' m²</strong>'])
    });
  }

  function scaleQ(name) {
    var s = U.pick([2, 3, 4, 5, 10, 20]), p = U.randInt(2, 9), r = p * s, th = U.pick(THINGS);
    return new U.Q({
      prompt: 'The real ' + th + ' is ' + r + ' m long. On ' + name + '’s plan it is ' + p + ' cm long. Finish the scale: 1 cm : ? m.',
      fields: [{ label: '1 cm :', kind: 'num', answer: s, suffix: 'm',
        mistakes: [{ value: U.clean(p / r), msg: 'Divide the real length by the plan length: how many metres for each centimetre?' }] }],
      success: r + ' ÷ ' + p + ' = ' + s + ', so the scale is 1 cm : ' + s + ' m.',
      hint: '<p>' + p + ' cm stands for ' + r + ' m. Share ' + r + ' m equally among the ' + p + ' cm.</p>',
      solution: U.steps([r + ' m ÷ ' + p + ' cm = ' + s + ' m for each cm', 'Scale: <strong>1 cm : ' + s + ' m</strong>'])
    });
  }

  function redrawQ(name) {
    var pairs = [[2, 4], [5, 10], [4, 2], [10, 5], [5, 2], [2, 5], [4, 8], [3, 6]];
    var pr = U.pick(pairs), s1 = pr[0], s2 = pr[1], p, r, p2;
    for (;;) { p = U.randInt(2, 10); r = p * s1; p2 = r / s2; if (p2 === Math.round(p2 * 2) / 2 && p2 <= 25) break; }
    var th = U.pick(THINGS);
    return new U.Q({
      prompt: name + '’s ' + th + ' is ' + p + ' cm long on a plan at 1 cm : ' + s1 + ' m. They redraw the plan at 1 cm : ' + s2 + ' m. How long is it on the new plan?',
      fields: [{ label: 'New plan length', kind: 'num', answer: p2, suffix: 'cm',
        mistakes: [{ value: r, msg: 'That’s the real length (' + r + ' m). Now change it to the new plan: divide by ' + s2 + '.' },
          { value: r * s2, msg: 'Real → plan: divide by ' + s2 + '.' }] }],
      success: 'Real: ' + p + ' × ' + s1 + ' = ' + r + ' m. New plan: ' + r + ' ÷ ' + s2 + ' = ' + fmt(p2) + ' cm.',
      hint: '<p>Go through the real length: first × ' + s1 + ' to get metres, then ÷ ' + s2 + ' for the new plan.</p>',
      solution: U.steps(['Real length: ' + p + ' × ' + s1 + ' = ' + r + ' m', 'New plan: ' + r + ' ÷ ' + s2 + ' = <strong>' + fmt(p2) + ' cm</strong>'])
    });
  }

  function perimQ(name) {
    var s = U.pick([2, 3, 5, 10]), a = U.randInt(2, 8), b = U.randInt(2, 6), per = 2 * (a + b) * s;
    return new U.Q({
      prompt: name + ' needs fencing around a rectangle that is ' + a + ' cm by ' + b + ' cm on a 1 cm : ' + s + ' m plan. How much fencing for real?',
      fields: [{ label: 'Fencing', kind: 'num', answer: per, suffix: 'm',
        mistakes: [{ value: 2 * (a + b), msg: 'That’s the perimeter on the plan, in cm. Change it to metres: × ' + s + '.' },
          { value: (a + b) * s, msg: 'A rectangle has 4 sides: two lengths and two widths.' }] }],
      success: 'Real sides ' + a * s + ' m and ' + b * s + ' m; perimeter 2 × (' + a * s + ' + ' + b * s + ') = ' + per + ' m.',
      hint: '<p>Change each side to metres (× ' + s + '), then add all four sides.</p>',
      solution: U.steps(['Real sides: ' + a * s + ' m and ' + b * s + ' m', '2 × (' + a * s + ' + ' + b * s + ') = <strong>' + per + ' m</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [realQ, planQ, areaQ, scaleQ, redrawQ, perimQ][index](name);
  }
  U.BANK.l6 = make;
})();
