export const num = (n) => String(n).padStart(2, "0");
export const person = {
  name: "D Chaitanya Abhinav Reddy",
  title: "Software Development Engineer",
  company: "Quantrium",
  introduction:
    "I build full-stack applications with Python, FastAPI, Vue and React. My work at Quantrium includes tools for reviewing documents, bookmarking video and managing access across teams.",
  bio: "I grew up in Kanigiri and graduated from IIITDM Kancheepuram in 2026 with a BTech in Computer Science and Engineering.",
  email: "abhinavreddyd2005@gmail.com",
  links: {
    LinkedIn:
      "https://www.linkedin.com/in/d-chaitanya-abhinav-reddy-b6897230a/",
    GitHub: "https://github.com/Abhinavd1605",
    Résumé: "/Abhinav_Reddy_Resume.pdf",
  },
  award:
    "In 2025, I placed first at my college and 38th nationally in Naukri’s Engineers Ring of Honor.",
  jobs: [
    {
      date: "Current",
      role: "Software Development Engineer",
      company: "Quantrium",
      description: "I work on full-stack software at quantrium.ai.",
    },
    {
      date: "Started October 2025",
      role: "Software Engineering Intern",
      company: "Quantrium Tech",
      description:
        "I built a Vue 3 document viewer with PDF.js, inline comments backed by FastAPI and MongoDB, and a video player with timestamp bookmarks. I also implemented role-based access with Casbin and OAuth 2.0 single sign-on.",
    },
    {
      date: "May – July 2025",
      role: "Web Developer Intern",
      company: "Kraf Technologies",
      description:
        "I built React and FastAPI features for PerformX and developed an employee management system. Refactoring queries and adding database indexes reduced API response times by 25%.",
    },
    {
      date: "2022 – 2026",
      role: "BTech · Computer Science and Engineering",
      company: "IIITDM Kancheepuram",
      description:
        "CGPA 8.2/10. My coursework included algorithms, operating systems, databases, networks and machine learning.",
    },
    {
      date: "2020 – 2022",
      role: "Intermediate · MPC",
      company: "Sri Chaitanya Junior College, Vijayawada",
      description: "Mathematics, physics and chemistry · 96.1%.",
    },
    {
      date: "Class 10",
      role: "Secondary school",
      company: "Sri Chaitanya School, Kanigiri",
      description: "Grade 10.0/10.",
    },
  ],
};
export const principles = [
  ["Languages", "Python, TypeScript, JavaScript, C++, C and Java."],
  [
    "Backend",
    "FastAPI, Node.js, Express, REST APIs, OAuth 2.0, single sign-on and Casbin.",
  ],
  ["Frontend", "Vue 3, React, Three.js, Tailwind CSS, HTML and CSS."],
  [
    "AI and machine learning",
    "Retrieval-augmented generation, Pinecone, Groq, Gemini, OpenAI, TensorFlow, PyTorch and speech processing.",
  ],
  ["Databases", "MongoDB, PostgreSQL and MySQL."],
  [
    "Cloud and delivery",
    "Google Cloud, GKE, Docker, Vercel, Render, Git, unit testing and CI/CD.",
  ],
];
export const projects = [
  {
    concept: "CrewMind.ai",
    category: "Industrial AI",
    description: "Frontline assistant",
    year: "August 2025",
    color: "#285b56",
    problem:
      "A frontline worker may need an answer from a long manual while standing beside the equipment.",
    human:
      "A phone can be easier to reach than a keyboard on the shop floor. The assistant supports text, voice and mobile push-to-talk.",
    journey: "Scan QR code → Ask a question → Hear the answer",
    action: "Pair phone",
    architecture:
      "The retrieval pipeline ingests PDFs and text, creates embeddings with Gemini and looks up relevant passages in Pinecone. Groq generates a reply that streams back through the API.",
    system:
      "React, TypeScript, Three.js, Python, FastAPI, PostgreSQL, Pinecone, Gemini, Groq and Deepgram.",
    solution:
      "A Three.js digital twin sits alongside the conversation. A QR code connects a phone for push-to-talk, and Deepgram reads replies aloud.",
    outcome:
      "I built a 3D industrial assistant that answers questions about technical documents. I deployed the frontend on Vercel and the backend on Render.",
    repo: "https://github.com/Abhinavd1605/frontline-aura",
  },
  {
    concept: "EmotiCare.ai",
    category: "Conversational AI",
    description: "Emotional support",
    year: "March – April 2025",
    color: "#995337",
    problem:
      "A text-only chat can be limiting when someone would rather speak.",
    human:
      "The interface supports written messages and spoken input in the same conversation.",
    journey: "Choose input → Share a message → Receive a reply",
    action: "Select voice",
    architecture:
      "Deepgram transcribes speech. BERT classifies sentiment and emotion, while Gemini generates conversational responses. FastAPI serves the chat and analysis endpoints.",
    system:
      "Python, FastAPI, React, TypeScript, BERT, Deepgram, Gemini and shadcn/ui.",
    solution:
      "The web app connects voice transcription and text analysis to a shared chat interface.",
    outcome:
      "I built a web companion for text and voice conversations, with sentiment analysis that runs in under a second on the critical classification path.",
    repo: "https://github.com/Abhinavd1605/Final-EmotiCare",
  },
  {
    concept: "DoneIt",
    category: "Productivity",
    description: "Task manager",
    year: "March 2025",
    color: "#803c3a",
    problem:
      "A list of task names alone leaves out urgency, timing and progress.",
    human:
      "People can plan when a task starts and ends, set its priority and track completion.",
    journey: "Plan a task → Complete it → Redeem points",
    action: "Complete task",
    architecture:
      "Task records carry start and end times and a priority. Completing a task earns points that can be exchanged for rewards.",
    system:
      "Task scheduling, priorities, completion tracking and a points-based rewards catalogue.",
    solution:
      "Task completion connects everyday planning with badges, themes and other unlockable rewards.",
    outcome:
      "I built a task manager that lets users plan their day and earn points for finished work.",
  },
  {
    concept: "CodeFlow",
    category: "Developer tools",
    description: "Code editor",
    year: "February – March 2025",
    color: "#275e70",
    problem:
      "Switching between an editor and a separate console interrupts the edit-and-run cycle.",
    human:
      "Developers can inspect program output alongside the code that produced it.",
    journey: "Write code → Run program → Inspect output",
    action: "Show console",
    architecture:
      "The editor connects language selection and source input to an execution console that displays the resulting output.",
    system: "Python, C and C++ editing with an integrated execution console.",
    solution:
      "The workspace keeps the source editor and console together for quick iteration.",
    outcome:
      "I built CodeFlow Studio to write and run Python, C and C++ programs in one workspace.",
  },
  {
    concept: "Sentiment Analysis",
    category: "Machine learning",
    description: "Text classification",
    year: "January 2025",
    color: "#74522a",
    problem:
      "Individual positive or negative labels make it difficult to see patterns across many comments.",
    human:
      "Users can check a single prediction or examine broader trends in a collection of text.",
    journey: "Enter text → Classify sentiment → Explore trends",
    action: "Show trends",
    architecture:
      "A Flask web app classifies submitted text as positive or negative and presents aggregate results through charts and word clouds.",
    system:
      "Flask, Tailwind CSS, real-time text classification and data visualization.",
    solution:
      "Dynamic charts show sentiment distribution. Word clouds highlight recurring terms.",
    outcome:
      "I built a sentiment analysis system that turns individual predictions into a visual overview of trends.",
  },
  {
    concept: "Faculty Management",
    category: "Academic software",
    description: "Faculty availability",
    year: "April – May 2024",
    color: "#4f496f",
    problem:
      "Academic administrators need a shared way to keep faculty availability up to date.",
    human:
      "A central availability record gives staff one place to check schedules.",
    journey: "Find faculty → Check availability → Update record",
    action: "Mark available",
    architecture:
      "Flask handles requests from the web application. MySQL stores the records used to manage faculty availability.",
    system: "Flask and MySQL.",
    solution:
      "The application brings faculty availability and administrative updates into a single web interface.",
    outcome:
      "I developed a web application for managing faculty availability in an academic setting.",
  },
].map((p, i) => ({
  ...p,
  title: p.concept,
  id: num(i + 1),
  gallery: [],
  interaction:
    "In this illustration, select “" +
    p.action +
    "” to toggle the check mark. The preview does not change live data.",
}));
