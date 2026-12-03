export const extraJs=[
  {
    "id": "js-09",
    "topic": "Variables",
    "title": "Convert distance",
    "prompt": "Return kilometers multiplied by 1000.",
    "hint": "Multiply by 1000.",
    "theory": "Multiply by 1000.",
    "language": "javascript",
    "fn": "kmToMeters",
    "starter": "function kmToMeters(km) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          1.2
        ],
        1200
      ],
      [
        [
          0
        ],
        0
      ],
      [
        [
          3
        ],
        3000
      ]
    ],
    "output": null
  },
  {
    "id": "js-10",
    "topic": "Variables",
    "title": "Remainder",
    "prompt": "Return the remaining items after grouping by size.",
    "hint": "Use %.",
    "theory": "Use %.",
    "language": "javascript",
    "fn": "leftover",
    "starter": "function leftover(total,size) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          17,
          5
        ],
        2
      ],
      [
        [
          10,
          5
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "js-11",
    "topic": "Variables",
    "title": "Numeric text",
    "prompt": "Convert numeric text to a number then add n.",
    "hint": "Use Number(text).",
    "theory": "Use Number(text).",
    "language": "javascript",
    "fn": "addText",
    "starter": "function addText(text,n) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          "5",
          2
        ],
        7
      ],
      [
        [
          "-3",
          1
        ],
        -2
      ]
    ],
    "output": null
  },
  {
    "id": "js-12",
    "topic": "Conditions",
    "title": "Temperature band",
    "prompt": "Return cold for n<=0, hot for n>=30, otherwise mild.",
    "hint": "Use conditional branches.",
    "theory": "Use conditional branches.",
    "language": "javascript",
    "fn": "band",
    "starter": "function band(n) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          0
        ],
        "cold"
      ],
      [
        [
          30
        ],
        "hot"
      ],
      [
        [
          12
        ],
        "mild"
      ]
    ],
    "output": null
  },
  {
    "id": "js-13",
    "topic": "Conditions",
    "title": "Range",
    "prompt": "Return whether n is in the inclusive interval.",
    "hint": "Combine >= and <=.",
    "theory": "Combine >= and <=.",
    "language": "javascript",
    "fn": "inside",
    "starter": "function inside(n,lo,hi) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          2,
          2,
          5
        ],
        true
      ],
      [
        [
          6,
          2,
          5
        ],
        false
      ]
    ],
    "output": null
  },
  {
    "id": "js-14",
    "topic": "Conditions",
    "title": "Permission",
    "prompt": "Return true only if active and role is admin or editor.",
    "hint": "Use && and ||.",
    "theory": "Use && and ||.",
    "language": "javascript",
    "fn": "allowed",
    "starter": "function allowed(active,role) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          true,
          "editor"
        ],
        true
      ],
      [
        [
          false,
          "admin"
        ],
        false
      ],
      [
        [
          true,
          "reader"
        ],
        false
      ]
    ],
    "output": null
  },
  {
    "id": "js-15",
    "topic": "Loops",
    "title": "Countdown",
    "prompt": "Return [n,...,1], empty for zero.",
    "hint": "Decrement the loop variable.",
    "theory": "Decrement the loop variable.",
    "language": "javascript",
    "fn": "countdown",
    "starter": "function countdown(n) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          3
        ],
        [
          3,
          2,
          1
        ]
      ],
      [
        [
          0
        ],
        []
      ]
    ],
    "output": null
  },
  {
    "id": "js-16",
    "topic": "Loops",
    "title": "Even sum",
    "prompt": "Sum even integers from 1 to n inclusive.",
    "hint": "Increment by two.",
    "theory": "Increment by two.",
    "language": "javascript",
    "fn": "evenSum",
    "starter": "function evenSum(n) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          6
        ],
        12
      ],
      [
        [
          1
        ],
        0
      ],
      [
        [
          9
        ],
        20
      ]
    ],
    "output": null
  },
  {
    "id": "js-17",
    "topic": "Loops",
    "title": "Find first",
    "prompt": "Return first value greater than limit, or null.",
    "hint": "Return immediately on match.",
    "theory": "Return immediately on match.",
    "language": "javascript",
    "fn": "findFirst",
    "starter": "function findFirst(values,limit) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            2,
            8,
            9
          ],
          5
        ],
        8
      ],
      [
        [
          [
            1,
            2
          ],
          4
        ],
        null
      ]
    ],
    "output": null
  },
  {
    "id": "js-18",
    "topic": "Arrays",
    "title": "Map values",
    "prompt": "Return a new array of values doubled.",
    "hint": "Use map.",
    "theory": "Use map.",
    "language": "javascript",
    "fn": "doubles",
    "starter": "function doubles(values) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            1,
            2,
            3
          ]
        ],
        [
          2,
          4,
          6
        ]
      ],
      [
        [
          []
        ],
        []
      ]
    ],
    "output": null
  },
  {
    "id": "js-19",
    "topic": "Arrays",
    "title": "Filter names",
    "prompt": "Return names of length at most 3.",
    "hint": "Use filter.",
    "theory": "Use filter.",
    "language": "javascript",
    "fn": "shortNames",
    "starter": "function shortNames(names) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            "Ana",
            "River",
            "Bo"
          ]
        ],
        [
          "Ana",
          "Bo"
        ]
      ],
      [
        [
          []
        ],
        []
      ]
    ],
    "output": null
  },
  {
    "id": "js-20",
    "topic": "Arrays",
    "title": "Total",
    "prompt": "Return the sum of numbers, including empty arrays.",
    "hint": "Use reduce with initial 0.",
    "theory": "Use reduce with initial 0.",
    "language": "javascript",
    "fn": "total",
    "starter": "function total(values) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            1,
            3,
            -2
          ]
        ],
        2
      ],
      [
        [
          []
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "js-21",
    "topic": "Arrays",
    "title": "Unique",
    "prompt": "Return distinct values in first-appearance order.",
    "hint": "Use Set.",
    "theory": "Use Set.",
    "language": "javascript",
    "fn": "unique",
    "starter": "function unique(values) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            1,
            2,
            1
          ]
        ],
        [
          1,
          2
        ]
      ],
      [
        [
          []
        ],
        []
      ]
    ],
    "output": null
  },
  {
    "id": "js-22",
    "topic": "Strings",
    "title": "Trim and lower",
    "prompt": "Remove surrounding whitespace and lowercase.",
    "hint": "Chain trim and toLowerCase.",
    "theory": "Chain trim and toLowerCase.",
    "language": "javascript",
    "fn": "normalize",
    "starter": "function normalize(text) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          "  HELLO "
        ],
        "hello"
      ],
      [
        [
          " "
        ],
        ""
      ]
    ],
    "output": null
  },
  {
    "id": "js-23",
    "topic": "Strings",
    "title": "Initials",
    "prompt": "Return uppercase first characters of two nonempty names.",
    "hint": "Index the strings.",
    "theory": "Index the strings.",
    "language": "javascript",
    "fn": "initials",
    "starter": "function initials(first,last) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          "River",
          "Vale"
        ],
        "RV"
      ],
      [
        [
          "a",
          "b"
        ],
        "AB"
      ]
    ],
    "output": null
  },
  {
    "id": "js-24",
    "topic": "Strings",
    "title": "Slug",
    "prompt": "Trim, lowercase and replace runs of whitespace with a hyphen.",
    "hint": "Use replace with a regular expression.",
    "theory": "Use replace with a regular expression.",
    "language": "javascript",
    "fn": "slug",
    "starter": "function slug(text) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          "  North  Trail "
        ],
        "north-trail"
      ],
      [
        [
          "X"
        ],
        "x"
      ]
    ],
    "output": null
  },
  {
    "id": "js-25",
    "topic": "Functions",
    "title": "Price",
    "prompt": "Return quantity times unit price after fractional discount; default zero.",
    "hint": "Use a default parameter.",
    "theory": "Use a default parameter.",
    "language": "javascript",
    "fn": "price",
    "starter": "function price(qty,unit,discount=0) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          3,
          4
        ],
        12
      ],
      [
        [
          2,
          10,
          0.25
        ],
        15
      ]
    ],
    "output": null
  },
  {
    "id": "js-26",
    "topic": "Functions",
    "title": "Clamp",
    "prompt": "Restrict n to the inclusive bounds.",
    "hint": "Use Math.min and Math.max.",
    "theory": "Use Math.min and Math.max.",
    "language": "javascript",
    "fn": "clamp",
    "starter": "function clamp(n,min,max) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          -2,
          0,
          5
        ],
        0
      ],
      [
        [
          8,
          0,
          5
        ],
        5
      ],
      [
        [
          2,
          0,
          5
        ],
        2
      ]
    ],
    "output": null
  },
  {
    "id": "js-27",
    "topic": "Functions",
    "title": "Apply rule",
    "prompt": "Define a local helper double and apply twice to n.",
    "hint": "A function can call another function.",
    "theory": "A function can call another function.",
    "language": "javascript",
    "fn": "applyTwice",
    "starter": "function applyTwice(n) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          3
        ],
        12
      ],
      [
        [
          0
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "js-28",
    "topic": "Objects",
    "title": "Inventory total",
    "prompt": "Return total qty from objects with qty fields.",
    "hint": "Read each property.",
    "theory": "Read each property.",
    "language": "javascript",
    "fn": "inventory",
    "starter": "function inventory(items) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            {
              "qty": 2
            },
            {
              "qty": 5
            }
          ]
        ],
        7
      ],
      [
        [
          []
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "js-29",
    "topic": "Objects",
    "title": "Profile label",
    "prompt": "Return name and role separated by colon and space.",
    "hint": "Use destructuring or property access.",
    "theory": "Use destructuring or property access.",
    "language": "javascript",
    "fn": "profile",
    "starter": "function profile(user) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          {
            "name": "Rin",
            "role": "Scout"
          }
        ],
        "Rin: Scout"
      ]
    ],
    "output": null
  },
  {
    "id": "js-30",
    "topic": "Objects",
    "title": "Counter class",
    "prompt": "Define class Counter with increment method. Return count after steps increments.",
    "hint": "Use this in the class.",
    "theory": "Use this in the class.",
    "language": "javascript",
    "fn": "count",
    "starter": "function count(start,steps) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          5,
          3
        ],
        8
      ],
      [
        [
          0,
          0
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "js-31",
    "topic": "Objects",
    "title": "JSON settings",
    "prompt": "Parse JSON and return enabled.",
    "hint": "Use JSON.parse.",
    "theory": "Use JSON.parse.",
    "language": "javascript",
    "fn": "parseEnabled",
    "starter": "function parseEnabled(text) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          "{\"enabled\":true}"
        ],
        true
      ],
      [
        [
          "{\"enabled\":false}"
        ],
        false
      ]
    ],
    "output": null
  },
  {
    "id": "js-32",
    "topic": "Functions",
    "title": "Final score",
    "prompt": "Return total: +3 win, -1 loss, zero otherwise.",
    "hint": "Map each event to score and sum.",
    "theory": "Map each event to score and sum.",
    "language": "javascript",
    "fn": "score",
    "starter": "function score(events) {\n  // your solution\n}\n",
    "cases": [
      [
        [
          [
            "win",
            "loss",
            "win"
          ]
        ],
        5
      ],
      [
        [
          []
        ],
        0
      ]
    ],
    "output": null
  }
];
