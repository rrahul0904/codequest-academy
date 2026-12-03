export const pythonLessons=[
  {
    "id": "py-01",
    "chapter": 1,
    "language": "python",
    "title": "Greeting",
    "topic": "First programs",
    "prompt": "Print the exact text: Welcome, explorer!",
    "theory": "print takes a value and sends its text representation to the terminal.",
    "example": "print('Hello')",
    "starter": "# Write your greeting\n",
    "hint": "print takes a value and sends its text representation to the terminal.",
    "fn": null,
    "cases": [],
    "output": [
      "Welcome, explorer!"
    ]
  },
  {
    "id": "py-02",
    "chapter": 1,
    "language": "python",
    "title": "Two lines",
    "topic": "First programs",
    "prompt": "Print North on one line and South on the next.",
    "theory": "Each print call ends with a newline unless end is changed.",
    "example": "print('One')\nprint('Two')",
    "starter": "# Print two lines\n",
    "hint": "Each print call ends with a newline unless end is changed.",
    "fn": null,
    "cases": [],
    "output": [
      "North",
      "South"
    ]
  },
  {
    "id": "py-03",
    "chapter": 1,
    "language": "python",
    "title": "Text banner",
    "topic": "First programs",
    "prompt": "Print a row of five asterisks, a row containing * A *, and another row of five asterisks.",
    "theory": "Strings can represent simple terminal drawings.",
    "example": "print('===')",
    "starter": "# Draw a banner\n",
    "hint": "Strings can represent simple terminal drawings.",
    "fn": null,
    "cases": [],
    "output": [
      "*****",
      "* A *",
      "*****"
    ]
  },
  {
    "id": "py-04",
    "chapter": 1,
    "language": "python",
    "title": "Escaped quotes",
    "topic": "First programs",
    "prompt": "Print exactly: She said \"Go!\"",
    "theory": "Use single quotes around text that contains double quotes.",
    "example": "print('He said \"Hi\"')",
    "starter": "# Print a quotation\n",
    "hint": "Use single quotes around text that contains double quotes.",
    "fn": null,
    "cases": [],
    "output": [
      "She said \"Go!\""
    ]
  },
  {
    "id": "py-05",
    "chapter": 1,
    "language": "python",
    "title": "Formatted message",
    "topic": "First programs",
    "prompt": "Set name to 'River' and print 'Hello, River!' using an f-string.",
    "theory": "An f-string evaluates expressions inside braces.",
    "example": "city = 'Oslo'\nprint(f'Visit {city}')",
    "starter": "name = 'River'\n# Format your message\n",
    "hint": "An f-string evaluates expressions inside braces.",
    "fn": null,
    "cases": [],
    "output": [
      "Hello, River!"
    ]
  },
  {
    "id": "py-06",
    "chapter": 2,
    "language": "python",
    "title": "Supply total",
    "topic": "Variables and arithmetic",
    "prompt": "Return packs multiplied by items_per_pack.",
    "theory": "Multiplication combines quantities into a total.",
    "example": "3 * 4",
    "starter": "def total(packs, items_per_pack):\n    # Write your solution\n    pass\n",
    "hint": "Multiplication combines quantities into a total. Try the example above.",
    "fn": "total",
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
          0,
          9
        ],
        0
      ],
      [
        [
          7,
          6
        ],
        42
      ]
    ],
    "output": null
  },
  {
    "id": "py-07",
    "chapter": 2,
    "language": "python",
    "title": "Temperature conversion",
    "topic": "Variables and arithmetic",
    "prompt": "Return the Celsius value for a Fahrenheit temperature.",
    "theory": "Subtract the offset before applying the scale.",
    "example": "(68 - 32) * 5 / 9",
    "starter": "def celsius(fahrenheit):\n    # Write your solution\n    pass\n",
    "hint": "Subtract the offset before applying the scale. Try the example above.",
    "fn": "celsius",
    "cases": [
      [
        [
          32
        ],
        0
      ],
      [
        [
          212
        ],
        100
      ],
      [
        [
          -40
        ],
        -40
      ]
    ],
    "output": null
  },
  {
    "id": "py-08",
    "chapter": 2,
    "language": "python",
    "title": "Area calculator",
    "topic": "Variables and arithmetic",
    "prompt": "Return length multiplied by width.",
    "theory": "A rectangular area is the product of its dimensions.",
    "example": "4 * 2.5",
    "starter": "def area(length, width):\n    # Write your solution\n    pass\n",
    "hint": "A rectangular area is the product of its dimensions. Try the example above.",
    "fn": "area",
    "cases": [
      [
        [
          4,
          3
        ],
        12
      ],
      [
        [
          2.5,
          4
        ],
        10
      ],
      [
        [
          0,
          9
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "py-09",
    "chapter": 2,
    "language": "python",
    "title": "Whole and remaining",
    "topic": "Variables and arithmetic",
    "prompt": "Return a list with the number of full boxes and remaining items.",
    "theory": "Floor division gives the quotient; modulo gives the remainder.",
    "example": "17 // 5, 17 % 5",
    "starter": "def boxes(items, capacity):\n    # Write your solution\n    pass\n",
    "hint": "Floor division gives the quotient; modulo gives the remainder. Try the example above.",
    "fn": "boxes",
    "cases": [
      [
        [
          17,
          5
        ],
        [
          3,
          2
        ]
      ],
      [
        [
          12,
          4
        ],
        [
          3,
          0
        ]
      ],
      [
        [
          2,
          5
        ],
        [
          0,
          2
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "py-10",
    "chapter": 2,
    "language": "python",
    "title": "Convert numeric text",
    "topic": "Variables and arithmetic",
    "prompt": "Return the integer represented by text plus an adjustment.",
    "theory": "int converts numeric text into an integer.",
    "example": "int('12') + 3",
    "starter": "def adjust(text, amount):\n    # Write your solution\n    pass\n",
    "hint": "int converts numeric text into an integer. Try the example above.",
    "fn": "adjust",
    "cases": [
      [
        [
          "12",
          3
        ],
        15
      ],
      [
        [
          "-4",
          2
        ],
        -2
      ],
      [
        [
          "0",
          0
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "py-11",
    "chapter": 3,
    "language": "python",
    "title": "Access level",
    "topic": "Decisions",
    "prompt": "Return 'allowed' when level is at least 4, otherwise 'denied'.",
    "theory": "An if statement chooses a path according to a condition.",
    "example": "if 5 > 2:\n    print('yes')",
    "starter": "def access(level):\n    # Write your solution\n    pass\n",
    "hint": "An if statement chooses a path according to a condition. Try the example above.",
    "fn": "access",
    "cases": [
      [
        [
          3
        ],
        "denied"
      ],
      [
        [
          4
        ],
        "allowed"
      ],
      [
        [
          9
        ],
        "allowed"
      ]
    ],
    "output": null
  },
  {
    "id": "py-12",
    "chapter": 3,
    "language": "python",
    "title": "Even or odd",
    "topic": "Decisions",
    "prompt": "Return 'even' when n is divisible by two; otherwise 'odd'.",
    "theory": "Modulo checks divisibility by computing a remainder.",
    "example": "8 % 2 == 0",
    "starter": "def parity(n):\n    # Write your solution\n    pass\n",
    "hint": "Modulo checks divisibility by computing a remainder. Try the example above.",
    "fn": "parity",
    "cases": [
      [
        [
          0
        ],
        "even"
      ],
      [
        [
          7
        ],
        "odd"
      ],
      [
        [
          -4
        ],
        "even"
      ]
    ],
    "output": null
  },
  {
    "id": "py-13",
    "chapter": 3,
    "language": "python",
    "title": "Score band",
    "topic": "Decisions",
    "prompt": "Return 'gold' for scores >= 90, 'silver' for scores >= 70, otherwise 'bronze'.",
    "theory": "Check the highest threshold first.",
    "example": "if 95 >= 90:\n    print('gold')",
    "starter": "def band(score):\n    # Write your solution\n    pass\n",
    "hint": "Check the highest threshold first. Try the example above.",
    "fn": "band",
    "cases": [
      [
        [
          90
        ],
        "gold"
      ],
      [
        [
          89
        ],
        "silver"
      ],
      [
        [
          70
        ],
        "silver"
      ],
      [
        [
          69
        ],
        "bronze"
      ]
    ],
    "output": null
  },
  {
    "id": "py-14",
    "chapter": 3,
    "language": "python",
    "title": "Range check",
    "topic": "Decisions",
    "prompt": "Return true when value is between low and high, inclusive.",
    "theory": "Python supports chained comparisons.",
    "example": "1 <= 4 <= 8",
    "starter": "def within(value, low, high):\n    # Write your solution\n    pass\n",
    "hint": "Python supports chained comparisons. Try the example above.",
    "fn": "within",
    "cases": [
      [
        [
          1,
          1,
          5
        ],
        true
      ],
      [
        [
          5,
          1,
          5
        ],
        true
      ],
      [
        [
          6,
          1,
          5
        ],
        false
      ]
    ],
    "output": null
  },
  {
    "id": "py-15",
    "chapter": 3,
    "language": "python",
    "title": "Membership gate",
    "topic": "Decisions",
    "prompt": "Return true only when both active and verified are true.",
    "theory": "and requires both operands to be truthy.",
    "example": "True and False",
    "starter": "def eligible(active, verified):\n    # Write your solution\n    pass\n",
    "hint": "and requires both operands to be truthy. Try the example above.",
    "fn": "eligible",
    "cases": [
      [
        [
          true,
          true
        ],
        true
      ],
      [
        [
          true,
          false
        ],
        false
      ],
      [
        [
          false,
          true
        ],
        false
      ]
    ],
    "output": null
  },
  {
    "id": "py-16",
    "chapter": 3,
    "language": "python",
    "title": "Shipping fee",
    "topic": "Decisions",
    "prompt": "Return 0 for members or orders of at least 50; otherwise return 7.",
    "theory": "or succeeds when at least one condition is true.",
    "example": "True or False",
    "starter": "def shipping(amount, member):\n    # Write your solution\n    pass\n",
    "hint": "or succeeds when at least one condition is true. Try the example above.",
    "fn": "shipping",
    "cases": [
      [
        [
          49,
          false
        ],
        7
      ],
      [
        [
          50,
          false
        ],
        0
      ],
      [
        [
          10,
          true
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "py-17",
    "chapter": 4,
    "language": "python",
    "title": "Counting up",
    "topic": "Repetition",
    "prompt": "Return a list containing integers 1 through n, inclusive.",
    "theory": "range excludes its stop value.",
    "example": "list(range(1, 4))",
    "starter": "def count_up(n):\n    # Write your solution\n    pass\n",
    "hint": "range excludes its stop value. Try the example above.",
    "fn": "count_up",
    "cases": [
      [
        [
          0
        ],
        []
      ],
      [
        [
          3
        ],
        [
          1,
          2,
          3
        ]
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
    "id": "py-18",
    "chapter": 4,
    "language": "python",
    "title": "Countdown",
    "topic": "Repetition",
    "prompt": "Return a list from n down to 1.",
    "theory": "A negative step makes range count backwards.",
    "example": "list(range(3, 0, -1))",
    "starter": "def countdown(n):\n    # Write your solution\n    pass\n",
    "hint": "A negative step makes range count backwards. Try the example above.",
    "fn": "countdown",
    "cases": [
      [
        [
          4
        ],
        [
          4,
          3,
          2,
          1
        ]
      ],
      [
        [
          1
        ],
        [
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
    "id": "py-19",
    "chapter": 4,
    "language": "python",
    "title": "Accumulated energy",
    "topic": "Repetition",
    "prompt": "Return the sum of integers from 1 through n.",
    "theory": "An accumulator retains the running total.",
    "example": "total = 0\nfor x in range(3):\n    total += x",
    "starter": "def sum_up(n):\n    # Write your solution\n    pass\n",
    "hint": "An accumulator retains the running total. Try the example above.",
    "fn": "sum_up",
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
          8
        ],
        36
      ]
    ],
    "output": null
  },
  {
    "id": "py-20",
    "chapter": 4,
    "language": "python",
    "title": "Repeated doubling",
    "topic": "Repetition",
    "prompt": "Starting from 1, double a value steps times and return it.",
    "theory": "A while loop repeats as long as its condition holds.",
    "example": "i = 0\nwhile i < 3:\n    i += 1",
    "starter": "def double_steps(steps):\n    # Write your solution\n    pass\n",
    "hint": "A while loop repeats as long as its condition holds. Try the example above.",
    "fn": "double_steps",
    "cases": [
      [
        [
          0
        ],
        1
      ],
      [
        [
          3
        ],
        8
      ],
      [
        [
          5
        ],
        32
      ]
    ],
    "output": null
  },
  {
    "id": "py-21",
    "chapter": 4,
    "language": "python",
    "title": "Multiples of three",
    "topic": "Repetition",
    "prompt": "Return the positive multiples of three no greater than n.",
    "theory": "Use a range with a step of three.",
    "example": "list(range(3, 10, 3))",
    "starter": "def multiples(n):\n    # Write your solution\n    pass\n",
    "hint": "Use a range with a step of three. Try the example above.",
    "fn": "multiples",
    "cases": [
      [
        [
          2
        ],
        []
      ],
      [
        [
          9
        ],
        [
          3,
          6,
          9
        ]
      ],
      [
        [
          10
        ],
        [
          3,
          6,
          9
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "py-22",
    "chapter": 5,
    "language": "python",
    "title": "First reading",
    "topic": "Collections",
    "prompt": "Return the first element of a nonempty list.",
    "theory": "Indexing starts at zero.",
    "example": "['a', 'b'][0]",
    "starter": "def first(values):\n    # Write your solution\n    pass\n",
    "hint": "Indexing starts at zero. Try the example above.",
    "fn": "first",
    "cases": [
      [
        [
          [
            9,
            3
          ]
        ],
        9
      ],
      [
        [
          [
            "x"
          ]
        ],
        "x"
      ]
    ],
    "output": null
  },
  {
    "id": "py-23",
    "chapter": 5,
    "language": "python",
    "title": "Last reading",
    "topic": "Collections",
    "prompt": "Return the last element of a nonempty list.",
    "theory": "Negative indexes count from the end.",
    "example": "[1,2,3][-1]",
    "starter": "def last(values):\n    # Write your solution\n    pass\n",
    "hint": "Negative indexes count from the end. Try the example above.",
    "fn": "last",
    "cases": [
      [
        [
          [
            1,
            2,
            3
          ]
        ],
        3
      ],
      [
        [
          [
            "x"
          ]
        ],
        "x"
      ]
    ],
    "output": null
  },
  {
    "id": "py-24",
    "chapter": 5,
    "language": "python",
    "title": "New arrival",
    "topic": "Collections",
    "prompt": "Return a new list with item added at the end; leave values unchanged.",
    "theory": "List concatenation creates a new list.",
    "example": "[1,2] + [3]",
    "starter": "def append_item(values, item):\n    # Write your solution\n    pass\n",
    "hint": "List concatenation creates a new list. Try the example above.",
    "fn": "append_item",
    "cases": [
      [
        [
          [
            1,
            2
          ],
          3
        ],
        [
          1,
          2,
          3
        ]
      ],
      [
        [
          [],
          "x"
        ],
        [
          "x"
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "py-25",
    "chapter": 5,
    "language": "python",
    "title": "Remove outliers",
    "topic": "Collections",
    "prompt": "Return all values strictly below limit.",
    "theory": "A comprehension can keep only matching items.",
    "example": "[x for x in [1,5,2] if x < 4]",
    "starter": "def below(values, limit):\n    # Write your solution\n    pass\n",
    "hint": "A comprehension can keep only matching items. Try the example above.",
    "fn": "below",
    "cases": [
      [
        [
          [
            1,
            5,
            2
          ],
          4
        ],
        [
          1,
          2
        ]
      ],
      [
        [
          [
            4,
            4
          ],
          4
        ],
        []
      ]
    ],
    "output": null
  },
  {
    "id": "py-26",
    "chapter": 5,
    "language": "python",
    "title": "Sort readings",
    "topic": "Collections",
    "prompt": "Return a new list in ascending order.",
    "theory": "sorted returns a new sorted collection.",
    "example": "sorted([3,1,2])",
    "starter": "def ordered(values):\n    # Write your solution\n    pass\n",
    "hint": "sorted returns a new sorted collection. Try the example above.",
    "fn": "ordered",
    "cases": [
      [
        [
          [
            3,
            1,
            2
          ]
        ],
        [
          1,
          2,
          3
        ]
      ],
      [
        [
          [
            4,
            1,
            4
          ]
        ],
        [
          1,
          4,
          4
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
    "id": "py-27",
    "chapter": 5,
    "language": "python",
    "title": "Pair totals",
    "topic": "Collections",
    "prompt": "Return the sum of the first and last numbers of a nonempty list.",
    "theory": "Combine positive and negative indexes.",
    "example": "[2,5,8][0] + [2,5,8][-1]",
    "starter": "def ends(values):\n    # Write your solution\n    pass\n",
    "hint": "Combine positive and negative indexes. Try the example above.",
    "fn": "ends",
    "cases": [
      [
        [
          [
            2,
            5,
            8
          ]
        ],
        10
      ],
      [
        [
          [
            3
          ]
        ],
        6
      ],
      [
        [
          [
            -2,
            4
          ]
        ],
        2
      ]
    ],
    "output": null
  },
  {
    "id": "py-28",
    "chapter": 6,
    "language": "python",
    "title": "Rectangle perimeter",
    "topic": "Reusable functions",
    "prompt": "Return the perimeter of a rectangle.",
    "theory": "A return statement sends a result to the caller.",
    "example": "def twice(x):\n    return x * 2",
    "starter": "def perimeter(width, height):\n    # Write your solution\n    pass\n",
    "hint": "A return statement sends a result to the caller. Try the example above.",
    "fn": "perimeter",
    "cases": [
      [
        [
          3,
          5
        ],
        16
      ],
      [
        [
          2,
          2
        ],
        8
      ],
      [
        [
          0,
          4
        ],
        8
      ]
    ],
    "output": null
  },
  {
    "id": "py-29",
    "chapter": 6,
    "language": "python",
    "title": "Clamp value",
    "topic": "Reusable functions",
    "prompt": "Return low if x is smaller than low, high if larger than high, otherwise x.",
    "theory": "min and max can constrain a numeric value.",
    "example": "min(5, max(0, 7))",
    "starter": "def clamp(x, low, high):\n    # Write your solution\n    pass\n",
    "hint": "min and max can constrain a numeric value. Try the example above.",
    "fn": "clamp",
    "cases": [
      [
        [
          -1,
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
          3,
          0,
          5
        ],
        3
      ]
    ],
    "output": null
  },
  {
    "id": "py-30",
    "chapter": 6,
    "language": "python",
    "title": "Average",
    "topic": "Reusable functions",
    "prompt": "Return the arithmetic mean of a nonempty list.",
    "theory": "Divide the sum by the number of elements.",
    "example": "sum([2,4]) / len([2,4])",
    "starter": "def mean(values):\n    # Write your solution\n    pass\n",
    "hint": "Divide the sum by the number of elements. Try the example above.",
    "fn": "mean",
    "cases": [
      [
        [
          [
            2,
            4
          ]
        ],
        3
      ],
      [
        [
          [
            2,
            3,
            4
          ]
        ],
        3
      ],
      [
        [
          [
            10
          ]
        ],
        10
      ]
    ],
    "output": null
  },
  {
    "id": "py-31",
    "chapter": 6,
    "language": "python",
    "title": "Normalize label",
    "topic": "Reusable functions",
    "prompt": "Return text stripped of outer whitespace and converted to lowercase.",
    "theory": "Methods can be chained.",
    "example": "'  Hi  '.strip().lower()",
    "starter": "def normalize(text):\n    # Write your solution\n    pass\n",
    "hint": "Methods can be chained. Try the example above.",
    "fn": "normalize",
    "cases": [
      [
        [
          "  SKY "
        ],
        "sky"
      ],
      [
        [
          "River"
        ],
        "river"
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
    "id": "py-32",
    "chapter": 6,
    "language": "python",
    "title": "Join names",
    "topic": "Reusable functions",
    "prompt": "Return the names joined using a comma followed by a space.",
    "theory": "join inserts a separator between strings.",
    "example": "', '.join(['A','B'])",
    "starter": "def join_names(names):\n    # Write your solution\n    pass\n",
    "hint": "join inserts a separator between strings. Try the example above.",
    "fn": "join_names",
    "cases": [
      [
        [
          [
            "A",
            "B"
          ]
        ],
        "A, B"
      ],
      [
        [
          []
        ],
        ""
      ],
      [
        [
          [
            "X"
          ]
        ],
        "X"
      ]
    ],
    "output": null
  },
  {
    "id": "py-33",
    "chapter": 6,
    "language": "python",
    "title": "Compose price",
    "topic": "Reusable functions",
    "prompt": "Return the discounted price when discount is a fraction between 0 and 1.",
    "theory": "Multiply the original price by the remaining fraction.",
    "example": "100 * (1 - 0.25)",
    "starter": "def discounted(price, discount):\n    # Write your solution\n    pass\n",
    "hint": "Multiply the original price by the remaining fraction. Try the example above.",
    "fn": "discounted",
    "cases": [
      [
        [
          100,
          0.25
        ],
        75
      ],
      [
        [
          40,
          0
        ],
        40
      ],
      [
        [
          80,
          1
        ],
        0
      ]
    ],
    "output": null
  },
  {
    "id": "py-34",
    "chapter": 7,
    "language": "python",
    "title": "Profile object",
    "topic": "Objects and classes",
    "prompt": "Define class Profile with a name attribute, then return the name from a new instance in solve(name).",
    "theory": "__init__ initializes a new object; self refers to that instance.",
    "example": "class Item:\n    def __init__(self, name):\n        self.name = name",
    "starter": "def solve(name):\n    # Write your solution\n    pass\n",
    "hint": "__init__ initializes a new object; self refers to that instance. Try the example above.",
    "fn": "solve",
    "cases": [
      [
        [
          "Rin"
        ],
        "Rin"
      ],
      [
        [
          "Kai"
        ],
        "Kai"
      ]
    ],
    "output": null
  },
  {
    "id": "py-35",
    "chapter": 7,
    "language": "python",
    "title": "Counter object",
    "topic": "Objects and classes",
    "prompt": "Define class Counter with a count and an increment method. In solve(start), increment twice and return count.",
    "theory": "Methods can update an object's attributes.",
    "example": "self.count += 1",
    "starter": "def solve(start):\n    # Write your solution\n    pass\n",
    "hint": "Methods can update an object's attributes. Try the example above.",
    "fn": "solve",
    "cases": [
      [
        [
          0
        ],
        2
      ],
      [
        [
          5
        ],
        7
      ]
    ],
    "output": null
  },
  {
    "id": "py-36",
    "chapter": 7,
    "language": "python",
    "title": "Rectangle object",
    "topic": "Objects and classes",
    "prompt": "Define class Rectangle with width, height and area method. Return the area in solve(w, h).",
    "theory": "Methods compute results from stored attributes.",
    "example": "def area(self):\n    return self.width * self.height",
    "starter": "def solve(w, h):\n    # Write your solution\n    pass\n",
    "hint": "Methods compute results from stored attributes. Try the example above.",
    "fn": "solve",
    "cases": [
      [
        [
          2,
          5
        ],
        10
      ],
      [
        [
          4,
          4
        ],
        16
      ]
    ],
    "output": null
  },
  {
    "id": "py-37",
    "chapter": 7,
    "language": "python",
    "title": "Wallet",
    "topic": "Objects and classes",
    "prompt": "Define a Wallet class with a balance and deposit method. Return the balance after depositing amount.",
    "theory": "Instance methods can accept arguments in addition to self.",
    "example": "def deposit(self, amount):\n    self.balance += amount",
    "starter": "def solve(start, amount):\n    # Write your solution\n    pass\n",
    "hint": "Instance methods can accept arguments in addition to self. Try the example above.",
    "fn": "solve",
    "cases": [
      [
        [
          10,
          5
        ],
        15
      ],
      [
        [
          0,
          20
        ],
        20
      ]
    ],
    "output": null
  },
  {
    "id": "py-38",
    "chapter": 7,
    "language": "python",
    "title": "Book shelf",
    "topic": "Objects and classes",
    "prompt": "Define a Shelf class with an instance list, add both supplied titles, then return the stored titles.",
    "theory": "Keep mutable lists on instances, not as shared class attributes.",
    "example": "self.books = []",
    "starter": "def solve(a, b):\n    # Write your solution\n    pass\n",
    "hint": "Keep mutable lists on instances, not as shared class attributes. Try the example above.",
    "fn": "solve",
    "cases": [
      [
        [
          "A",
          "B"
        ],
        [
          "A",
          "B"
        ]
      ],
      [
        [
          "X",
          "X"
        ],
        [
          "X",
          "X"
        ]
      ]
    ],
    "output": null
  },
  {
    "id": "py-39",
    "chapter": 8,
    "language": "python",
    "title": "Integer root",
    "topic": "Standard library modules",
    "prompt": "Use math.isqrt to return the integer square root of nonnegative n.",
    "theory": "Modules expose reusable functions.",
    "example": "import math\nmath.isqrt(10)",
    "starter": "def root(n):\n    # Write your solution\n    pass\n",
    "hint": "Modules expose reusable functions. Try the example above.",
    "fn": "root",
    "cases": [
      [
        [
          10
        ],
        3
      ],
      [
        [
          16
        ],
        4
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
    "id": "py-40",
    "chapter": 8,
    "language": "python",
    "title": "Frequency table",
    "topic": "Standard library modules",
    "prompt": "Use collections.Counter to return a dictionary of counts.",
    "theory": "Counter counts hashable items.",
    "example": "from collections import Counter\nCounter('aba')",
    "starter": "def frequency(text):\n    # Write your solution\n    pass\n",
    "hint": "Counter counts hashable items. Try the example above.",
    "fn": "frequency",
    "cases": [
      [
        [
          "aba"
        ],
        {
          "a": 2,
          "b": 1
        }
      ],
      [
        [
          ""
        ],
        {}
      ],
      [
        [
          "zzz"
        ],
        {
          "z": 3
        }
      ]
    ],
    "output": null
  },
  {
    "id": "py-41",
    "chapter": 8,
    "language": "python",
    "title": "JSON reader",
    "topic": "Standard library modules",
    "prompt": "Use json.loads to parse a string and return its name field.",
    "theory": "JSON represents data as serialized text.",
    "example": "import json\njson.loads('{\"x\": 1}')",
    "starter": "def read_name(text):\n    # Write your solution\n    pass\n",
    "hint": "JSON represents data as serialized text. Try the example above.",
    "fn": "read_name",
    "cases": [
      [
        [
          "{\"name\":\"River\"}"
        ],
        "River"
      ],
      [
        [
          "{\"name\":\"Kai\",\"x\":2}"
        ],
        "Kai"
      ]
    ],
    "output": null
  },
  {
    "id": "py-42",
    "chapter": 8,
    "language": "python",
    "title": "Date offset",
    "topic": "Standard library modules",
    "prompt": "Use datetime.date and timedelta to return the ISO date after days days from the supplied ISO date.",
    "theory": "date arithmetic handles calendar boundaries.",
    "example": "from datetime import date, timedelta\ndate(2024, 1, 1) + timedelta(days=1)",
    "starter": "def next_date(iso, days):\n    # Write your solution\n    pass\n",
    "hint": "date arithmetic handles calendar boundaries. Try the example above.",
    "fn": "next_date",
    "cases": [
      [
        [
          "2024-02-28",
          1
        ],
        "2024-02-29"
      ],
      [
        [
          "2023-12-31",
          1
        ],
        "2024-01-01"
      ]
    ],
    "output": null
  },
  {
    "id": "py-43",
    "chapter": 8,
    "language": "python",
    "title": "Statistics toolkit",
    "topic": "Standard library modules",
    "prompt": "Use statistics.median to return the median of a nonempty list.",
    "theory": "Median is the middle value of sorted data, averaging the middle pair when needed.",
    "example": "import statistics\nstatistics.median([1, 9, 3])",
    "starter": "def median(values):\n    # Write your solution\n    pass\n",
    "hint": "Median is the middle value of sorted data, averaging the middle pair when needed. Try the example above.",
    "fn": "median",
    "cases": [
      [
        [
          [
            1,
            9,
            3
          ]
        ],
        3
      ],
      [
        [
          [
            1,
            5
          ]
        ],
        3
      ],
      [
        [
          [
            4
          ]
        ],
        4
      ]
    ],
    "output": null
  }
];
export const pythonChapters=[
  {
    "id": 1,
    "title": "First programs",
    "summary": "Use print, strings, comments and formatting to produce readable terminal output.",
    "count": 5
  },
  {
    "id": 2,
    "title": "Variables and arithmetic",
    "summary": "Store values, convert types and use arithmetic to solve small calculations.",
    "count": 5
  },
  {
    "id": 3,
    "title": "Decisions",
    "summary": "Use comparisons, branching, Boolean expressions and conditional logic.",
    "count": 6
  },
  {
    "id": 4,
    "title": "Repetition",
    "summary": "Practice for loops, while loops, counters and accumulating results.",
    "count": 5
  },
  {
    "id": 5,
    "title": "Collections",
    "summary": "Create, access and transform lists without mutating input unexpectedly.",
    "count": 6
  },
  {
    "id": 6,
    "title": "Reusable functions",
    "summary": "Define functions with arguments, returned values and composition.",
    "count": 6
  },
  {
    "id": 7,
    "title": "Objects and classes",
    "summary": "Model data and behavior through constructors, attributes and methods.",
    "count": 5
  },
  {
    "id": 8,
    "title": "Standard library modules",
    "summary": "Use imported standard-library functions and structured data.",
    "count": 5
  }
];
