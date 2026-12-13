/*
 * The Unit 5 Toolkit, as a panel on every game page.
 * Unit 5 is calculator-free, so a "Toolkit" button opens the same moves as the paper Toolkit:
 * angle facts, polygon angles, grid moves, measurement moves, perfect squares and "Which tool?".
 * Closed by default. Nothing here is sent anywhere.
 */
(function () {
  'use strict';
  var U = window.U5;
  var bar = document.querySelector('.topbar');
  if (!bar || document.body.classList.contains('teacher-page')) return;

  function rows(list) { return '<ul>' + list.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>'; }

  var NAMES = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
  var polyRows = [3, 4, 5, 6, 7, 8, 9, 10, 12].map(function (n) {
    var sum = (n - 2) * 180, each = sum / n;
    return '<tr><th scope="row">' + n + ' · ' + NAMES[n] + '</th><td>' + sum + '°</td><td>' + U.fmt(U.clean(each)) + '°</td><td>' + U.fmt(U.clean(360 / n)) + '°</td></tr>';
  }).join('');
  var squares = [];
  for (var i = 1; i <= 25; i++) squares.push('<span>' + i + '² = ' + i * i + '</span>');

  var SECTIONS = [
    ['Angle moves', rows([
      '<strong>Straight line:</strong> angles add to 180°.',
      '<strong>Across an X:</strong> opposite angles are equal.',
      '<strong>Around a point:</strong> angles add to 360°.',
      '<strong>Triangle:</strong> angles add to 180°.',
      '<strong>Parallel lines, F (corresponding):</strong> equal.',
      '<strong>Parallel lines, Z (alternate):</strong> equal.',
      '<strong>Parallel lines, C (co-interior):</strong> add to 180°.',
      'F and Z equal, or C adding to 180°, proves the lines are parallel.'])],
    ['Polygon angles', '<p>Sum of the inside angles = (n − 2) × 180°. Each angle of a regular polygon = sum ÷ n. ' +
      'Exterior angles always add to 360°.</p><table class="tk-table"><thead><tr><th scope="col">Sides</th><th scope="col">Sum</th><th scope="col">Each (regular)</th><th scope="col">Exterior</th></tr></thead><tbody>' +
      polyRows + '</tbody></table><p>Tiles fit around a point only when the angles there add to exactly 360°. Regular triangles, squares and hexagons tessellate on their own.</p>'],
    ['Grid moves', rows([
      '<strong>Translate</strong> right a, up b: (x, y) → (x + a, y + b).',
      '<strong>Reflect in the x-axis:</strong> (x, y) → (x, −y).',
      '<strong>Reflect in the y-axis:</strong> (x, y) → (−x, y).',
      '<strong>Rotate 180°</strong> about the origin: (x, y) → (−x, −y).',
      '<strong>Rotate 90° counterclockwise:</strong> (x, y) → (−y, x).',
      '<strong>Rotate 90° clockwise:</strong> (x, y) → (y, −x).',
      '<strong>Dilate by k</strong> about the origin: (x, y) → (kx, ky). Lengths × k, area × k². k &gt; 1 enlarges, k between 0 and 1 reduces. Angles stay the same.'])],
    ['Measurement moves', rows([
      '<strong>Scale 1 cm : 5 m:</strong> plan length × 5 = real length in m; real length ÷ 5 = plan length in cm.',
      '<strong>Real area:</strong> find both real lengths first, then multiply.',
      '<strong>Mat plan:</strong> add every number for the total cubes.',
      '<strong>Front view:</strong> the tallest stack in each column, left to right.',
      '<strong>Side view:</strong> the tallest stack in each row, seen from the side.',
      '<strong>Pythagorean theorem:</strong> a² + b² = c², where c is the hypotenuse (the longest side, across from the right angle).',
      '<strong>Find a leg:</strong> c² − a² = b². Subtract, then find the square root.'])],
    ['Perfect squares', '<p class="tk-squares">' + squares.join('') + '</p>'],
    ['Which tool?', rows(U.TOOLS.map(function (t) { return '<strong>' + t + ':</strong> ' + U.TOOL_CLUES[t]; }))]
  ];

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'calc-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'tk-panel');
  toggle.innerHTML = '<span aria-hidden="true">📐</span><span class="calc-toggle-text"> Toolkit</span>';
  toggle.setAttribute('aria-label', 'Toolkit');
  bar.insertBefore(toggle, bar.querySelector('.score'));

  var panel = document.createElement('section');
  panel.id = 'tk-panel';
  panel.className = 'calc-panel tk-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-label', 'Unit 5 Toolkit');
  panel.innerHTML =
    '<div class="calc-head"><span class="calc-title">Unit 5 Toolkit</span>' +
    '<button type="button" class="calc-close" aria-label="Close the Toolkit">✕</button></div>' +
    '<div class="tk-body">' + SECTIONS.map(function (s, k) {
      return '<details' + (k === 0 ? ' open' : '') + '><summary>' + s[0] + '</summary>' + s[1] + '</details>';
    }).join('') + '</div>' +
    '<p class="calc-note">No calculator in this unit: the numbers are friendly.</p>';
  document.body.appendChild(panel);

  function open() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.classList.add('on');
    panel.querySelector('summary').focus({ preventScroll: true });
  }
  function close() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('on');
    toggle.focus({ preventScroll: true });
  }
  toggle.addEventListener('click', function () { if (panel.hidden) open(); else close(); });
  panel.querySelector('.calc-close').addEventListener('click', close);
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
