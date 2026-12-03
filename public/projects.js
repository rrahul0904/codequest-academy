import {pythonLessons,pythonChapters} from "./python-content.js";
export const projects=[
  {
    "id": "checkpoint-budget",
    "title": "Supply Run",
    "stage": "checkpoint",
    "fn": "supply_run",
    "theory": "Manage an expedition budget.",
    "prompt": "Buy items in order when affordable, skipping unaffordable items. Return [number purchased, remaining budget].",
    "hint": "Keep a running balance and counter.",
    "cases": [
      [
        [
          10,
          [
            4,
            8,
            3
          ]
        ],
        [
          2,
          3
        ]
      ],
      [
        [
          0,
          [
            2
          ]
        ],
        [
          0,
          0
        ]
      ],
      [
        [
          8,
          [
            8,
            1
          ]
        ],
        [
          1,
          0
        ]
      ],
      [
        [
          5,
          []
        ],
        [
          0,
          5
        ]
      ]
    ],
    "language": "python",
    "topic": "Checkpoint project",
    "starter": "def supply_run(budget, prices):\n    # Build your solution here\n    pass\n",
    "output": null
  },
  {
    "id": "checkpoint-route",
    "title": "Trail Navigator",
    "stage": "checkpoint",
    "fn": "navigate",
    "theory": "Calculate a route on a grid.",
    "prompt": "Start at [0,0]. Each N, S, E or W move changes the corresponding coordinate by one. N increases y; E increases x. Return [x,y].",
    "hint": "Use two counters and if/elif.",
    "cases": [
      [
        [
          [
            "N",
            "E",
            "E",
            "S"
          ]
        ],
        [
          2,
          0
        ]
      ],
      [
        [
          []
        ],
        [
          0,
          0
        ]
      ],
      [
        [
          [
            "W",
            "W",
            "S"
          ]
        ],
        [
          -2,
          -1
        ]
      ]
    ],
    "language": "python",
    "topic": "Checkpoint project",
    "starter": "def navigate(moves):\n    # Build your solution here\n    pass\n",
    "output": null
  },
  {
    "id": "checkpoint-points",
    "title": "Arcade Scoreboard",
    "stage": "checkpoint",
    "fn": "arcade",
    "theory": "Apply an arcade scoring rule.",
    "prompt": "Start at zero. Add positive scores and subtract 2 for each nonpositive score. Return the total, which may be negative.",
    "hint": "Use a loop and conditional.",
    "cases": [
      [
        [
          [
            5,
            0,
            3,
            -1
          ]
        ],
        4
      ],
      [
        [
          [
            0,
            0
          ]
        ],
        -4
      ],
      [
        [
          []
        ],
        0
      ]
    ],
    "language": "python",
    "topic": "Checkpoint project",
    "starter": "def arcade(scores):\n    # Build your solution here\n    pass\n",
    "output": null
  },
  {
    "id": "final-inventory",
    "title": "Expedition Inventory",
    "stage": "final",
    "fn": "inventory_report",
    "theory": "Build a reusable inventory report.",
    "prompt": "Each event is [item, signed quantity]. Sum quantities per item and return a dictionary containing only items with positive totals.",
    "hint": "Use a dictionary and get(item, 0).",
    "cases": [
      [
        [
          [
            [
              "rope",
              4
            ],
            [
              "lamp",
              2
            ],
            [
              "rope",
              -1
            ]
          ]
        ],
        {
          "rope": 3,
          "lamp": 2
        }
      ],
      [
        [
          [
            [
              "a",
              1
            ],
            [
              "a",
              -1
            ],
            [
              "b",
              -2
            ]
          ]
        ],
        {}
      ],
      [
        [
          []
        ],
        {}
      ]
    ],
    "language": "python",
    "topic": "Final project",
    "starter": "def inventory_report(events):\n    # Build your solution here\n    pass\n",
    "output": null
  },
  {
    "id": "final-weather",
    "title": "Weather Station",
    "stage": "final",
    "fn": "weather_report",
    "theory": "Summarize temperature readings.",
    "prompt": "Return a dictionary with count, minimum, maximum and mean rounded to two decimals. For empty readings, count is zero and other values None.",
    "hint": "Handle empty lists before division.",
    "cases": [
      [
        [
          [
            10,
            20,
            30
          ]
        ],
        {
          "count": 3,
          "minimum": 10,
          "maximum": 30,
          "mean": 20
        }
      ],
      [
        [
          []
        ],
        {
          "count": 0,
          "minimum": null,
          "maximum": null,
          "mean": null
        }
      ],
      [
        [
          [
            -5,
            2,
            4
          ]
        ],
        {
          "count": 3,
          "minimum": -5,
          "maximum": 4,
          "mean": 0.33
        }
      ]
    ],
    "language": "python",
    "topic": "Final project",
    "starter": "def weather_report(readings):\n    # Build your solution here\n    pass\n",
    "output": null
  }
];
export function eligible(stage,completed){return (stage==="checkpoint"?pythonLessons.filter(l=>l.chapter<=4):pythonLessons).every(l=>completed.includes(l.id))&&(stage!=="final"||projects.some(p=>p.stage==="checkpoint"&&completed.includes(p.id)))}
export function courseProgress(completed){const done=new Set(completed);const count=pythonLessons.filter(l=>done.has(l.id)).length;const badges=pythonChapters.filter(c=>pythonLessons.filter(l=>l.chapter===c.id).every(l=>done.has(l.id)));const checkpoint=projects.some(p=>p.stage==="checkpoint"&&done.has(p.id));const final=projects.some(p=>p.stage==="final"&&done.has(p.id));return {count,badges,checkpoint,final,complete:count===43&&checkpoint&&final}}
