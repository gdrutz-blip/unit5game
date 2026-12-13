/*
 * Boss rounds. Each one mixes questions from the lesson games, plus "Which tool?" questions
 * from the Toolkit table. Load the lesson files a boss uses before this file.
 *
 * Halfway Boss: after Lesson 5 (mid-unit review): Lessons 1 to 5.
 * Grand Opening Boss: after Lesson 9 (unit review): the whole unit, like the test.
 */
(function () {
  'use strict';
  var U = window.U5;

  var SCENES = {
    'Parallel line angles': [
      function () { return 'Two rails are parallel. A ramp edge crosses both. One angle is ' + U.randInt(40, 80) + '°. Rio wants the angle in the same spot at the other rail.'; },
      function () { return 'A path crosses two parallel fences. Two inside angles on the same side are x and ' + U.randInt(95, 130) + '°. Find x.'; }
    ],
    'Polygon angles': [
      function () { return 'Rio’s deck is a regular ' + U.pick(['octagon', 'hexagon', 'decagon']) + '. How big is each corner angle?'; },
      function () { return 'The angles of a pentagon-shaped bench are ' + [100, 110, 105, 120].join('°, ') + '° and x. Find x.'; }
    ],
    'Tessellation': [
      function () { return 'Can the plaza be tiled with regular ' + U.pick(['pentagons', 'hexagons', 'octagons']) + ' alone, with no gaps or overlaps?'; },
      function () { return 'Rio puts two octagon tiles and one square tile around a point. Do they fit with no gap?'; }
    ],
    'Grid moves': [
      function () { return 'The cone at (' + U.randInt(1, 6) + ', ' + U.randInt(1, 6) + ') is reflected in the y-axis. Where does it land?'; },
      function () { return 'Triangle ABC is turned 180° about the origin. Find the new corners.'; }
    ],
    'Dilation': [
      function () { return 'The poster is enlarged by a scale factor of ' + U.randInt(2, 4) + '. What happens to its area?'; },
      function () { return 'A logo corner at (4, 6) moves to (2, 3). What scale factor was used?'; }
    ],
    'Scale drawing': [
      function () { return 'On the plan, 1 cm : ' + U.pick([2, 5, 10]) + ' m. The bowl is ' + U.randInt(3, 9) + ' cm long on the plan. How long is the real bowl?'; },
      function () { return 'The real snack bar is 12 m wide. Rio draws it at 1 cm : 4 m. How wide is it on the plan?'; }
    ],
    'Views': [
      function () { return 'Rio has the mat plan for the cube model of the bleachers and needs to draw what you see from the front.'; },
      function () { return 'The mat plan shows 3, 1, 2 in the back row and 2, 1, 0 in the front row. How many cubes are in the model?'; }
    ],
    'Pythagorean theorem': [
      function () { return 'A ' + U.pick([13, 17, 25]) + ' m ladder leans against the scoreboard. Its foot is 5 m from the wall. How high does it reach?'; },
      function () { return 'The park is ' + U.pick([30, 60]) + ' m by 40 m. How long is the shortcut from corner to corner?'; }
    ]
  };

  function toolQ(tools) {
    var tool = U.pick(tools);
    var scene = U.pick(SCENES[tool])();
    var opts = U.TOOLS.slice();
    return new U.Q({
      prompt: 'Which tool? Read the question, then pick the tool you’d use. (You don’t need to solve it.)',
      before: '<p class="scene">' + scene + '</p>',
      fields: [{ label: 'Tool', kind: 'choice', options: opts, answer: opts.indexOf(tool),
        mistakes: [{ test: function () { return true; }, msg: 'Look for the key words: ' + U.TOOL_CLUES[tool] + '.' }] }],
      success: U.TOOL_CLUES[tool] + '.',
      hint: '<p>Find the key words in the question, then use the “Which tool?” table:</p><ul>' +
        U.TOOLS.map(function (t) { return '<li><strong>' + t + ':</strong> ' + U.TOOL_CLUES[t] + '</li>'; }).join('') + '</ul>',
      solution: '<p><strong>' + tool + '</strong>: ' + U.TOOL_CLUES[tool] + '.</p>'
    });
  }

  function from(bank, idxs) { return function (nextName) { return U.BANK[bank](U.pick(idxs), nextName); }; }
  function either(a, b) { return function (nextName) { return (Math.random() < 0.5 ? a : b)(nextName); }; }

  var HALFWAY = [
    from('l1', [3, 4, 5]),
    from('l2', [1, 2, 3]),
    from('l3', [2, 3, 4]),
    from('l4', [2, 3, 5]),
    from('l5', [0, 3, 5]),
    function () { return toolQ(['Parallel line angles', 'Polygon angles', 'Tessellation', 'Grid moves', 'Dilation']); }
  ];
  var GRAND = [
    function () { return toolQ(U.TOOLS); },
    from('l1', [3, 4, 5]),
    either(from('l2', [2, 3, 5]), from('l3', [2, 3])),
    either(from('l4', [3, 4]), from('l5', [3, 5])),
    function () { return toolQ(U.TOOLS); },
    either(from('l6', [2, 4]), from('l7', [1, 2])),
    from('l8', [2, 4, 5]),
    from('l9', [1, 3, 4, 5])
  ];

  U.BANK.halfway = function (index, nextName) { return HALFWAY[index](nextName); };
  U.BANK.halfway.questions = HALFWAY.length;
  U.BANK.grand = function (index, nextName) { return GRAND[index](nextName); };
  U.BANK.grand.questions = GRAND.length;
  U.toolQ = toolQ;
})();
