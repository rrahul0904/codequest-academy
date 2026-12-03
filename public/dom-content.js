export const domLessons=[
  {
    "id": "dom-01",
    "title": "Change a message",
    "topic": "DOM text",
    "theory": "Select an element with querySelector and change its textContent. Use textContent for plain text rather than interpreting it as HTML.",
    "prompt": "Change #message from Waiting to Ready using JavaScript.",
    "hint": "Select an element with querySelector and change its textContent. Use textContent for plain text rather than interpreting it as HTML.",
    "fixture": "<p id='message'>Waiting</p>",
    "scenarios": [
      {
        "steps": [],
        "checks": [
          {
            "selector": "#message",
            "text": "Ready"
          }
        ]
      }
    ],
    "starter": "// Write your JavaScript here\n",
    "language": "javascript",
    "runtime": "dom"
  },
  {
    "id": "dom-02",
    "title": "Switch the signal",
    "topic": "Click events",
    "theory": "An event listener runs a callback after an interaction. Register a click listener on a button instead of immediately changing the page.",
    "prompt": "Clicking #signal must change #message from Standby to Online. Before the click it must stay Standby.",
    "hint": "An event listener runs a callback after an interaction. Register a click listener on a button instead of immediately changing the page.",
    "fixture": "<button id='signal'>Activate</button><p id='message'>Standby</p>",
    "scenarios": [
      {
        "steps": [],
        "checks": [
          {
            "selector": "#message",
            "text": "Standby"
          }
        ]
      },
      {
        "steps": [
          {
            "click": "#signal"
          }
        ],
        "checks": [
          {
            "selector": "#message",
            "text": "Online"
          }
        ]
      }
    ],
    "starter": "// Write your JavaScript here\n",
    "language": "javascript",
    "runtime": "dom"
  },
  {
    "id": "dom-03",
    "title": "Trail counter",
    "topic": "Event state",
    "theory": "Keep a count in a variable outside the callback. Each click updates the variable and displays its value.",
    "prompt": "Each click on #advance increases #count by one, starting at 0.",
    "hint": "Keep a count in a variable outside the callback. Each click updates the variable and displays its value.",
    "fixture": "<button id='advance'>Advance</button><output id='count'>0</output>",
    "scenarios": [
      {
        "steps": [],
        "checks": [
          {
            "selector": "#count",
            "text": "0"
          }
        ]
      },
      {
        "steps": [
          {
            "click": "#advance"
          }
        ],
        "checks": [
          {
            "selector": "#count",
            "text": "1"
          }
        ]
      },
      {
        "steps": [
          {
            "click": "#advance"
          },
          {
            "click": "#advance"
          },
          {
            "click": "#advance"
          }
        ],
        "checks": [
          {
            "selector": "#count",
            "text": "3"
          }
        ]
      }
    ],
    "starter": "// Write your JavaScript here\n",
    "language": "javascript",
    "runtime": "dom"
  },
  {
    "id": "dom-04",
    "title": "Live call sign",
    "topic": "Input events",
    "theory": "The input event fires when the value changes. Read the current value from event.target.value.",
    "prompt": "Every input event on #name must display the current text in #output, including an empty value.",
    "hint": "The input event fires when the value changes. Read the current value from event.target.value.",
    "fixture": "<label for='name'>Call sign</label><input id='name'><p id='output'></p>",
    "scenarios": [
      {
        "steps": [
          {
            "input": "#name",
            "value": "Rin"
          }
        ],
        "checks": [
          {
            "selector": "#output",
            "text": "Rin"
          }
        ]
      },
      {
        "steps": [
          {
            "input": "#name",
            "value": "North"
          },
          {
            "input": "#name",
            "value": ""
          }
        ],
        "checks": [
          {
            "selector": "#output",
            "text": ""
          }
        ]
      }
    ],
    "starter": "// Write your JavaScript here\n",
    "language": "javascript",
    "runtime": "dom"
  },
  {
    "id": "dom-05",
    "title": "Light switch",
    "topic": "Classes",
    "theory": "classList.toggle adds a class if it is absent and removes it if present. This is useful for changing visual state.",
    "prompt": "Click #switch to toggle the active class on #lamp. The lamp starts inactive.",
    "hint": "classList.toggle adds a class if it is absent and removes it if present. This is useful for changing visual state.",
    "fixture": "<button id='switch'>Toggle lamp</button><p id='lamp'>Lamp</p>",
    "scenarios": [
      {
        "steps": [],
        "checks": [
          {
            "selector": "#lamp",
            "className": "active",
            "present": false
          }
        ]
      },
      {
        "steps": [
          {
            "click": "#switch"
          }
        ],
        "checks": [
          {
            "selector": "#lamp",
            "className": "active",
            "present": true
          }
        ]
      },
      {
        "steps": [
          {
            "click": "#switch"
          },
          {
            "click": "#switch"
          }
        ],
        "checks": [
          {
            "selector": "#lamp",
            "className": "active",
            "present": false
          }
        ]
      }
    ],
    "starter": "// Write your JavaScript here\n",
    "language": "javascript",
    "runtime": "dom"
  },
  {
    "id": "dom-06",
    "title": "Expedition checklist",
    "topic": "Interactive mini-project",
    "theory": "Use createElement to make list items, assign textContent to keep user text literal, and append them. Handle empty input and keyboard interaction. Keep all behavior in event listeners.",
    "prompt": "Add the trimmed text from #task as a new li in #tasks when #add is clicked or Enter is pressed. Ignore blank input, clear the input after adding, and clear the list when #clear is clicked.",
    "hint": "Use createElement to make list items, assign textContent to keep user text literal, and append them. Handle empty input and keyboard interaction. Keep all behavior in event listeners.",
    "fixture": "<label for='task'>Task</label><input id='task'><button id='add'>Add task</button><button id='clear'>Clear tasks</button><ul id='tasks'></ul>",
    "scenarios": [
      {
        "steps": [
          {
            "input": "#task",
            "value": "  Rope  "
          },
          {
            "click": "#add"
          }
        ],
        "checks": [
          {
            "selector": "#tasks li",
            "count": 1,
            "text": "Rope"
          },
          {
            "selector": "#task",
            "value": ""
          }
        ]
      },
      {
        "steps": [
          {
            "input": "#task",
            "value": "Map"
          },
          {
            "key": "#task",
            "value": "Enter"
          },
          {
            "input": "#task",
            "value": "Water"
          },
          {
            "click": "#add"
          }
        ],
        "checks": [
          {
            "selector": "#tasks li",
            "count": 2
          },
          {
            "selector": "#tasks li:last-child",
            "text": "Water"
          }
        ]
      },
      {
        "steps": [
          {
            "input": "#task",
            "value": "   "
          },
          {
            "click": "#add"
          }
        ],
        "checks": [
          {
            "selector": "#tasks li",
            "count": 0
          }
        ]
      },
      {
        "steps": [
          {
            "input": "#task",
            "value": "<b>Gear</b>"
          },
          {
            "click": "#add"
          }
        ],
        "checks": [
          {
            "selector": "#tasks li",
            "text": "<b>Gear</b>"
          },
          {
            "selector": "#tasks li b",
            "count": 0
          }
        ]
      },
      {
        "steps": [
          {
            "input": "#task",
            "value": "Map"
          },
          {
            "click": "#add"
          },
          {
            "click": "#clear"
          }
        ],
        "checks": [
          {
            "selector": "#tasks li",
            "count": 0
          }
        ]
      }
    ],
    "starter": "// Write your JavaScript here\n",
    "language": "javascript",
    "runtime": "dom"
  }
];
