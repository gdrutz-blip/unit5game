/*
 * Diagrams for Rio's Skate Park (Grade 8 Unit 5), drawn as SVG.
 * Every picture has a text label for screen readers. Load after common.js.
 *   parallel   two parallel rails cut by a transversal, with angle labels
 *   polygon    a polygon with labels at its corners
 *   grid       a coordinate grid with shapes and points
 *   matPlan    a mat plan (top view with the number of cubes in each spot)
 *   view       a front or side view of a cube building
 *   rightTri   a right triangle with side labels
 *   rectDiag   a rectangle with a dashed diagonal
 */
(function () {
  'use strict';
  var U = window.U5, esc = U.esc;

  function n1(v) { return +v.toFixed(1); }
  function txt(x, y, s, cls, anchor) {
    return '<text class="' + (cls || 'fig-label') + '" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '" dominant-baseline="middle">' + esc(s) + '</text>';
  }
  function line(x1, y1, x2, y2, cls) {
    return '<line class="' + (cls || 'fig-line') + '" x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '"/>';
  }
  function fig(w, h, body, label, caption, cls) {
    return '<figure class="dnl ' + (cls || '') + '"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body +
      '</svg>' + (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
  }

  var POS_NAMES = { 1: 'upper right', 2: 'upper left', 3: 'lower left', 4: 'lower right' };

  /**
   * Two horizontal rails cut by a transversal that makes angle `tilt` with the rail (upper right).
   * labels: { t1: '65°', b3: 'x' }: t = top crossing, b = bottom crossing;
   * 1 upper right, 2 upper left, 3 lower left, 4 lower right.
   * marks: false to leave off the parallel arrows (for "parallel or not?").
   */
  function parallel(labels, tilt, o) {
    o = o || {};
    var W = 360, H = 230, yT = 75, yB = 160, gap = yB - yT;
    var t = Math.max(35, Math.min(145, tilt)) * Math.PI / 180;
    var dx = gap / Math.tan(t);
    var xB = 180 - dx / 2, xT = 180 + dx / 2;
    var s = line(20, yT, 340, yT) + line(20, yB, 340, yB);
    if (o.marks !== false) {
      [yT, yB].forEach(function (y) {
        s += '<path class="fig-mark" d="M300 ' + (y - 7) + ' l9 7 l-9 7"/>';
      });
    }
    // transversal, extended past both rails
    var ext = 55, ux = Math.cos(t), uy = Math.sin(t);
    var ax = xT + ux * ext, ay = yT - uy * ext, bx = xB - ux * ext, by = yB + uy * ext;
    s += line(bx, by, ax, ay, 'fig-line fig-trans');
    var desc = [];
    Object.keys(labels || {}).forEach(function (k) {
      var top = k.charAt(0) === 't', pos = +k.charAt(1);
      var cx = top ? xT : xB, cy = top ? yT : yB;
      var deg = tilt;
      var mid = { 1: deg / 2, 2: (deg + 180) / 2, 3: 180 + deg / 2, 4: (180 + deg + 360) / 2 }[pos] * Math.PI / 180;
      var r = /°/.test(labels[k]) ? 26 : 22, c = Math.cos(mid);
      // Long labels grow away from the crossing, so they never sit on a line.
      var anchor = String(labels[k]).length > 4 ? (c > 0 ? 'start' : 'end') : 'middle';
      if (anchor !== 'middle') r = 14;
      s += txt(cx + r * c + (anchor === 'start' ? 4 : anchor === 'end' ? -4 : 0), cy - (r + 6) * Math.sin(mid), labels[k],
        /°/.test(labels[k]) ? 'fig-label fig-given' : 'fig-label', anchor);
      desc.push(labels[k] + ' at the ' + POS_NAMES[pos] + ' of the ' + (top ? 'top' : 'bottom') + ' crossing');
    });
    var label = (o.marks === false ? 'Two lines' : 'Two parallel rails') + ' cut by a transversal. ' + desc.join('; ') + '.';
    return fig(W, H, s, label, o.caption || (o.marks === false ? 'Not drawn to scale.' : 'The arrows mean the rails are parallel. Not drawn to scale.'), 'fig');
  }

  /** A polygon: n corners on a circle (slightly uneven unless regular), labels at the corners (inside). */
  function polygon(n, labels, o) {
    o = o || {};
    var W = 260, H = 230, cx = 130, cy = 118, R = 92, pts = [];
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (i * 2 * Math.PI / n) + (o.regular ? 0 : (i % 2 ? 0.12 : -0.06));
      var rr = o.regular ? R : R * (i % 3 === 0 ? 0.92 : 1);
      pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    var s = '<polygon class="fig-shape" points="' + pts.map(function (p) { return n1(p[0]) + ',' + n1(p[1]); }).join(' ') + '"/>';
    (labels || []).forEach(function (lab, i) {
      if (!lab) return;
      var p = pts[i], k = 0.7;
      s += txt(cx + (p[0] - cx) * k, cy + (p[1] - cy) * k, lab, /°/.test(lab) ? 'fig-label fig-given small' : 'fig-label small');
    });
    var label = (o.regular ? 'A regular polygon' : 'A polygon') + ' with ' + n + ' sides' +
      (labels && labels.length ? '. Angles: ' + labels.filter(Boolean).join(', ') : '') + '.';
    return fig(W, H, s, label, o.caption || (o.regular ? '' : 'Not drawn to scale.'), 'fig small-fig');
  }

  /**
   * A coordinate grid from −m to m. shapes: [{ pts: [[x, y], …], labels: ['A', 'B', 'C'], style: 'solid'|'dashed' }],
   * points: [{ x, y, label }].
   */
  function grid(o) {
    var m = o.m || 8, S = 300, pad = 18, u = (S - 2 * pad) / (2 * m);
    function X(x) { return pad + (x + m) * u; }
    function Y(y) { return pad + (m - y) * u; }
    var s = '';
    for (var k = -m; k <= m; k++) {
      s += line(X(k), Y(m), X(k), Y(-m), 'grid') + line(X(-m), Y(k), X(m), Y(k), 'grid');
    }
    s += line(X(-m), Y(0), X(m), Y(0), 'axis') + line(X(0), Y(m), X(0), Y(-m), 'axis');
    for (k = -m; k <= m; k += 2) {
      if (!k) continue;
      s += txt(X(k), Y(0) + 9, U.fmt(k), 'fig-num') + txt(X(0) - 9, Y(k), U.fmt(k), 'fig-num');
    }
    s += txt(X(m) - 4, Y(0) - 10, 'x', 'fig-axis-name') + txt(X(0) + 10, Y(m) + 6, 'y', 'fig-axis-name');
    var desc = [];
    (o.shapes || []).forEach(function (sh) {
      s += '<polygon class="fig-shape' + (sh.style === 'dashed' ? ' dashed' : '') + '" points="' +
        sh.pts.map(function (p) { return n1(X(p[0])) + ',' + n1(Y(p[1])); }).join(' ') + '"/>';
      var gx = 0, gy = 0;
      sh.pts.forEach(function (p) { gx += p[0]; gy += p[1]; });
      gx /= sh.pts.length; gy /= sh.pts.length;
      sh.pts.forEach(function (p, i) {
        var lab = sh.labels && sh.labels[i];
        s += '<circle class="dot" cx="' + n1(X(p[0])) + '" cy="' + n1(Y(p[1])) + '" r="4"/>';
        if (!lab) return;
        var dx = p[0] - gx, dy = p[1] - gy, L = Math.sqrt(dx * dx + dy * dy) || 1;
        s += txt(X(p[0] + dx / L * 0.8), Y(p[1] + dy / L * 0.8), lab, 'fig-label small');
        desc.push(lab + U.pt(p[0], p[1]));
      });
    });
    (o.points || []).forEach(function (p) {
      s += '<circle class="dot" cx="' + n1(X(p.x)) + '" cy="' + n1(Y(p.y)) + '" r="5"/>';
      if (p.label) s += txt(X(p.x) + 14, Y(p.y) - 10, p.label, 'fig-label small');
      desc.push((p.label || 'point') + U.pt(p.x, p.y));
    });
    return fig(S, S, s, 'Coordinate grid from ' + U.fmt(-m) + ' to ' + m + '. ' + desc.join(', ') + '.', o.caption || '', 'fig grid-fig');
  }

  /** A mat plan as a table: heights[row][col], row 0 is the back. A blank spot has no cubes. */
  function matPlan(heights, caption) {
    var html = '<figure class="mat"><p class="mat-side">Back</p><table class="mat-plan"><tbody>';
    heights.forEach(function (row) {
      html += '<tr>' + row.map(function (h) { return '<td>' + (h ? h : '<span class="sr-only">0</span>') + '</td>'; }).join('') + '</tr>';
    });
    return html + '</tbody></table><p class="mat-side">Front</p><figcaption>' + (caption || 'Mat plan: the number of cubes in each spot.') + '</figcaption></figure>';
  }

  /** A view of a cube building: cols = heights of each column, left to right. maxH sets the grid height. */
  function view(cols, maxH, title) {
    var u = 26, W = cols.length * u + 20, Hh = maxH * u + 20, s = '';
    for (var c = 0; c < cols.length; c++) {
      for (var r = 0; r < maxH; r++) {
        var filled = r < cols[c];
        s += '<rect class="' + (filled ? 'cube' : 'cell') + '" x="' + (10 + c * u) + '" y="' + (10 + (maxH - 1 - r) * u) + '" width="' + u + '" height="' + u + '"/>';
      }
    }
    return '<span class="view-pic"><svg viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '" role="img" aria-label="' +
      esc((title || 'View') + ': columns ' + cols.join(', ') + ' cubes tall, left to right') + '">' + s + '</svg>' +
      (title ? '<span class="view-title">' + esc(title) + '</span>' : '') + '</span>';
  }

  /** A right triangle with the right angle at the bottom left. labels: { a: up side, b: bottom side, c: slanted side }. */
  function rightTri(labels, a, b, caption) {
    a = a || 3; b = b || 4;
    var k = Math.min(200 / b, 140 / a), x0 = 50, y0 = 175;
    var A = [x0, y0 - a * k], B = [x0 + b * k, y0], C = [x0, y0];
    var s = '<polygon class="fig-shape" points="' + [A, B, C].map(function (p) { return n1(p[0]) + ',' + n1(p[1]); }).join(' ') + '"/>' +
      '<path class="fig-thin" d="M' + x0 + ' ' + (y0 - 14) + ' h14 v14"/>';
    if (labels.a) s += txt(x0 - 10, y0 - a * k / 2, labels.a, 'fig-label', 'end');
    if (labels.b) s += txt(x0 + b * k / 2, y0 + 18, labels.b, 'fig-label');
    if (labels.c) s += txt(x0 + b * k / 2 + 12, y0 - a * k / 2 - 12, labels.c, 'fig-label', 'start');
    return fig(300, 210, s, 'A right triangle. Upright leg: ' + (labels.a || 'no label') + '. Bottom leg: ' + (labels.b || 'no label') +
      '. Hypotenuse (slanted side): ' + (labels.c || 'no label') + '.', caption || 'Not drawn to scale.', 'fig small-fig');
  }

  /** A rectangle with a dashed diagonal. */
  function rectDiag(wLab, hLab, dLab, w, h) {
    var k = Math.min(220 / w, 120 / h), x0 = 30, y0 = 150, W = w * k, Hh = h * k;
    var s = '<rect class="fig-shape" x="' + x0 + '" y="' + n1(y0 - Hh) + '" width="' + n1(W) + '" height="' + n1(Hh) + '"/>' +
      line(x0, y0, x0 + W, y0 - Hh, 'fig-line dashed') +
      txt(x0 + W / 2, y0 + 16, wLab) + txt(x0 + W + 8, y0 - Hh / 2, hLab, 'fig-label', 'start') +
      txt(x0 + W / 2 - 10, y0 - Hh / 2 - 12, dLab || '?', 'fig-label', 'end');
    return fig(320, 180, s, 'A rectangle ' + wLab + ' by ' + hLab + ' with a dashed diagonal labelled ' + (dLab || '?') + '.', '', 'fig small-fig');
  }

  U.fig = { parallel: parallel, polygon: polygon, grid: grid, matPlan: matPlan, view: view, rightTri: rightTri, rectDiag: rectDiag };
})();
