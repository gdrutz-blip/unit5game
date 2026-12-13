/*
 * Square Up (Lesson 8: the Pythagorean relationship, E2.4)
 * Key move: in a right triangle, the square on the hypotenuse equals the two squares on the legs added:
 * a² + b² = c². The hypotenuse is the longest side, across from the right angle.
 * Traps: adding the side lengths instead of the squares, using the converse with the wrong side as c.
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig;
  var TRIPLES = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

  function areaQ(name) {
    var a = U.randInt(2, 12), b = U.randInt(2, 12), A = a * a, B = b * b;
    return new U.Q({
      prompt: name + ' draws squares on the legs of a right triangle. Their areas are ' + A + ' cm² and ' + B + ' cm². What is the area of the square on the hypotenuse?',
      fields: [{ label: 'Area', kind: 'num', answer: A + B, suffix: 'cm²',
        mistakes: [{ value: a + b, msg: 'Add the areas of the two squares, not their sides.' }, { value: Math.abs(A - B), msg: 'The square on the hypotenuse is the biggest: add, don’t subtract.' }] }],
      success: A + ' + ' + B + ' = ' + (A + B) + ' cm².',
      hint: '<p>The square on the hypotenuse equals the two smaller squares added together.</p>',
      solution: U.steps(['Square on c = square on a + square on b', A + ' + ' + B + ' = <strong>' + (A + B) + ' cm²</strong>'])
    });
  }

  function sideFromSquaresQ(name) {
    var t = U.pick(TRIPLES), A = t[0] * t[0], B = t[1] * t[1], C = t[2] * t[2];
    return new U.Q({
      prompt: 'The squares on the legs of ' + name + '’s right triangle are ' + A + ' cm² and ' + B + ' cm². How long is the hypotenuse?',
      fields: [{ label: 'Hypotenuse', kind: 'num', answer: t[2], suffix: 'cm',
        mistakes: [{ value: C, msg: C + ' cm² is the area of the square. The side is the square root: what number times itself is ' + C + '?' }] }],
      success: A + ' + ' + B + ' = ' + C + ', and √' + C + ' = ' + t[2] + ' cm.',
      hint: '<p>Add the two squares to get the square on the hypotenuse. Then find its side: the square root.</p>',
      solution: U.steps([A + ' + ' + B + ' = ' + C + ' cm²', '√' + C + ' = <strong>' + t[2] + ' cm</strong> (' + t[2] + ' × ' + t[2] + ' = ' + C + ')'])
    });
  }

  var NOT = [[4, 6, 7], [2, 3, 4], [5, 6, 8], [6, 7, 9], [8, 10, 13], [5, 11, 12], [7, 8, 11], [10, 12, 15]];
  function rightQ(name) {
    var yes = Math.random() < 0.5, t = U.pick(yes ? TRIPLES : NOT), sides = U.shuffle(t.slice());
    var a = t[0], b = t[1], c = t[2], s = a * a + b * b;
    var why = a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + s + (yes ? ' = ' + c + '², so it’s a right triangle.' : ', but ' + c + '² = ' + c * c + '. They don’t match, so it’s not a right triangle.');
    return new U.Q({
      prompt: name + ' cuts a triangle with sides ' + sides.join(' cm, ') + ' cm. Is it a right triangle?',
      fields: [{ label: 'Right triangle?', kind: 'choice', options: ['Yes', 'No'], answer: yes ? 0 : 1,
        mistakes: [{ test: function () { return true; }, msg: 'Use the longest side (' + c + ') as c. Check whether a² + b² = c².' }] }],
      success: why,
      hint: '<p>Take the longest side as c. Square the two shorter sides and add. Is the sum c²?</p>',
      solution: '<p>' + why + '</p>'
    });
  }

  function hypIdQ(name) {
    var t = U.pick(TRIPLES), order = U.shuffle([0, 1, 2]), letters = ['p', 'q', 'r'], lab = {};
    var opts = order.map(function (i, k) { return letters[k] + ' = ' + t[i] + ' cm'; });
    var ans = order.indexOf(2);
    return new U.Q({
      prompt: 'The sides of ' + name + '’s right triangle are ' + opts.join(', ') + '. Which side is the hypotenuse?',
      fields: [{ label: 'Hypotenuse', kind: 'choice', options: opts, answer: ans,
        mistakes: [{ test: function () { return true; }, msg: 'The hypotenuse is always the longest side, across from the right angle.' }] }],
      success: 'The hypotenuse is the longest side: ' + t[2] + ' cm. Check: ' + t[0] + '² + ' + t[1] + '² = ' + t[2] + '².',
      hint: '<p>The hypotenuse is across from the right angle, and it’s the longest side.</p>',
      solution: '<p><strong>' + opts[ans] + '</strong>: the longest side. ' + t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + '.</p>'
    });
  }

  function missingSquareQ(name) {
    var a = U.randInt(2, 12), b = U.randInt(2, 12), A = a * a, B = b * b, C = A + B;
    return new U.Q({
      prompt: 'On ' + name + '’s right triangle, the square on the hypotenuse is ' + C + ' cm² and the square on one leg is ' + A + ' cm². What is the square on the other leg?',
      fields: [{ label: 'Other square', kind: 'num', answer: B, suffix: 'cm²',
        mistakes: [{ value: C + A, msg: 'The square on the hypotenuse is the biggest. The two leg squares add up to it, so subtract.' }] }],
      success: C + ' − ' + A + ' = ' + B + ' cm².',
      hint: '<p>Leg square + leg square = hypotenuse square. You know the total and one part.</p>',
      solution: U.steps([A + ' + ? = ' + C, '? = ' + C + ' − ' + A + ' = <strong>' + B + ' cm²</strong>'])
    });
  }

  function catchQ(name) {
    var t = U.pick(TRIPLES), a = t[0], b = t[1], c = t[2], wrong = a + b;
    return new U.Q({
      prompt: name + ' says: “The legs are ' + a + ' cm and ' + b + ' cm, so the hypotenuse is ' + a + ' + ' + b + ' = ' + wrong + ' cm.” Find the real hypotenuse.',
      before: F.rightTri({ a: a + ' cm', b: b + ' cm', c: '?' }, a, b),
      fields: [{ label: 'Hypotenuse', kind: 'num', answer: c, suffix: 'cm',
        mistakes: [{ value: wrong, msg: 'That’s ' + name + '’s mistake: the sides don’t add. Their squares do.' }, { value: a * a + b * b, msg: 'That’s c². Find the square root.' }] }],
      success: a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + c * c + ', and √' + c * c + ' = ' + c + ' cm. The squares add, not the sides.',
      hint: '<p>Square each leg, add, then find the square root.</p>',
      solution: U.steps([a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + c * c, '√' + c * c + ' = <strong>' + c + ' cm</strong>',
        'A shortcut is always shorter than going along both legs: ' + c + ' &lt; ' + wrong + '.'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [areaQ, sideFromSquaresQ, rightQ, hypIdQ, missingSquareQ, catchQ][index](name);
  }
  U.BANK.l8 = make;
})();
