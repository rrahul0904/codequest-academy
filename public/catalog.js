export const courses=[
  {
    "id": "intermediate-java",
    "title": "Intermediate Java",
    "category": "Programming",
    "available": false
  },
  {
    "id": "gen-ai",
    "title": "Generative AI",
    "category": "AI",
    "available": false
  },
  {
    "id": "python",
    "title": "Python",
    "category": "Programming",
    "available": true
  },
  {
    "id": "html",
    "title": "HTML",
    "category": "Web",
    "available": true
  },
  {
    "id": "css",
    "title": "CSS",
    "category": "Web",
    "available": true
  },
  {
    "id": "javascript",
    "title": "JavaScript",
    "category": "Web",
    "available": true
  },
  {
    "id": "command-line",
    "title": "Command Line",
    "category": "Tools",
    "available": false
  },
  {
    "id": "git",
    "title": "Git & GitHub",
    "category": "Tools",
    "available": false
  },
  {
    "id": "react",
    "title": "React",
    "category": "Web",
    "available": false
  },
  {
    "id": "intermediate-python",
    "title": "Intermediate Python",
    "category": "Programming",
    "available": false
  },
  {
    "id": "numpy",
    "title": "NumPy",
    "category": "Data",
    "available": false
  },
  {
    "id": "sql",
    "title": "SQL",
    "category": "Data",
    "available": true
  },
  {
    "id": "intermediate-javascript",
    "title": "Intermediate JavaScript",
    "category": "Web",
    "available": false
  },
  {
    "id": "p5js",
    "title": "p5.js",
    "category": "Creative",
    "available": false
  },
  {
    "id": "cpp",
    "title": "C++",
    "category": "Programming",
    "available": false
  },
  {
    "id": "java",
    "title": "Java",
    "category": "Programming",
    "available": false
  },
  {
    "id": "nodejs",
    "title": "Node.js",
    "category": "Web",
    "available": false
  },
  {
    "id": "data-structures-algorithms",
    "title": "Data Structures & Algorithms",
    "category": "Programming",
    "available": false
  },
  {
    "id": "phaser",
    "title": "Phaser",
    "category": "Creative",
    "available": false
  },
  {
    "id": "pandas",
    "title": "Pandas",
    "category": "Data",
    "available": false
  },
  {
    "id": "machine-learning",
    "title": "Machine Learning",
    "category": "Data",
    "available": false
  },
  {
    "id": "github-copilot",
    "title": "GitHub Copilot",
    "category": "AI",
    "available": false
  },
  {
    "id": "lua",
    "title": "Lua",
    "category": "Creative",
    "available": false
  },
  {
    "id": "matplotlib",
    "title": "Matplotlib",
    "category": "Data",
    "available": false
  },
  {
    "id": "c-sharp",
    "title": "C#",
    "category": "Programming",
    "available": false
  },
  {
    "id": "ui-ux",
    "title": "UI/UX Design",
    "category": "Creative",
    "available": false
  }
];
export const journeys=[
  {
    "name": "Web Development",
    "ids": [
      "html",
      "css",
      "javascript",
      "command-line",
      "git",
      "intermediate-javascript",
      "nodejs",
      "react"
    ]
  },
  {
    "name": "Data Science",
    "ids": [
      "python",
      "sql",
      "numpy",
      "pandas",
      "matplotlib",
      "machine-learning"
    ]
  },
  {
    "name": "Artificial Intelligence",
    "ids": [
      "python",
      "gen-ai"
    ]
  }
];
const beginners=new Set(["python","html","css","javascript","command-line","sql","cpp","java","pandas","c-sharp","ui-ux"]);const certificates=new Set(["python","html","css","javascript","react","cpp","java","c-sharp"]);for(const c of courses){c.difficulty=beginners.has(c.id)?"Beginner":"Intermediate";c.certificatePath=certificates.has(c.id)}
export function filterCourses(query="",category="All",difficulty="All"){const q=query.trim().toLowerCase();return courses.filter(c=>(category==="All"||c.category===category||category==="Python"&&["python","intermediate-python"].includes(c.id))&&(difficulty==="All"||c.difficulty===difficulty)&&c.title.toLowerCase().includes(q));}
