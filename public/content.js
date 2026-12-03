export const lessons = [
  {
    "id": "hello",
    "title": "First signal",
    "topic": "Output",
    "prompt": "Use console.log to print the exact string Ready.",
    "starter": "// Your first signal\n",
    "cases": [],
    "output": [
      "Ready"
    ],
    "hint": "Use console.log with a string.",
    "fn": null
  },
  {
    "id": "variables",
    "title": "Supply inventory",
    "topic": "Variables",
    "prompt": "Create a variable named supplies with value 12 and print it.",
    "starter": "let supplies = 0;\n",
    "cases": [],
    "output": [
      "12"
    ],
    "hint": "Assign 12 with =.",
    "fn": null
  },
  {
    "id": "math",
    "title": "Energy cells",
    "topic": "Arithmetic",
    "prompt": "Print the total for 7 packs containing 6 cells each.",
    "starter": "const packs = 7;\nconst cells = 6;\n",
    "cases": [],
    "output": [
      "42"
    ],
    "hint": "Multiply with *.",
    "fn": null
  },
  {
    "id": "branch",
    "title": "Access gate",
    "topic": "Conditionals",
    "prompt": "Write a function access(level) returning 'open' for level >= 3 and 'locked' otherwise.",
    "starter": "function access(level) {\n  // your code\n}\n",
    "cases": [
      [
        [
          1
        ],
        "locked"
      ],
      [
        [
          3
        ],
        "open"
      ],
      [
        [
          8
        ],
        "open"
      ]
    ],
    "output": null,
    "hint": "Compare level with 3.",
    "fn": "access"
  },
  {
    "id": "loop",
    "title": "Signal sequence",
    "topic": "Loops",
    "prompt": "Write a function sumTo(n) returning the sum from 1 to n, inclusive.",
    "starter": "function sumTo(n) {\n  // your code\n}\n",
    "cases": [
      [
        [
          0
        ],
        0
      ],
      [
        [
          4
        ],
        10
      ],
      [
        [
          9
        ],
        45
      ]
    ],
    "output": null,
    "hint": "Start with zero; add each integer.",
    "fn": "sumTo"
  },
  {
    "id": "arrays",
    "title": "Sensor readings",
    "topic": "Arrays",
    "prompt": "Write a function countHigh(values) that counts numbers greater than 10.",
    "starter": "function countHigh(values) {\n  // your code\n}\n",
    "cases": [
      [
        [
          []
        ],
        0
      ],
      [
        [
          [
            4,
            11,
            12
          ]
        ],
        2
      ],
      [
        [
          [
            10,
            10,
            99
          ]
        ],
        1
      ]
    ],
    "output": null,
    "hint": "Filter then count the result.",
    "fn": "countHigh"
  },
  {
    "id": "strings",
    "title": "Beacon identifier",
    "topic": "Strings",
    "prompt": "Write a function beacon(name) returning 'CQ-' followed by the uppercase name.",
    "starter": "function beacon(name) {\n  // your code\n}\n",
    "cases": [
      [
        [
          "alpha"
        ],
        "CQ-ALPHA"
      ],
      [
        [
          "b7"
        ],
        "CQ-B7"
      ]
    ],
    "output": null,
    "hint": "Use toUpperCase().",
    "fn": "beacon"
  },
  {
    "id": "objects",
    "title": "Crew manifest",
    "topic": "Objects",
    "prompt": "Write a function crewSize(crew) that returns the crew.members array length.",
    "starter": "function crewSize(crew) {\n  // your code\n}\n",
    "cases": [
      [
        [
          {
            "members": []
          }
        ],
        0
      ],
      [
        [
          {
            "members": [
              "A",
              "B"
            ]
          }
        ],
        2
      ]
    ],
    "output": null,
    "hint": "Access members then length.",
    "fn": "crewSize"
  }
];
