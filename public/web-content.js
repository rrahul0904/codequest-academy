export const webLessons=[
  {
    "id": "css-01",
    "chapter": 1,
    "title": "Text color",
    "theory": "color sets foreground text.",
    "prompt": "Make .card text navy (#000080).",
    "hint": "color sets foreground text.",
    "topic": "Selectors",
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
    "id": "css-03",
    "chapter": 1,
    "title": "Class selector",
    "theory": "A class selector matches an element with that class.",
    "prompt": "Make .tag text green.",
    "hint": "A class selector matches an element with that class.",
    "topic": "Selectors",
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
    "topic": "Selectors",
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
    "id": "css-19",
    "chapter": 1,
    "title": "ID selector",
    "theory": "An ID selector targets the element with that identifier. The preview includes #camp-title.",
    "prompt": "Set #camp-title text color to teal.",
    "hint": "An ID selector targets the element with that identifier. The preview includes #camp-title.",
    "topic": "Selectors",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": "#camp-title",
        "style": "color",
        "value": "rgb(0, 128, 128)"
      }
    ]
  },
  {
    "id": "css-20",
    "chapter": 1,
    "title": "Compound selector",
    "theory": "Combine selectors without spaces to match an element satisfying both conditions.",
    "prompt": "Style the .tag.open element with a yellow background.",
    "hint": "Combine selectors without spaces to match an element satisfying both conditions.",
    "topic": "Selectors",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag.open",
        "style": "backgroundColor",
        "value": "rgb(255, 255, 0)"
      }
    ]
  },
  {
    "id": "css-02",
    "chapter": 2,
    "title": "Background",
    "theory": "background-color fills the background.",
    "prompt": "Make .card background #ffe4b5.",
    "hint": "background-color fills the background.",
    "topic": "Visual properties",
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
    "id": "css-05",
    "chapter": 2,
    "title": "Font size",
    "theory": "font-size changes text size.",
    "prompt": "Set .card h2 font-size to 28px.",
    "hint": "font-size changes text size.",
    "topic": "Visual properties",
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
    "topic": "Visual properties",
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
    "topic": "Visual properties",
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
    "topic": "Visual properties",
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
    "id": "css-21",
    "chapter": 2,
    "title": "Relative measurements",
    "theory": "A rem is relative to the root font size, which is 16px in this preview.",
    "prompt": "Set .card h2 font-size to 1.5rem.",
    "hint": "A rem is relative to the root font size, which is 16px in this preview.",
    "topic": "Visual properties",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card h2",
        "style": "fontSize",
        "value": "24px"
      }
    ]
  },
  {
    "id": "css-22",
    "chapter": 2,
    "title": "Font family",
    "theory": "Font families choose a typeface or generic category.",
    "prompt": "Set .card p font-family to monospace.",
    "hint": "Font families choose a typeface or generic category.",
    "topic": "Visual properties",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card p",
        "style": "fontFamily",
        "value": "monospace"
      }
    ]
  },
  {
    "id": "css-23",
    "chapter": 2,
    "title": "Text decoration",
    "theory": "text-decoration can add an underline to text.",
    "prompt": "Underline .tag.",
    "hint": "text-decoration can add an underline to text.",
    "topic": "Visual properties",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "textDecorationLine",
        "value": "underline"
      }
    ]
  },
  {
    "id": "css-24",
    "chapter": 2,
    "title": "Background gradient",
    "theory": "linear-gradient creates an image from a transition between colors.",
    "prompt": "Set .card background-image to linear-gradient(red, blue).",
    "hint": "linear-gradient creates an image from a transition between colors.",
    "topic": "Visual properties",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "backgroundImage",
        "value": "linear-gradient(rgb(255, 0, 0), rgb(0, 0, 255))"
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
    "id": "css-25",
    "chapter": 3,
    "title": "Box sizing",
    "theory": "With border-box, declared width includes padding and borders.",
    "prompt": "Set .card box-sizing to border-box and width to 300px.",
    "hint": "With border-box, declared width includes padding and borders.",
    "topic": "Box model",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "boxSizing",
        "value": "border-box"
      },
      {
        "selector": ".card",
        "style": "width",
        "value": "300px"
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
    "topic": "Layout and positioning",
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
    "chapter": 4,
    "title": "Responsive padding",
    "theory": "Media queries apply rules at certain viewport sizes.",
    "prompt": "Set .card padding 20px normally, 8px at widths up to 480px.",
    "hint": "Media queries apply rules at certain viewport sizes.",
    "topic": "Layout and positioning",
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
    "id": "css-26",
    "chapter": 4,
    "title": "Inline block",
    "theory": "Inline-block lays an element out inline while permitting width and height.",
    "prompt": "Set .tag display to inline-block and width to 80px.",
    "hint": "Inline-block lays an element out inline while permitting width and height.",
    "topic": "Layout and positioning",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "display",
        "value": "inline-block"
      },
      {
        "selector": ".tag",
        "style": "width",
        "value": "80px"
      }
    ]
  },
  {
    "id": "css-27",
    "chapter": 4,
    "title": "Relative positioning",
    "theory": "Relative positioning preserves the original layout slot while offsetting an element.",
    "prompt": "Set .tag position relative and left 12px.",
    "hint": "Relative positioning preserves the original layout slot while offsetting an element.",
    "topic": "Layout and positioning",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "position",
        "value": "relative"
      },
      {
        "selector": ".tag",
        "style": "left",
        "value": "12px"
      }
    ]
  },
  {
    "id": "css-28",
    "chapter": 4,
    "title": "Absolute positioning",
    "theory": "An absolutely positioned child is offset relative to its nearest positioned ancestor.",
    "prompt": "Set .card position relative and .tag position absolute, top 8px, right 10px.",
    "hint": "An absolutely positioned child is offset relative to its nearest positioned ancestor.",
    "topic": "Layout and positioning",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".card",
        "style": "position",
        "value": "relative"
      },
      {
        "selector": ".tag",
        "style": "position",
        "value": "absolute"
      },
      {
        "selector": ".tag",
        "style": "top",
        "value": "8px"
      },
      {
        "selector": ".tag",
        "style": "right",
        "value": "10px"
      }
    ]
  },
  {
    "id": "css-29",
    "chapter": 4,
    "title": "Fixed positioning",
    "theory": "A fixed element is positioned relative to the viewport rather than normal page flow.",
    "prompt": "Set .tag position fixed and bottom 0px.",
    "hint": "A fixed element is positioned relative to the viewport rather than normal page flow.",
    "topic": "Layout and positioning",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "position",
        "value": "fixed"
      },
      {
        "selector": ".tag",
        "style": "bottom",
        "value": "0px"
      }
    ]
  },
  {
    "id": "css-30",
    "chapter": 4,
    "title": "Sticky positioning",
    "theory": "A sticky element participates in normal layout and sticks at an inset during scrolling.",
    "prompt": "Set .tag position sticky with top 0px.",
    "hint": "A sticky element participates in normal layout and sticks at an inset during scrolling.",
    "topic": "Layout and positioning",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".tag",
        "style": "position",
        "value": "sticky"
      },
      {
        "selector": ".tag",
        "style": "top",
        "value": "0px"
      }
    ]
  },
  {
    "id": "css-13",
    "chapter": 5,
    "title": "Flex row",
    "theory": "Flexbox lays out children along an axis.",
    "prompt": "Make .row flex with gap 12px.",
    "hint": "Flexbox lays out children along an axis.",
    "topic": "Flexbox and responsive layout",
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
    "chapter": 5,
    "title": "Flex column",
    "theory": "flex-direction changes the main axis.",
    "prompt": "Make .row flex in a column.",
    "hint": "flex-direction changes the main axis.",
    "topic": "Flexbox and responsive layout",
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
    "chapter": 5,
    "title": "Center",
    "theory": "Align both axes to center items.",
    "prompt": "Make .row flex with justify-content and align-items center.",
    "hint": "Align both axes to center items.",
    "topic": "Flexbox and responsive layout",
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
    "id": "css-18",
    "chapter": 5,
    "title": "Final card",
    "theory": "Combine typography, color and layout.",
    "prompt": "Set .card padding 16px, background #f0f8ff, radius 10px; .row flex with gap 8px.",
    "hint": "Combine typography, color and layout.",
    "topic": "Flexbox and responsive layout",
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
  },
  {
    "id": "css-31",
    "chapter": 5,
    "title": "Flex wrapping",
    "theory": "flex-wrap allows items to continue onto another line when space runs out.",
    "prompt": "Make .row flex with flex-wrap wrap.",
    "hint": "flex-wrap allows items to continue onto another line when space runs out.",
    "topic": "Flexbox and responsive layout",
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
        "style": "flexWrap",
        "value": "wrap"
      }
    ]
  },
  {
    "id": "css-32",
    "chapter": 5,
    "title": "Flexible sizing",
    "theory": "flex-grow controls how items share available space.",
    "prompt": "Make .row flex; set its buttons flex-grow 1.",
    "hint": "flex-grow controls how items share available space.",
    "topic": "Flexbox and responsive layout",
    "language": "css",
    "starter": "/* Write your CSS here */",
    "checks": [
      {
        "selector": ".row",
        "style": "display",
        "value": "flex"
      },
      {
        "selector": ".row button:first-child",
        "style": "flexGrow",
        "value": "1"
      },
      {
        "selector": ".row button:last-child",
        "style": "flexGrow",
        "value": "1"
      }
    ]
  },
  {
    "id": "html-01",
    "chapter": 1,
    "title": "Heading",
    "theory": "Use h1 for the main title.",
    "prompt": "Create an h1 with text Expedition log.",
    "hint": "Use h1 for the main title.",
    "topic": "Elements and media",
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
    "topic": "Elements and media",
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
    "topic": "Elements and media",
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
    "id": "html-05",
    "chapter": 1,
    "title": "Unordered list",
    "theory": "ul and li represent an unordered list.",
    "prompt": "List Rope and Map in an unordered list.",
    "hint": "ul and li represent an unordered list.",
    "topic": "Elements and media",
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
    "chapter": 1,
    "title": "Ordered list",
    "theory": "ol represents a sequence.",
    "prompt": "List Pack then Depart in an ordered list.",
    "hint": "ol represents a sequence.",
    "topic": "Elements and media",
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
    "chapter": 1,
    "title": "Fragment link",
    "theory": "Fragment links target an element's id.",
    "prompt": "Link Supplies to #supplies and create that section.",
    "hint": "Fragment links target an element's id.",
    "topic": "Elements and media",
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
    "id": "html-19",
    "chapter": 1,
    "title": "Illustration and alternative text",
    "theory": "Images require useful alternative text when they convey information. The classroom provides a local illustration named quest-map.svg.",
    "prompt": "Create an img with src quest-map.svg and alt Trail map.",
    "hint": "Images require useful alternative text when they convey information. The classroom provides a local illustration named quest-map.svg.",
    "topic": "Elements and media",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "img",
        "attr": "alt",
        "value": "Trail map"
      },
      {
        "selector": "img",
        "attr": "data-course-asset",
        "value": "quest-map.svg"
      }
    ]
  },
  {
    "id": "html-20",
    "chapter": 1,
    "title": "Inline code",
    "theory": "Use code to distinguish a short code fragment within explanatory text.",
    "prompt": "Create a paragraph containing a code element with text print().",
    "hint": "Use code to distinguish a short code fragment within explanatory text.",
    "topic": "Elements and media",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "p code",
        "text": "print()"
      }
    ]
  },
  {
    "id": "html-04",
    "chapter": 2,
    "title": "Hierarchy",
    "theory": "Heading levels form an outline.",
    "prompt": "Create h1 Camp and h2 Supplies.",
    "hint": "Heading levels form an outline.",
    "topic": "Document structure",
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
    "id": "html-08",
    "chapter": 2,
    "title": "Description list",
    "theory": "dl combines terms and definitions.",
    "prompt": "Define Elevation as Height above sea level.",
    "hint": "dl combines terms and definitions.",
    "topic": "Document structure",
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
    "id": "html-13",
    "chapter": 2,
    "title": "Table",
    "theory": "Use th for headers and td for data.",
    "prompt": "Create a table with headers Item and Count and row Rope and 3.",
    "hint": "Use th for headers and td for data.",
    "topic": "Document structure",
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
    "id": "html-21",
    "chapter": 2,
    "title": "Page title",
    "theory": "The title element identifies a document in browser tabs and bookmarks. It belongs in the head, not the visible page body.",
    "prompt": "Create a title Base Camp Log and an h1 Expedition journal.",
    "hint": "The title element identifies a document in browser tabs and bookmarks. It belongs in the head, not the visible page body.",
    "topic": "Document structure",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "head title",
        "text": "Base Camp Log"
      },
      {
        "selector": "h1",
        "text": "Expedition journal"
      }
    ]
  },
  {
    "id": "html-22",
    "chapter": 2,
    "title": "Group related content",
    "theory": "Use div for a generic block when no semantic element describes it better. Classes allow related groups to be styled.",
    "prompt": "Create a div with class notice containing h2 Update and a paragraph.",
    "hint": "Use div for a generic block when no semantic element describes it better. Classes allow related groups to be styled.",
    "topic": "Document structure",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "div.notice h2",
        "text": "Update"
      },
      {
        "selector": "div.notice p"
      }
    ]
  },
  {
    "id": "html-14",
    "chapter": 3,
    "title": "Text field",
    "theory": "Label for matches input id.",
    "prompt": "Create label Call sign for callsign and text input id callsign.",
    "hint": "Label for matches input id.",
    "topic": "Forms and inputs",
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
    "chapter": 3,
    "title": "Required email",
    "theory": "required indicates a mandatory field.",
    "prompt": "Create required email input id contact with label Email.",
    "hint": "required indicates a mandatory field.",
    "topic": "Forms and inputs",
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
    "chapter": 3,
    "title": "Select",
    "theory": "A select presents a list of options.",
    "prompt": "Create select id route with North then South options.",
    "hint": "A select presents a list of options.",
    "topic": "Forms and inputs",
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
    "chapter": 3,
    "title": "Button",
    "theory": "Button type button prevents accidental form submission.",
    "prompt": "Create button type button labeled Start mission.",
    "hint": "Button type button prevents accidental form submission.",
    "topic": "Forms and inputs",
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
    "id": "html-23",
    "chapter": 3,
    "title": "Radio choices",
    "theory": "Radio inputs with a shared name form one mutually exclusive choice group. Associate each input with a label.",
    "prompt": "Create two radio inputs named route, values north and south, with labels North and South.",
    "hint": "Radio inputs with a shared name form one mutually exclusive choice group. Associate each input with a label.",
    "topic": "Forms and inputs",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "input[type=radio][name=route]",
        "count": 2
      },
      {
        "selector": "input#north",
        "attr": "value",
        "value": "north"
      },
      {
        "selector": "input#south",
        "attr": "value",
        "value": "south"
      },
      {
        "selector": "label[for=north]",
        "text": "North"
      },
      {
        "selector": "label[for=south]",
        "text": "South"
      }
    ]
  },
  {
    "id": "html-24",
    "chapter": 3,
    "title": "Independent choices",
    "theory": "Checkboxes are useful when several options can be selected independently.",
    "prompt": "Create two checkboxes with ids map and water, labeled Map and Water.",
    "hint": "Checkboxes are useful when several options can be selected independently.",
    "topic": "Forms and inputs",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "input#map[type=checkbox]"
      },
      {
        "selector": "input#water[type=checkbox]"
      },
      {
        "selector": "label[for=map]",
        "text": "Map"
      },
      {
        "selector": "label[for=water]",
        "text": "Water"
      }
    ]
  },
  {
    "id": "html-25",
    "chapter": 3,
    "title": "Multiline form field",
    "theory": "Textarea accepts multiline text. A label and a named field make the form understandable and useful.",
    "prompt": "Create a form containing a labeled textarea id notes, name notes, and submit button Save notes.",
    "hint": "Textarea accepts multiline text. A label and a named field make the form understandable and useful.",
    "topic": "Forms and inputs",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "form label",
        "text": "Notes",
        "attr": "for",
        "value": "notes"
      },
      {
        "selector": "form textarea#notes",
        "attr": "name",
        "value": "notes"
      },
      {
        "selector": "form button",
        "text": "Save notes",
        "attr": "type",
        "value": "submit"
      }
    ]
  },
  {
    "id": "html-26",
    "chapter": 3,
    "title": "Fieldset grouping",
    "theory": "Fieldset groups related form controls and legend labels that group.",
    "prompt": "Create a fieldset with legend Contact and a labeled email input id email.",
    "hint": "Fieldset groups related form controls and legend labels that group.",
    "topic": "Forms and inputs",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "fieldset legend",
        "text": "Contact"
      },
      {
        "selector": "fieldset label",
        "text": "Email",
        "attr": "for",
        "value": "email"
      },
      {
        "selector": "fieldset input#email[type=email]"
      }
    ]
  },
  {
    "id": "html-09",
    "chapter": 4,
    "title": "Landmarks",
    "theory": "nav and main define page landmarks.",
    "prompt": "Create nav with Home link to #home and main id home.",
    "hint": "nav and main define page landmarks.",
    "topic": "Semantic HTML",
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
    "chapter": 4,
    "title": "Article",
    "theory": "Article groups self-contained content.",
    "prompt": "Create an article with h2 Ridge report and a paragraph.",
    "hint": "Article groups self-contained content.",
    "topic": "Semantic HTML",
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
    "chapter": 4,
    "title": "Time",
    "theory": "datetime encodes a date.",
    "prompt": "Create time text July 4 with datetime 2026-07-04.",
    "hint": "datetime encodes a date.",
    "topic": "Semantic HTML",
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
    "chapter": 4,
    "title": "Disclosure",
    "theory": "details and summary provide a native disclosure.",
    "prompt": "Create details with summary Route notes and paragraph Bring water.",
    "hint": "details and summary provide a native disclosure.",
    "topic": "Semantic HTML",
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
    "id": "html-18",
    "chapter": 4,
    "title": "Field page",
    "theory": "Combine semantic landmarks and headings.",
    "prompt": "Create header h1 Base camp, main h2 Supplies and list of two items, footer End of log.",
    "hint": "Combine semantic landmarks and headings.",
    "topic": "Semantic HTML",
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
    "id": "html-27",
    "chapter": 4,
    "title": "Figure and caption",
    "theory": "Figure groups a self-contained illustration with its caption. A caption explains context while alt describes the image.",
    "prompt": "Create a figure containing the local quest-map.svg image with alt Trail map and caption Northern route.",
    "hint": "Figure groups a self-contained illustration with its caption. A caption explains context while alt describes the image.",
    "topic": "Semantic HTML",
    "language": "html",
    "starter": "<!-- Write your markup here -->",
    "checks": [
      {
        "selector": "figure img",
        "attr": "data-course-asset",
        "value": "quest-map.svg"
      },
      {
        "selector": "figure img",
        "attr": "alt",
        "value": "Trail map"
      },
      {
        "selector": "figure figcaption",
        "text": "Northern route"
      }
    ]
  }
];
export const webTopics={"html":["Elements and media","Document structure","Forms and inputs","Semantic HTML"],"css":["Selectors","Visual properties","Box model","Layout and positioning","Flexbox and responsive layout"]};
export const cssFixture='<article class="card"><h2 id="camp-title">Base camp</h2><p>Plan the next expedition.</p><span class="tag open">OPEN</span><div class="row"><button>Map</button><button>Gear</button></div></article>';
