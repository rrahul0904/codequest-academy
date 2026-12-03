export const webLessons=[
  {
    "id": "html-01",
    "chapter": 1,
    "title": "Heading",
    "theory": "Use h1 for the main title.",
    "prompt": "Create an h1 with text Expedition log.",
    "hint": "Use h1 for the main title.",
    "topic": "Text and structure",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "h1",
        "text": "Expedition log"
      }
    ]
  },
  {
    "id": "html-02",
    "chapter": 1,
    "title": "Paragraph",
    "theory": "A paragraph groups sentences.",
    "prompt": "Create a paragraph with text Trail open.",
    "hint": "A paragraph groups sentences.",
    "topic": "Text and structure",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "p",
        "text": "Trail open."
      }
    ]
  },
  {
    "id": "html-03",
    "chapter": 1,
    "title": "Emphasis",
    "theory": "Strong indicates importance, em emphasis.",
    "prompt": "Place Warning in strong and gently in em.",
    "hint": "Strong indicates importance, em emphasis.",
    "topic": "Text and structure",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "strong",
        "text": "Warning"
      },
      {
        "selector": "em",
        "text": "gently"
      }
    ]
  },
  {
    "id": "html-04",
    "chapter": 1,
    "title": "Hierarchy",
    "theory": "Heading levels form an outline.",
    "prompt": "Create h1 Camp and h2 Supplies.",
    "hint": "Heading levels form an outline.",
    "topic": "Text and structure",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "h1",
        "text": "Camp"
      },
      {
        "selector": "h2",
        "text": "Supplies"
      }
    ]
  },
  {
    "id": "html-05",
    "chapter": 2,
    "title": "Unordered list",
    "theory": "ul and li represent an unordered list.",
    "prompt": "List Rope and Map in an unordered list.",
    "hint": "ul and li represent an unordered list.",
    "topic": "Lists and links",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "ul>li",
        "count": 2
      },
      {
        "selector": "ul>li:first-child",
        "text": "Rope"
      },
      {
        "selector": "ul>li:last-child",
        "text": "Map"
      }
    ]
  },
  {
    "id": "html-06",
    "chapter": 2,
    "title": "Ordered list",
    "theory": "ol represents a sequence.",
    "prompt": "List Pack then Depart in an ordered list.",
    "hint": "ol represents a sequence.",
    "topic": "Lists and links",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "ol>li",
        "count": 2
      },
      {
        "selector": "ol>li:first-child",
        "text": "Pack"
      },
      {
        "selector": "ol>li:last-child",
        "text": "Depart"
      }
    ]
  },
  {
    "id": "html-07",
    "chapter": 2,
    "title": "Fragment link",
    "theory": "Fragment links target an element's id.",
    "prompt": "Link Supplies to #supplies and create that section.",
    "hint": "Fragment links target an element's id.",
    "topic": "Lists and links",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "a",
        "text": "Supplies",
        "attr": "href",
        "value": "#supplies"
      },
      {
        "selector": "section#supplies"
      }
    ]
  },
  {
    "id": "html-08",
    "chapter": 2,
    "title": "Description list",
    "theory": "dl combines terms and definitions.",
    "prompt": "Define Elevation as Height above sea level.",
    "hint": "dl combines terms and definitions.",
    "topic": "Lists and links",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "dl>dt",
        "text": "Elevation"
      },
      {
        "selector": "dl>dd",
        "text": "Height above sea level"
      }
    ]
  },
  {
    "id": "html-09",
    "chapter": 3,
    "title": "Landmarks",
    "theory": "nav and main define page landmarks.",
    "prompt": "Create nav with Home link to #home and main id home.",
    "hint": "nav and main define page landmarks.",
    "topic": "Semantic layouts",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "nav a",
        "text": "Home",
        "attr": "href",
        "value": "#home"
      },
      {
        "selector": "main#home"
      }
    ]
  },
  {
    "id": "html-10",
    "chapter": 3,
    "title": "Article",
    "theory": "Article groups self-contained content.",
    "prompt": "Create an article with h2 Ridge report and a paragraph.",
    "hint": "Article groups self-contained content.",
    "topic": "Semantic layouts",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "article h2",
        "text": "Ridge report"
      },
      {
        "selector": "article p"
      }
    ]
  },
  {
    "id": "html-11",
    "chapter": 3,
    "title": "Time",
    "theory": "datetime encodes a date.",
    "prompt": "Create time text July 4 with datetime 2026-07-04.",
    "hint": "datetime encodes a date.",
    "topic": "Semantic layouts",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "time",
        "text": "July 4",
        "attr": "datetime",
        "value": "2026-07-04"
      }
    ]
  },
  {
    "id": "html-12",
    "chapter": 3,
    "title": "Disclosure",
    "theory": "details and summary provide a native disclosure.",
    "prompt": "Create details with summary Route notes and paragraph Bring water.",
    "hint": "details and summary provide a native disclosure.",
    "topic": "Semantic layouts",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "details>summary",
        "text": "Route notes"
      },
      {
        "selector": "details>p",
        "text": "Bring water"
      }
    ]
  },
  {
    "id": "html-13",
    "chapter": 4,
    "title": "Table",
    "theory": "Use th for headers and td for data.",
    "prompt": "Create a table with headers Item and Count and row Rope and 3.",
    "hint": "Use th for headers and td for data.",
    "topic": "Tables and forms",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "th",
        "count": 2
      },
      {
        "selector": "th:first-child",
        "text": "Item"
      },
      {
        "selector": "th:last-child",
        "text": "Count"
      },
      {
        "selector": "tbody td:first-child",
        "text": "Rope"
      },
      {
        "selector": "tbody td:last-child",
        "text": "3"
      }
    ]
  },
  {
    "id": "html-14",
    "chapter": 4,
    "title": "Text field",
    "theory": "Label for matches input id.",
    "prompt": "Create label Call sign for callsign and text input id callsign.",
    "hint": "Label for matches input id.",
    "topic": "Tables and forms",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "label",
        "text": "Call sign",
        "attr": "for",
        "value": "callsign"
      },
      {
        "selector": "input#callsign",
        "attr": "type",
        "value": "text"
      }
    ]
  },
  {
    "id": "html-15",
    "chapter": 4,
    "title": "Required email",
    "theory": "required indicates a mandatory field.",
    "prompt": "Create required email input id contact with label Email.",
    "hint": "required indicates a mandatory field.",
    "topic": "Tables and forms",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "label",
        "text": "Email",
        "attr": "for",
        "value": "contact"
      },
      {
        "selector": "input#contact[type=email][required]"
      }
    ]
  },
  {
    "id": "html-16",
    "chapter": 4,
    "title": "Select",
    "theory": "A select presents a list of options.",
    "prompt": "Create select id route with North then South options.",
    "hint": "A select presents a list of options.",
    "topic": "Tables and forms",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "select#route option",
        "count": 2
      },
      {
        "selector": "option:first-child",
        "text": "North"
      },
      {
        "selector": "option:last-child",
        "text": "South"
      }
    ]
  },
  {
    "id": "html-17",
    "chapter": 5,
    "title": "Button",
    "theory": "Button type button prevents accidental form submission.",
    "prompt": "Create button type button labeled Start mission.",
    "hint": "Button type button prevents accidental form submission.",
    "topic": "Accessible pages",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "button",
        "text": "Start mission",
        "attr": "type",
        "value": "button"
      }
    ]
  },
  {
    "id": "html-18",
    "chapter": 5,
    "title": "Field page",
    "theory": "Combine semantic landmarks and headings.",
    "prompt": "Create header h1 Base camp, main h2 Supplies and list of two items, footer End of log.",
    "hint": "Combine semantic landmarks and headings.",
    "topic": "Accessible pages",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "header h1",
        "text": "Base camp"
      },
      {
        "selector": "main h2",
        "text": "Supplies"
      },
      {
        "selector": "main ul li",
        "count": 2
      },
      {
        "selector": "footer",
        "text": "End of log"
      }
    ]
  },
  {
    "id": "css-01",
    "chapter": 1,
    "title": "Text color",
    "theory": "color sets foreground text.",
    "prompt": "Make .card text navy (#000080).",
    "hint": "color sets foreground text.",
    "topic": "Selectors and color",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "color",
        "value": "rgb(0, 0, 128)"
      }
    ]
  },
  {
    "id": "css-02",
    "chapter": 1,
    "title": "Background",
    "theory": "background-color fills the background.",
    "prompt": "Make .card background #ffe4b5.",
    "hint": "background-color fills the background.",
    "topic": "Selectors and color",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "backgroundColor",
        "value": "rgb(255, 228, 181)"
      }
    ]
  },
  {
    "id": "css-03",
    "chapter": 1,
    "title": "Class selector",
    "theory": "A class selector matches an element with that class.",
    "prompt": "Make .tag text green.",
    "hint": "A class selector matches an element with that class.",
    "topic": "Selectors and color",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "color",
        "value": "rgb(0, 128, 0)"
      }
    ]
  },
  {
    "id": "css-04",
    "chapter": 1,
    "title": "Descendant selector",
    "theory": "A descendant selector scopes a rule.",
    "prompt": "Make .card h2 purple.",
    "hint": "A descendant selector scopes a rule.",
    "topic": "Selectors and color",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card h2",
        "style": "color",
        "value": "rgb(128, 0, 128)"
      }
    ]
  },
  {
    "id": "css-05",
    "chapter": 2,
    "title": "Font size",
    "theory": "font-size changes text size.",
    "prompt": "Set .card h2 font-size to 28px.",
    "hint": "font-size changes text size.",
    "topic": "Typography",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card h2",
        "style": "fontSize",
        "value": "28px"
      }
    ]
  },
  {
    "id": "css-06",
    "chapter": 2,
    "title": "Weight",
    "theory": "font-weight controls thickness.",
    "prompt": "Make .tag bold with weight 700.",
    "hint": "font-weight controls thickness.",
    "topic": "Typography",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "fontWeight",
        "value": "700"
      }
    ]
  },
  {
    "id": "css-07",
    "chapter": 2,
    "title": "Alignment",
    "theory": "text-align aligns inline content.",
    "prompt": "Center .card h2.",
    "hint": "text-align aligns inline content.",
    "topic": "Typography",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card h2",
        "style": "textAlign",
        "value": "center"
      }
    ]
  },
  {
    "id": "css-08",
    "chapter": 2,
    "title": "Line height",
    "theory": "line-height controls line spacing.",
    "prompt": "Set .card p line-height to 24px.",
    "hint": "line-height controls line spacing.",
    "topic": "Typography",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card p",
        "style": "lineHeight",
        "value": "24px"
      }
    ]
  },
  {
    "id": "css-09",
    "chapter": 3,
    "title": "Padding",
    "theory": "Padding is inside the border.",
    "prompt": "Set .card padding 16px on all sides.",
    "hint": "Padding is inside the border.",
    "topic": "Box model",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "paddingTop",
        "value": "16px"
      },
      {
        "selector": ".card",
        "style": "paddingRight",
        "value": "16px"
      },
      {
        "selector": ".card",
        "style": "paddingBottom",
        "value": "16px"
      },
      {
        "selector": ".card",
        "style": "paddingLeft",
        "value": "16px"
      }
    ]
  },
  {
    "id": "css-10",
    "chapter": 3,
    "title": "Margin",
    "theory": "Margin is outside the border.",
    "prompt": "Set .card margin-top to 20px.",
    "hint": "Margin is outside the border.",
    "topic": "Box model",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "marginTop",
        "value": "20px"
      }
    ]
  },
  {
    "id": "css-11",
    "chapter": 3,
    "title": "Border",
    "theory": "Borders have width, style and color.",
    "prompt": "Give .card a 2px solid black border.",
    "hint": "Borders have width, style and color.",
    "topic": "Box model",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "borderTopWidth",
        "value": "2px"
      },
      {
        "selector": ".card",
        "style": "borderTopStyle",
        "value": "solid"
      },
      {
        "selector": ".card",
        "style": "borderTopColor",
        "value": "rgb(0, 0, 0)"
      }
    ]
  },
  {
    "id": "css-12",
    "chapter": 3,
    "title": "Radius",
    "theory": "border-radius rounds corners.",
    "prompt": "Set .card border-radius to 12px.",
    "hint": "border-radius rounds corners.",
    "topic": "Box model",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "borderTopLeftRadius",
        "value": "12px"
      },
      {
        "selector": ".card",
        "style": "borderBottomRightRadius",
        "value": "12px"
      }
    ]
  },
  {
    "id": "css-13",
    "chapter": 4,
    "title": "Flex row",
    "theory": "Flexbox lays out children along an axis.",
    "prompt": "Make .row flex with gap 12px.",
    "hint": "Flexbox lays out children along an axis.",
    "topic": "Layout",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".row",
        "style": "display",
        "value": "flex"
      },
      {
        "selector": ".row",
        "style": "columnGap",
        "value": "12px"
      }
    ]
  },
  {
    "id": "css-14",
    "chapter": 4,
    "title": "Flex column",
    "theory": "flex-direction changes the main axis.",
    "prompt": "Make .row flex in a column.",
    "hint": "flex-direction changes the main axis.",
    "topic": "Layout",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".row",
        "style": "display",
        "value": "flex"
      },
      {
        "selector": ".row",
        "style": "flexDirection",
        "value": "column"
      }
    ]
  },
  {
    "id": "css-15",
    "chapter": 4,
    "title": "Center",
    "theory": "Align both axes to center items.",
    "prompt": "Make .row flex with justify-content and align-items center.",
    "hint": "Align both axes to center items.",
    "topic": "Layout",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".row",
        "style": "display",
        "value": "flex"
      },
      {
        "selector": ".row",
        "style": "justifyContent",
        "value": "center"
      },
      {
        "selector": ".row",
        "style": "alignItems",
        "value": "center"
      }
    ]
  },
  {
    "id": "css-16",
    "chapter": 4,
    "title": "Grid",
    "theory": "Grid arranges children in rows and columns.",
    "prompt": "Make .row grid with 10px gap.",
    "hint": "Grid arranges children in rows and columns.",
    "topic": "Layout",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".row",
        "style": "display",
        "value": "grid"
      },
      {
        "selector": ".row",
        "style": "rowGap",
        "value": "10px"
      }
    ]
  },
  {
    "id": "css-17",
    "chapter": 5,
    "title": "Responsive padding",
    "theory": "Media queries apply rules at certain viewport sizes.",
    "prompt": "Set .card padding 20px normally, 8px at widths up to 480px.",
    "hint": "Media queries apply rules at certain viewport sizes.",
    "topic": "Responsive design",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "paddingTop",
        "value": "20px",
        "width": 640
      },
      {
        "selector": ".card",
        "style": "paddingTop",
        "value": "8px",
        "width": 360
      }
    ]
  },
  {
    "id": "css-18",
    "chapter": 5,
    "title": "Final card",
    "theory": "Combine typography, color and layout.",
    "prompt": "Set .card padding 16px, background #f0f8ff, radius 10px; .row flex with gap 8px.",
    "hint": "Combine typography, color and layout.",
    "topic": "Responsive design",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "paddingTop",
        "value": "16px"
      },
      {
        "selector": ".card",
        "style": "backgroundColor",
        "value": "rgb(240, 248, 255)"
      },
      {
        "selector": ".card",
        "style": "borderTopLeftRadius",
        "value": "10px"
      },
      {
        "selector": ".row",
        "style": "display",
        "value": "flex"
      },
      {
        "selector": ".row",
        "style": "columnGap",
        "value": "8px"
      }
    ]
  }
];
export const webTopics={"html":["Text and structure","Lists and links","Semantic layouts","Tables and forms","Accessible pages"],"css":["Selectors and color","Typography","Box model","Layout","Responsive design"]};
export const cssFixture='<article class="card"><h2>Base camp</h2><p>Plan the next expedition.</p><span class="tag">OPEN</span><div class="row"><button>Map</button><button>Gear</button></div></article>';
