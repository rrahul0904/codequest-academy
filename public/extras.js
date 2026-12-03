import {pythonLessons} from "./python-content.js";
export const articles=[
  {
    "id": "field-1",
    "chapter": 1,
    "title": "Terminal output",
    "body": "A program's output is the first feedback loop. print accepts multiple values separated by commas and writes a line to stdout. Quoting matters: a quoted name is literal text, while an unquoted name is a variable.",
    "example": "print('Signal', 3)\nprint('North', end=' / ')\nprint('South')",
    "mistake": "For a missing quote, check the opening and closing delimiter. A variable name is not a string unless it is quoted."
  },
  {
    "id": "field-2",
    "chapter": 2,
    "title": "Numbers and types",
    "body": "Integers represent whole numbers; floats approximate decimal numbers. Conversion with int or float lets you work with numeric text. Division / produces a float, while // gives floor division. The remainder operator % can check divisibility.",
    "example": "text = '18'\nitems = int(text)\nprint(items // 5, items % 5)",
    "mistake": "A numeric string plus an integer raises a type error. Convert the string first. Avoid exact floating-point equality when rounding is not guaranteed."
  },
  {
    "id": "field-3",
    "chapter": 3,
    "title": "Decision rules",
    "body": "Conditions evaluate to Boolean values. In a chain of if, elif and else, the first matching branch executes. Put the most restrictive condition first when ranges overlap.",
    "example": "score = 82\nif score >= 90:\n    print('gold')\nelif score >= 70:\n    print('silver')\nelse:\n    print('bronze')",
    "mistake": "Use == for comparison, not =. Check threshold cases such as 69, 70 and 90."
  },
  {
    "id": "field-4",
    "chapter": 4,
    "title": "Loop patterns",
    "body": "A for loop traverses an iterable. A while loop repeats while a condition is true. Use an accumulator for totals and a counter for event counts. range excludes its stop value.",
    "example": "total = 0\nfor n in range(1, 5):\n    total += n\nprint(total)",
    "mistake": "A while loop must eventually change its condition. Test zero iterations and a single iteration."
  },
  {
    "id": "field-5",
    "chapter": 5,
    "title": "Working with collections",
    "body": "Lists hold ordered values and can be indexed, sliced, filtered and sorted. A list comprehension builds a new list; sorted returns a new list rather than sorting in place.",
    "example": "readings = [4, 12, 7, 15]\nvalid = [v for v in readings if v >= 10]\nprint(sorted(valid))",
    "mistake": "Handle empty lists before accessing the first or last element. Avoid mutating an input list if the task requests a new result."
  },
  {
    "id": "field-6",
    "chapter": 6,
    "title": "Function contracts",
    "body": "A function has a name, parameters and a return value. Separate input/output from calculation so functions can be reused and tested. A function that prints is not necessarily returning a value.",
    "example": "def cost(qty, unit):\n    return qty * unit\n\nprint(cost(3, 8))",
    "mistake": "If a test receives None, check that every relevant control path returns a result."
  },
  {
    "id": "field-7",
    "chapter": 7,
    "title": "Objects and state",
    "body": "Classes describe objects with attributes and methods. Initialize per-instance state in __init__, using self. Methods may change that instance's state or compute a result from it.",
    "example": "class Meter:\n    def __init__(self):\n        self.value = 0\n    def add(self, n):\n        self.value += n\nm = Meter()\nm.add(4)\nprint(m.value)",
    "mistake": "Do not store mutable state as a class attribute if each object needs its own independent list."
  },
  {
    "id": "field-8",
    "chapter": 8,
    "title": "Standard library tools",
    "body": "Imports let programs reuse tested utilities for math, dates, statistics and structured data. Select the smallest tool that solves a problem. Read function inputs and outputs before using it.",
    "example": "from statistics import median\nimport json\nprint(median([9, 1, 3]))\nprint(json.loads('{\"mode\":\"eco\"}')['mode'])",
    "mistake": "Import the module or name before calling it. JSON booleans and null differ in spelling from Python values."
  }
];
export const challenges=[
  {
    "id": "challenge-01",
    "chapter": 1,
    "title": "Beacon message",
    "prompt": "Print exactly Beacon online.",
    "hint": "print('Beacon online')",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 1 challenge",
    "kind": "challenge",
    "fn": null,
    "starter": "# Write your program\n",
    "cases": [],
    "output": [
      "Beacon online"
    ]
  },
  {
    "id": "challenge-02",
    "chapter": 1,
    "title": "Two-part signal",
    "prompt": "Print Start and End on separate lines.",
    "hint": "print('Start')",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 1 challenge",
    "kind": "challenge",
    "fn": null,
    "starter": "# Write your program\n",
    "cases": [],
    "output": [
      "Start",
      "End"
    ]
  },
  {
    "id": "challenge-03",
    "chapter": 2,
    "title": "Trip cost",
    "prompt": "Return distance multiplied by rate.",
    "hint": "Multiply the two parameters.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 2 challenge",
    "kind": "challenge",
    "fn": "trip_cost",
    "starter": "def trip_cost(distance, rate):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          10,
          2
        ],
        20
      ],
      [
        [
          3,
          2.5
        ],
        7.5
      ],
      [
        [
          0,
          4
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-04",
    "chapter": 2,
    "title": "Minutes and seconds",
    "prompt": "Return [whole minutes, remaining seconds] for nonnegative seconds.",
    "hint": "Use // and %.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 2 challenge",
    "kind": "challenge",
    "fn": "split_time",
    "starter": "def split_time(seconds):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          125
        ],
        [
          2,
          5
        ]
      ],
      [
        [
          60
        ],
        [
          1,
          0
        ]
      ],
      [
        [
          0
        ],
        [
          0,
          0
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-05",
    "chapter": 3,
    "title": "Temperature alert",
    "prompt": "Return 'hot' for n >= 30, 'cold' for n <= 0, otherwise 'normal'.",
    "hint": "Test the boundary cases.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 3 challenge",
    "kind": "challenge",
    "fn": "alert",
    "starter": "def alert(n):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          30
        ],
        "hot"
      ],
      [
        [
          0
        ],
        "cold"
      ],
      [
        [
          20
        ],
        "normal"
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-06",
    "chapter": 3,
    "title": "Badge permission",
    "prompt": "Return true when either admin or member is true.",
    "hint": "Use or.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 3 challenge",
    "kind": "challenge",
    "fn": "permitted",
    "starter": "def permitted(admin, member):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          true,
          false
        ],
        true
      ],
      [
        [
          false,
          true
        ],
        true
      ],
      [
        [
          false,
          false
        ],
        false
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-07",
    "chapter": 4,
    "title": "Square sequence",
    "prompt": "Return squares of integers 1 through n.",
    "hint": "Use range(1,n+1).",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 4 challenge",
    "kind": "challenge",
    "fn": "squares",
    "starter": "def squares(n):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          3
        ],
        [
          1,
          4,
          9
        ]
      ],
      [
        [
          0
        ],
        []
      ],
      [
        [
          1
        ],
        [
          1
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-08",
    "chapter": 4,
    "title": "Positive total",
    "prompt": "Sum only positive values in a list.",
    "hint": "Use an if inside a loop.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 4 challenge",
    "kind": "challenge",
    "fn": "positive_total",
    "starter": "def positive_total(values):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          [
            1,
            -2,
            3
          ]
        ],
        4
      ],
      [
        [
          [
            -1,
            0
          ]
        ],
        0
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
    "id": "challenge-09",
    "chapter": 5,
    "title": "Unique labels",
    "prompt": "Return distinct labels in first-appearance order.",
    "hint": "Append only unseen labels.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 5 challenge",
    "kind": "challenge",
    "fn": "unique",
    "starter": "def unique(labels):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          [
            "a",
            "b",
            "a"
          ]
        ],
        [
          "a",
          "b"
        ]
      ],
      [
        [
          []
        ],
        []
      ],
      [
        [
          [
            "x",
            "x"
          ]
        ],
        [
          "x"
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-10",
    "chapter": 5,
    "title": "Reversed list",
    "prompt": "Return a reversed copy of values.",
    "hint": "A slice with step -1 reverses a list.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 5 challenge",
    "kind": "challenge",
    "fn": "reverse",
    "starter": "def reverse(values):\n    # Your solution\n    pass\n",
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
          3,
          2,
          1
        ]
      ],
      [
        [
          []
        ],
        []
      ],
      [
        [
          [
            "x"
          ]
        ],
        [
          "x"
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-11",
    "chapter": 6,
    "title": "Label maker",
    "prompt": "Return prefix and name separated by a hyphen, with both uppercased.",
    "hint": "Join strings and use upper().",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 6 challenge",
    "kind": "challenge",
    "fn": "label",
    "starter": "def label(prefix, name):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          "cq",
          "rin"
        ],
        "CQ-RIN"
      ],
      [
        [
          "a",
          "b"
        ],
        "A-B"
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-12",
    "chapter": 6,
    "title": "Tax calculation",
    "prompt": "Return price including rate as a fraction, rounded to two decimals.",
    "hint": "Multiply by 1+rate.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 6 challenge",
    "kind": "challenge",
    "fn": "with_tax",
    "starter": "def with_tax(price, rate):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          100,
          0.07
        ],
        107
      ],
      [
        [
          20,
          0
        ],
        20
      ],
      [
        [
          7.25,
          0.05
        ],
        7.61
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-13",
    "chapter": 7,
    "title": "Meter readings",
    "prompt": "Define a class Meter with value and add(n), then use it in solve(start,additions) to return the final value.",
    "hint": "Initialize self.value, then loop through additions.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 7 challenge",
    "kind": "challenge",
    "fn": "solve",
    "starter": "def solve(start, additions):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          2,
          [
            3,
            4
          ]
        ],
        9
      ],
      [
        [
          0,
          []
        ],
        0
      ],
      [
        [
          5,
          [
            -2
          ]
        ],
        3
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-14",
    "chapter": 7,
    "title": "Catalog object",
    "prompt": "Define a class Catalog storing names in an instance list, with add(name). In solve(names) add every name and return the count.",
    "hint": "Use self.names and len().",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 7 challenge",
    "kind": "challenge",
    "fn": "solve",
    "starter": "def solve(names):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          [
            "a",
            "b"
          ]
        ],
        2
      ],
      [
        [
          []
        ],
        0
      ],
      [
        [
          [
            "a"
          ]
        ],
        1
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-15",
    "chapter": 8,
    "title": "Round-up packs",
    "prompt": "Use math.ceil to return packs required for n items at capacity.",
    "hint": "Divide and round up.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 8 challenge",
    "kind": "challenge",
    "fn": "packs",
    "starter": "def packs(n,capacity):\n    # Your solution\n    pass\n",
    "cases": [
      [
        [
          11,
          5
        ],
        3
      ],
      [
        [
          10,
          5
        ],
        2
      ],
      [
        [
          0,
          5
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "challenge-16",
    "chapter": 8,
    "title": "Read a settings file",
    "prompt": "Parse JSON text and return the enabled field.",
    "hint": "Use json.loads.",
    "theory": "Apply the chapter's concepts to a new problem.",
    "language": "python",
    "topic": "Chapter 8 challenge",
    "kind": "challenge",
    "fn": "enabled",
    "starter": "def enabled(text):\n    # Your solution\n    pass\n",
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
  }
];
export function chapterUnlocked(chapter,completed){return pythonLessons.filter(l=>l.chapter===chapter).every(l=>completed.includes(l.id))}
