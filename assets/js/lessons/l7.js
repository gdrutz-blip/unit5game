/*
 * Bleacher Views (Lesson 7: views of cube buildings and mat plans, E1.2)
 * Key move: a mat plan shows the top view with the number of cubes in each spot (top row = back).
 * Total cubes: add every number. Front view: the tallest stack in each column, left to right.
 * Right side view: the tallest stack in each row, with the front row on the left.
 * Traps: adding a column instead of taking the tallest stack, drawing the side view back to front.
 */
(function () {
  'use strict';
  var U = window.U5, F = U.fig;

  function mat() {
    for (;;) {
      var R = U.pick([2, 3]), C = U.pick([3, 3, 4]), h = [], i, j;
      for (i = 0; i < R; i++) { h.push([]); for (j = 0; j < C; j++) h[i].push(U.randInt(0, 4)); }
      var front = cols(h), side = sideView(h);
      if (front.every(Boolean) && side.every(Boolean) && total(h) >= 6 && total(h) <= 22) return h;
    }
  }
  function total(h) { return h.reduce(function (s, r) { return s + r.reduce(function (a, b) { return a + b; }, 0); }, 0); }
  function cols(h) { return h[0].map(function (_, j) { return Math.max.apply(null, h.map(function (r) { return r[j]; })); }); }
  /** Right side view, left to right: front row first. */
  function sideView(h) { return h.map(function (r) { return Math.max.apply(null, r); }).reverse(); }
  function colSums(h) { return h[0].map(function (_, j) { return h.reduce(function (s, r) { return s + r[j]; }, 0); }); }
  function same(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }

  function totalQ(name) {
    var h = mat(), t = total(h), flat = [];
    h.forEach(function (r) { r.forEach(function (v) { if (v) flat.push(v); }); });
    return new U.Q({
      prompt: name + ' builds a model of the bleachers from cubes. Here is the mat plan. How many cubes are in the model?',
      before: F.matPlan(h),
      fields: [{ label: 'Cubes', kind: 'num', answer: t,
        mistakes: [{ value: flat.length, msg: 'That counts the spots with cubes. Each number tells how many cubes are stacked there: add them.' }] }],
      success: flat.join(' + ') + ' = ' + t + ' cubes.',
      hint: '<p>Each number is a stack of that many cubes. Add all the numbers.</p>',
      solution: U.steps([flat.join(' + ') + ' = <strong>' + t + '</strong> cubes'])
    });
  }

  function frontQ(name) {
    var h = mat(), f = cols(h), s = colSums(h), C = f.length;
    return new U.Q({
      prompt: name + ' looks at the model from the front. How many cubes tall is each column of the front view, from left to right?',
      before: F.matPlan(h),
      fields: f.map(function (v, j) {
        return { label: 'Column ' + (j + 1) + (j === 0 ? ' (left)' : j === C - 1 ? ' (right)' : ''), kind: 'num', answer: v,
          mistakes: s[j] !== v ? [{ value: s[j], msg: 'From the front you see only the tallest stack in each column. Don’t add the column.' }] : [] };
      }),
      success: 'The tallest stack in each column: ' + f.join(', ') + '.',
      hint: '<p>Stand at the front (the bottom of the mat plan). In each column, the tallest stack hides the ones behind it.</p>',
      solution: U.steps(h[0].map(function (_, j) {
        return 'Column ' + (j + 1) + ': ' + h.map(function (r) { return r[j]; }).join(', ') + ' → tallest is <strong>' + f[j] + '</strong>';
      }).concat([F.view(f, Math.max.apply(null, f), 'Front view')]))
    });
  }

  function sideQ(name) {
    var h = mat(), v = sideView(h), R = h.length, rev = v.slice().reverse();
    var labels = R === 2 ? ['Left (front row)', 'Right (back row)'] : ['Left (front row)', 'Middle', 'Right (back row)'];
    return new U.Q({
      prompt: name + ' looks at the model from the right side. How many cubes tall is each column of the right side view, from left to right?',
      before: F.matPlan(h),
      fields: v.map(function (val, i) {
        return { label: labels[i], kind: 'num', answer: val,
          mistakes: rev[i] !== val ? [{ value: rev[i], msg: 'Standing on the right, the front row is on your left. Check the order.' }] : [] };
      }),
      success: 'The tallest stack in each row, front row first: ' + v.join(', ') + '.',
      hint: '<p>Stand on the right of the mat plan, facing left. The front row (bottom of the plan) is on your left. Take the tallest stack in each row.</p>',
      solution: U.steps(h.slice().reverse().map(function (r, i) {
        return (i === 0 ? 'Front row' : i === R - 1 ? 'Back row' : 'Middle row') + ': ' + r.join(', ') + ' → tallest is <strong>' + v[i] + '</strong>';
      }).concat([F.view(v, Math.max.apply(null, v), 'Right side view')]))
    });
  }

  function topQ(name) {
    var h = mat(), n = 0;
    h.forEach(function (r) { r.forEach(function (x) { if (x) n++; }); });
    return new U.Q({
      prompt: 'From above, ' + name + ' sees the top view of the model. How many squares does the top view show?',
      before: F.matPlan(h),
      fields: [{ label: 'Squares in the top view', kind: 'num', answer: n,
        mistakes: [{ value: total(h), msg: 'From above, a stack looks like one square, however tall it is. Count the spots with cubes.' }] }],
      success: n + ' spots have cubes, so the top view shows ' + n + ' squares.',
      hint: '<p>From above, you see the top of each stack as one square. Blank spots show nothing.</p>',
      solution: '<p>Count the spots with a number: <strong>' + n + '</strong> squares.</p>'
    });
  }

  function pickQ(name) {
    for (;;) {
      var h = mat(), f = cols(h), sd = sideView(h), back = f.slice().reverse(), sums = colSums(h).map(function (v) { return Math.min(v, 6); });
      var wrongs = [sd, back, sums].filter(function (w) { return !same(w, f); });
      var uniq = [];
      wrongs.forEach(function (w) { if (!uniq.some(function (u) { return same(u, w); })) uniq.push(w); });
      if (uniq.length < 2) continue;
      var list = U.shuffle([f].concat(uniq.slice(0, 2)));
      var maxH = Math.max.apply(null, list.map(function (l) { return Math.max.apply(null, l); }));
      var ans = list.indexOf(f);
      return new U.Q({
        prompt: 'Which picture is the front view of ' + name + '’s model?',
        before: F.matPlan(h),
        fields: [{ label: 'Front view', kind: 'choice', answer: ans,
          options: list.map(function (l, i) { return F.view(l, maxH, 'Picture ' + 'ABC'.charAt(i)); }),
          mistakes: [{ test: function () { return true; }, msg: 'The front view shows the tallest stack in each column, left to right, as you face the front: ' + f.join(', ') + '.' }] }],
        success: 'Tallest stack in each column, left to right: ' + f.join(', ') + '.',
        hint: '<p>Find the tallest stack in each column (left to right). Which picture matches?</p>',
        solution: '<p>Front view columns: <strong>' + f.join(', ') + '</strong> (picture ' + 'ABC'.charAt(ans) + ').</p>'
      });
    }
  }

  function scaleQ(name) {
    var s = U.pick([2, 3, 4, 5]), h = mat(), tall = Math.max.apply(null, cols(h)), wide = h[0].length;
    var askWide = Math.random() < 0.5;
    var ans = (askWide ? wide : tall) * s;
    return new U.Q({
      prompt: 'In ' + name + '’s model, each cube stands for a block ' + s + ' m on each side. How ' + (askWide ? 'wide (left to right)' : 'tall') + ' are the real bleachers?',
      before: F.matPlan(h),
      fields: [{ label: askWide ? 'Real width' : 'Real height', kind: 'num', answer: ans, suffix: 'm',
        mistakes: [{ value: askWide ? wide : tall, msg: 'That’s the number of cubes. Each cube is ' + s + ' m: multiply.' }] }],
      success: (askWide ? wide + ' columns' : 'The tallest stack is ' + tall + ' cubes') + ', and ' + (askWide ? wide : tall) + ' × ' + s + ' = ' + ans + ' m.',
      hint: '<p>' + (askWide ? 'Count the columns of the mat plan.' : 'Find the tallest stack.') + ' Each cube is ' + s + ' m.</p>',
      solution: U.steps([(askWide ? 'Columns: ' + wide : 'Tallest stack: ' + tall + ' cubes'), (askWide ? wide : tall) + ' × ' + s + ' = <strong>' + ans + ' m</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [totalQ, frontQ, sideQ, topQ, pickQ, scaleQ][index](name);
  }
  U.BANK.l7 = make;
})();
