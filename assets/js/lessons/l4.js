/*
 * Grid Moves (Lesson 4: translations, reflections and rotations on the grid, E1.4)
 * Key move: use the grid rules. Translate (x + a, y + b); reflect in the x-axis (x, −y), in the y-axis (−x, y);
 * rotate 180° (−x, −y); rotate 90° counterclockwise (−y, x), clockwise (y, −x).
 * Traps: mixing up the axes, turning the wrong way, moving the wrong number.
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig, pt = U.pt;

  function pnt() { return [U.nonZero(-6, 6), U.nonZero(-6, 6)]; }
  function obj(p) { return { x: p[0], y: p[1] }; }
  var MOVES = {
    rx: { name: 'a reflection in the x-axis', f: function (p) { return [p[0], -p[1]]; }, rule: '(x, y) → (x, −y)' },
    ry: { name: 'a reflection in the y-axis', f: function (p) { return [-p[0], p[1]]; }, rule: '(x, y) → (−x, y)' },
    r180: { name: 'a rotation of 180° about the origin', f: function (p) { return [-p[0], -p[1]]; }, rule: '(x, y) → (−x, −y)' },
    ccw: { name: 'a rotation of 90° counterclockwise about the origin', f: function (p) { return [-p[1], p[0]]; }, rule: '(x, y) → (−y, x)' },
    cw: { name: 'a rotation of 90° clockwise about the origin', f: function (p) { return [p[1], -p[0]]; }, rule: '(x, y) → (y, −x)' }
  };
  function mist(p, keys) {
    return keys.map(function (k) {
      var q = MOVES[k].f(p);
      return { value: pt(q[0], q[1]), msg: 'That’s ' + MOVES[k].name + ' (' + MOVES[k].rule + '). Check which move the question asks for.' };
    });
  }

  function translateQ(name) {
    var p, a, b, q;
    do { p = pnt(); a = U.nonZero(-5, 5); b = U.nonZero(-5, 5); q = [p[0] + a, p[1] + b]; } while (Math.abs(q[0]) > 7 || Math.abs(q[1]) > 7);
    var words = (a > 0 ? a + ' right' : -a + ' left') + ' and ' + (b > 0 ? b + ' up' : -b + ' down');
    return new U.Q({
      prompt: name + ' slides a cone from A' + pt(p[0], p[1]) + ' ' + words + '. Where does it land?',
      before: F.grid({ points: [{ x: p[0], y: p[1], label: 'A' }] }),
      fields: [{ label: 'A′', kind: 'point', answer: obj(q),
        mistakes: [{ value: pt(p[0] + b, p[1] + a), msg: 'Left and right change x. Up and down change y.' },
          { value: pt(p[0] - a, p[1] - b), msg: 'Check the directions: right and up add, left and down subtract.' }] }],
      success: '(' + p[0] + ' + ' + U.br(a) + ', ' + p[1] + ' + ' + U.br(b) + ') = ' + pt(q[0], q[1]) + '.',
      hint: '<p>Right and left change x; up and down change y. Add for right and up, subtract for left and down.</p>',
      solution: U.steps(['x: ' + U.fmt(p[0]) + (a > 0 ? ' + ' : ' − ') + Math.abs(a) + ' = ' + U.fmt(q[0]),
        'y: ' + U.fmt(p[1]) + (b > 0 ? ' + ' : ' − ') + Math.abs(b) + ' = ' + U.fmt(q[1]), 'A′ = <strong>' + pt(q[0], q[1]) + '</strong>'])
    });
  }

  function moveQ(name, key, others) {
    var p = pnt(), m = MOVES[key], q = m.f(p);
    return new U.Q({
      prompt: name + ' moves the ramp corner A' + pt(p[0], p[1]) + ' by ' + m.name + '. Where is A′?',
      before: F.grid({ points: [{ x: p[0], y: p[1], label: 'A' }] }),
      fields: [{ label: 'A′', kind: 'point', answer: obj(q), mistakes: mist(p, others) }],
      success: m.rule + ': A′ = ' + pt(q[0], q[1]) + '.',
      hint: '<p>The rule for ' + m.name + ' is ' + m.rule + '.</p>',
      solution: U.steps(['Rule: ' + m.rule, 'A' + pt(p[0], p[1]) + ' → A′ <strong>' + pt(q[0], q[1]) + '</strong>'])
    });
  }

  function triangle() {
    for (;;) {
      var a = [U.randInt(1, 5), U.randInt(1, 5)], b = [a[0] + U.randInt(2, 4), a[1]], c = [b[0], a[1] + U.randInt(2, 4)];
      if (c[0] <= 7 && c[1] <= 7) return [a, b, c];
    }
  }
  function triQ(name) {
    var t = triangle(), key = U.pick(['rx', 'ry', 'r180', 'ccw']), m = MOVES[key], which = U.randInt(0, 2), lab = 'ABC'.charAt(which);
    var img = t.map(m.f), q = img[which];
    return new U.Q({
      prompt: name + ' moves triangle ABC by ' + m.name + '. Where does corner ' + lab + ' land?',
      before: F.grid({ shapes: [{ pts: t, labels: ['A', 'B', 'C'] }] }),
      fields: [{ label: lab + '′', kind: 'point', answer: obj(q), mistakes: mist(t[which], ['rx', 'ry', 'r180', 'ccw', 'cw'].filter(function (k) { return k !== key; })) }],
      success: m.rule + ': ' + lab + pt(t[which][0], t[which][1]) + ' → ' + lab + '′' + pt(q[0], q[1]) + '.',
      hint: '<p>Read the coordinates of ' + lab + ' from the grid, then use ' + m.rule + '.</p>',
      solution: U.steps([lab + ' is at ' + pt(t[which][0], t[which][1]) + '.', 'Rule: ' + m.rule, lab + '′ = <strong>' + pt(q[0], q[1]) + '</strong>'])
    });
  }

  var NAME_OPTS = ['Translation', 'Reflection in the x-axis', 'Reflection in the y-axis', 'Rotation of 180°', 'Rotation of 90° counterclockwise'];
  var NAME_KEYS = [null, 'rx', 'ry', 'r180', 'ccw'];
  function identifyQ(name) {
    for (;;) {
      var t = triangle(), k = U.randInt(0, 4), img, sh;
      if (k === 0) { sh = [U.nonZero(-6, -2), U.nonZero(-7, -2)]; img = t.map(function (p) { return [p[0] + sh[0], p[1] + sh[1]]; }); }
      else img = t.map(MOVES[NAME_KEYS[k]].f);
      // Make sure no other move on the list gives the same picture.
      var clash = NAME_KEYS.some(function (key, j) {
        if (j === k || !key) return false;
        return t.map(MOVES[key].f).every(function (p, i) { return p[0] === img[i][0] && p[1] === img[i][1]; });
      });
      if (clash || img.some(function (p) { return Math.abs(p[0]) > 7 || Math.abs(p[1]) > 7; })) continue;
      var tell = k === 0 ? 'Every point moved the same way: ' + (sh[0] < 0 ? -sh[0] + ' left' : sh[0] + ' right') + ' and ' + (-sh[1]) + ' down. The triangle didn’t flip or turn.'
        : 'Check A: ' + pt(t[0][0], t[0][1]) + ' → ' + pt(img[0][0], img[0][1]) + ' fits ' + MOVES[NAME_KEYS[k]].rule + '.';
      return new U.Q({
        prompt: name + ' moved triangle ABC (solid) to A′B′C′ (dashed). Which move was it?',
        before: F.grid({ shapes: [{ pts: t, labels: ['A', 'B', 'C'] }, { pts: img, labels: ['A′', 'B′', 'C′'], style: 'dashed' }] }),
        fields: [{ label: 'The move', kind: 'choice', options: NAME_OPTS, answer: k,
          mistakes: [{ test: function () { return true; }, msg: 'Compare A and A′. Which numbers changed sign, and did they swap places?' }] }],
        success: tell,
        hint: '<p>Write A and A′ side by side. Same signs, just shifted: translation. One sign changes: reflection. ' +
          'Both signs change: 180°. The numbers swap places: 90°.</p>',
        solution: '<p><strong>' + NAME_OPTS[k] + '</strong>. ' + tell + '</p>'
      });
    }
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return translateQ(name);
    if (index === 1) return Math.random() < 0.5 ? moveQ(name, 'rx', ['ry', 'r180']) : moveQ(name, 'ry', ['rx', 'r180']);
    if (index === 2) return moveQ(name, 'r180', ['rx', 'ry']);
    if (index === 3) return moveQ(name, 'ccw', ['cw', 'r180']);
    if (index === 4) return triQ(name);
    return identifyQ(name);
  }
  U.BANK.l4 = make;
})();
