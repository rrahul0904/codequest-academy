import {pythonLessons} from "./python-content.js";
export const inputDrills=[
  {
    "id": "stdin-01",
    "chapter": 2,
    "title": "Crew greeting",
    "topic": "Input and output",
    "theory": "input() reads one line of text. Store that text and combine it with a message. Input is always a string until converted.",
    "prompt": "Read a name from standard input and print Welcome, followed by a space and the name, followed by an exclamation mark.",
    "hint": "Use name = input(), then an f-string.",
    "starter": "# Read a name and print a greeting\n",
    "stdinCases": [
      {
        "input": [
          "Rin"
        ],
        "output": [
          "Welcome, Rin!"
        ]
      },
      {
        "input": [
          "Ari Vale"
        ],
        "output": [
          "Welcome, Ari Vale!"
        ]
      }
    ],
    "example": "name = input()\nprint(f'Hello, {name}')",
    "language": "python",
    "kind": "stdin",
    "fn": null,
    "cases": [],
    "output": null
  },
  {
    "id": "stdin-02",
    "chapter": 2,
    "title": "Pack weight",
    "topic": "Numeric input",
    "theory": "Use int(input()) to convert a line of text into an integer. Read each required value separately.",
    "prompt": "Read the number of packs and the integer weight per pack, on separate lines. Print their total weight.",
    "hint": "Multiply the two converted integers.",
    "starter": "# Read two integers\n",
    "stdinCases": [
      {
        "input": [
          "4",
          "6"
        ],
        "output": [
          "24"
        ]
      },
      {
        "input": [
          "0",
          "9"
        ],
        "output": [
          "0"
        ]
      },
      {
        "input": [
          "3",
          "11"
        ],
        "output": [
          "33"
        ]
      }
    ],
    "example": "count = int(input())\nprint(count + 1)",
    "language": "python",
    "kind": "stdin",
    "fn": null,
    "cases": [],
    "output": null
  },
  {
    "id": "stdin-03",
    "chapter": 3,
    "title": "Weather warning",
    "topic": "Input and decisions",
    "theory": "Convert the input before comparing it with a numeric boundary. Branches should cover equality as well as values above and below the boundary.",
    "prompt": "Read an integer wind speed. Print HOLD if it is 30 or greater, otherwise print GO.",
    "hint": "Use if speed >= 30.",
    "starter": "# Read wind speed and decide\n",
    "stdinCases": [
      {
        "input": [
          "29"
        ],
        "output": [
          "GO"
        ]
      },
      {
        "input": [
          "30"
        ],
        "output": [
          "HOLD"
        ]
      },
      {
        "input": [
          "42"
        ],
        "output": [
          "HOLD"
        ]
      }
    ],
    "example": "value = int(input())\nif value >= 10:\n    print('high')\nelse:\n    print('low')",
    "language": "python",
    "kind": "stdin",
    "fn": null,
    "cases": [],
    "output": null
  },
  {
    "id": "stdin-04",
    "chapter": 4,
    "title": "Signal energy",
    "topic": "Input and loops",
    "theory": "Read the number of readings first, then use a loop to read exactly that many values. Accumulate their absolute magnitudes.",
    "prompt": "Read a nonnegative integer n, then n signed integer readings on separate lines. Print the sum of their absolute values.",
    "hint": "Use range(n), abs(), and an accumulator.",
    "starter": "# Read count and then the readings\n",
    "stdinCases": [
      {
        "input": [
          "3",
          "-2",
          "4",
          "-1"
        ],
        "output": [
          "7"
        ]
      },
      {
        "input": [
          "0"
        ],
        "output": [
          "0"
        ]
      },
      {
        "input": [
          "2",
          "0",
          "-5"
        ],
        "output": [
          "5"
        ]
      }
    ],
    "example": "n = int(input())\ntotal = 0\nfor _ in range(n):\n    total += int(input())\nprint(total)",
    "language": "python",
    "kind": "stdin",
    "fn": null,
    "cases": [],
    "output": null
  }
];
export const referenceSheets=[
  {
    "id": "python-foundations",
    "title": "Python field reference: foundations",
    "chapter": 4,
    "sections": [
      [
        "Output and input",
        "print(value) writes a line. input() reads text; int(input()) converts an integer.",
        "name = input()\nprint(f'Hello {name}')"
      ],
      [
        "Variables and numbers",
        "= assigns a value. +, -, *, / calculate; // floors division; % gives the remainder.",
        "packs = 17 // 5\nremaining = 17 % 5"
      ],
      [
        "Conditions",
        "Compare using ==, !=, <, <=, >, >=. Combine conditions using and, or and not.",
        "if score >= 70:\n    print('pass')\nelse:\n    print('retry')"
      ],
      [
        "Loops",
        "range(start, stop) excludes stop. while repeats while its condition is true.",
        "for i in range(1, 4):\n    print(i)\nwhile count > 0:\n    count -= 1"
      ],
      [
        "Debugging checklist",
        "Check indentation, quotes, input conversion and boundary cases. Use small inputs with known outputs.",
        "assert 17 % 5 == 2"
      ]
    ]
  },
  {
    "id": "python-toolkit",
    "title": "Python field reference: reusable programs",
    "chapter": 8,
    "sections": [
      [
        "Lists",
        "Index from zero. Negative indexes count from the end. append mutates; sorted creates a new list.",
        "items = [3, 1, 2]\nprint(sorted(items))"
      ],
      [
        "Functions",
        "Parameters receive arguments. return sends a value to the caller, unlike print.",
        "def area(w, h):\n    return w * h"
      ],
      [
        "Classes",
        "__init__ initializes each instance. self refers to the current object.",
        "class Meter:\n    def __init__(self, value):\n        self.value = value"
      ],
      [
        "Modules",
        "Import reusable tools. Use json for structured text and math for numeric functions.",
        "import math\nprint(math.isqrt(10))"
      ],
      [
        "Validation",
        "Test empty collections, negative numbers and boundary values where applicable.",
        "assert area(2, 3) == 6"
      ]
    ]
  }
];
export function sheetUnlocked(sheet,completed){const done=new Set(completed);return pythonLessons.filter(l=>l.chapter<=sheet.chapter).every(l=>done.has(l.id))}
export function sheetText(sheet){return sheet.title+"\n"+"=".repeat(sheet.title.length)+"\n\n"+sheet.sections.map(([title,body,example])=>title+"\n"+body+"\n\n"+example).join("\n\n")+"\n"}
