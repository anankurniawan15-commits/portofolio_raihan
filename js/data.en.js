/* ==========================================================================
   DATA.EN — terjemahan bahasa Inggris untuk isi data.js.
   Hanya teks yang berubah; struktur, link, dan gambar tetap diambil dari data.js.
   - Objek  → digabung per properti
   - Array  → digabung per urutan (index), atau per id/slug/key bila ditulis sebagai objek
   ========================================================================== */
const PORTFOLIO_EN = {
  profile: {
    role: "Informatics Student",
    position: "Informatics Lab Assistant",
    roles: ["Python Developer", "NLP Enthusiast", "Informatics Lab Assistant", "Data Science Learner"],
    university: "Gunadarma University",
    location: "Depok, West Java",
    tagline:
      "Informatics student at Gunadarma University and Informatics Lab Assistant focused on Python, data science, and Natural Language Processing. I enjoy turning raw data into useful models, and I love sharing knowledge through teaching.",
    about: [
      "I am an active Informatics student at Gunadarma University with a strong interest in programming and information technology. Python is my main language, especially for data processing, machine learning, and NLP.",
      "Outside class, I am active in the Academic Division of the Informatics Engineering Student Association and have served on five event committees, from field coordinator at DevLaunch 2026 to Python instructor at Inspection Controlling. I am also a CodeFest 4.0 Programming Competition finalist, a member of the Ministry of Finance's Komunita, and now an Informatics Lab Assistant."
    ],
    stats: [
      { label: "Current GPA" },
      { label: "Committees" },
      { label: "Certificates" },
      { label: "Competition finalist" }
    ]
  },

  education: [
    { school: "Gunadarma University", degree: "Bachelor of Informatics", period: "Sep 2024 – Present", note: "Current GPA 3.94 / 4.00" }
  ],

  interests: [
    { label: "Natural Language Processing" },
    { label: "Data Science" },
    { label: "Artificial Intelligence" },
    { label: "Python Programming" },
    { label: "Teaching & Mentoring" },
    { label: "Computer Networking" }
  ],

  skillCategories: ["Programming", "Data & AI", "Tools", "Networking", "Soft Skills"],
  skills: [
    { name: "Python", cat: "Programming" },
    { name: "Natural Language Processing", cat: "Data & AI" },
    { name: "Machine Learning", cat: "Data & AI" },
    { name: "Data Preprocessing", cat: "Data & AI" },
    { name: "Data Science", cat: "Data & AI" },
    { name: "Artificial Intelligence", cat: "Data & AI" },
    { name: "Google Colab", cat: "Tools" },
    { name: "Jupyter Notebook", cat: "Tools" },
    { name: "Internet Networking Basics", cat: "Networking" },
    { name: "Effective Communication", cat: "Soft Skills" },
    { name: "Teamwork", cat: "Soft Skills" },
    { name: "Teaching & Mentoring", cat: "Soft Skills" },
    { name: "Problem Solving", cat: "Soft Skills" },
    { name: "Time Management", cat: "Soft Skills" },
    { name: "Adaptability", cat: "Soft Skills" }
  ],

  projects: {
    "nlp-kesehatan-reproduksi": {
      title: "Women's Reproductive Health Prediction",
      period: "Apr – Aug 2026",
      summary:
        "An NLP model that reads text data to support predictions related to women's reproductive health, from preprocessing all the way to machine learning modelling.",
      overview:
        "This project was built at Tax Center 2026. The goal was to develop a Natural Language Processing model that can make predictions related to women's reproductive health based on text data.",
      problem:
        "Reproductive health information often comes as free, unstructured text, which is hard to analyse directly without proper cleaning and representation.",
      solution:
        "I built an NLP pipeline in Python: the text is cleaned and processed first, then converted into numerical representations used to train a machine learning model that produces predictions.",
      features: [
        "Text preprocessing: data cleaning, normalisation, and tokenisation",
        "Turning text into numerical features for the model",
        "Training and evaluating a machine learning model",
        "Automatic predictions from new text input"
      ],
      process: [
        "Understanding the needs and context of the reproductive health data",
        "Exploring and cleaning the text dataset",
        "Feature extraction and model selection",
        "Training, evaluating, and improving the model",
        "Documenting and presenting the results"
      ],
      challenges: [
        "Diverse, inconsistent free text that required careful preprocessing",
        "Handling a sensitive health topic responsibly during data processing",
        "Choosing a text representation that balances accuracy and simplicity"
      ],
      result:
        "An end-to-end NLP pipeline that produces predictions from text data, and hands-on experience applying machine learning to a real problem in the health domain."
    },
    "raihan-ai-assistant": {
      title: "Raihan AI Assistant",
      category: "AI Chatbot",
      context: "Personal project",
      summary:
        "The AI chatbot in the corner of this website. It answers questions about my skills, projects, and experience by sticking to the portfolio data instead of making things up.",
      overview:
        "A virtual assistant built into this portfolio. Visitors, especially recruiters, can ask questions directly without reading the whole page.",
      problem:
        "Recruiters have limited time. A static portfolio forces them to dig for the information they need on their own.",
      solution:
        "A lightweight chat widget on the frontend that calls a serverless function. The function builds a system prompt from the portfolio data (grounding) and forwards it to a language model, so the API key stays safe on the server.",
      features: [
        "Answers grounded in the same portfolio data shown on the website",
        "Quick suggested questions for recruiters",
        "Keyword-based fallback mode when the API is unavailable",
        "API key kept on the server, never sent to the browser"
      ],
      process: [
        "Designing the conversation flow and frequently asked questions",
        "Building a responsive chat bubble UI",
        "Writing the serverless function and system prompt",
        "Adding an offline fallback and message length limits"
      ],
      challenges: [
        "Preventing the model from inventing information outside the data",
        "Keeping answers short and relevant",
        "Securing the API key on a static website"
      ],
      result:
        "Visitors get answers about me within seconds, and the chatbot doubles as a live demo of my skills in AI."
    }
  },

  experience: [
    { period: "Sep 2024 – Present", title: "Bachelor of Informatics Student", org: "Gunadarma University",
      desc: "Studying Informatics with a current GPA of 3.94/4.00, focusing on programming, data, and artificial intelligence.",
      tags: ["Informatics", "GPA 3.94"] },
    { period: "Oct 2025 – Aug 2026", title: "Academic Division Member",
      org: "Informatics Engineering Student Association (HIMTI) · 2025/2026 Term",
      desc: "Took part in planning and running academic activities for students, supported competency development, and was actively involved in coordinating the association's internal events.",
      tags: ["Organization", "Academic", "Coordination"] },
    { period: "Apr – Aug 2026", title: "NLP Project Developer",
      desc: "Developed an NLP model for predictions related to women's reproductive health, including data preprocessing and applying machine learning.",
      tags: ["NLP", "Machine Learning", "Python"] },
    { period: "2026 – Present", title: "Informatics Lab Assistant", org: "Gunadarma University",
      desc: "Helping students understand the material and run their practicum sessions in the Informatics Laboratory, and guiding them while they work on lab assignments.",
      tags: ["Lab Assistant", "Practicum", "Mentoring"] },
    { title: "Komunita Member & Economic Championship Kick-Off Participant",
      org: "Komunita (#UangKita Community) · Ministry of Finance of Indonesia",
      desc: "Attended the Komunita Economic Championship 2026 Kick-Off themed \"The Future Asset Manager: Enlightening & Optimizing Asset to Empower Fiscal\" at the headquarters of the State Asset Management Agency (LMAN) on 24 September 2026.",
      tags: ["Community", "Economics & Fiscal", "Ministry of Finance"] }
  ],

  organizations: {
    himti: {
      name: "Informatics Engineering Student Association",
      role: "Academic Division Member", place: "Gunadarma University", period: "2025/2026 Term",
      desc: "In the association, I take part in student academic activities and five event committees: field coordinator twice at DevLaunch 2026, instructor twice, and once in the equipment division.",
      facts: ["5 committees", "2 committee certificates", "Field coordinator"],
      activities: [
        { title: "HIMTI Academic Division Member", role: "Member", period: "Oct 2025 – Aug 2026", place: "Gunadarma University",
          desc: "Planning and running academic activities for students, supporting competency development, and helping coordinate the association's internal events." }
      ]
    },
    aslab: {
      short: "Lab Assistant",
      name: "Informatics Laboratory",
      role: "Informatics Lab Assistant", place: "Gunadarma University", period: "2026 – Present",
      desc: "Trusted to serve as an Informatics Lab Assistant. I accompany students during practicum sessions, help them understand the material, and support them while they work on lab assignments.",
      facts: ["Active role", "Practicum support", "Student mentoring"],
      activities: [
        { title: "Informatics Lab Assistant", role: "Assistant", period: "2026 – Present", place: "Informatics Laboratory, Gunadarma University",
          desc: "Part of the 2026 Informatics Laboratory assistant team.",
          points: ["Accompanying students throughout practicum sessions", "Helping students understand the practicum material", "Supporting students while they work on lab assignments"] }
      ]
    },
    komunita: {
      name: "Komunita · #UangKita Community",
      role: "Komunita Member", place: "Ministry of Finance of Indonesia",
      desc: "A state finance education community run by the Ministry of Finance of Indonesia. I attended the Komunita Economic Championship 2026 Kick-Off themed \"The Future Asset Manager\" at the headquarters of the State Asset Management Agency (LMAN) on 24 September 2026.",
      facts: ["Economic Championship 2026 Kick-Off", "LMAN Headquarters", "Participant certificate"],
      activities: [
        { role: "Participant", place: "State Asset Management Agency (LMAN) Headquarters",
          desc: "Joined the Komunita economic competition kick-off with other participants at the LMAN Headquarters, Ministry of Finance of Indonesia." },
        { title: "Komunita Member", role: "Member", place: "Ministry of Finance of Indonesia",
          desc: "Registered member of the #UangKita Community, a state finance education community. This membership e-card is required to join Komunita activities." }
      ]
    }
  },

  committees: {
    "devlaunch-educamp": {
      role: "Field Coordinator", period: "18 – 26 May 2026", place: "Online via Zoom",
      desc: "Coordinated the data science webinar and bootcamp: managed the event flow, participants, committee members, and technical needs throughout the online sessions."
    },
    "devlaunch-cp": {
      role: "Field Coordinator", period: "4 July 2026", place: "Campus J6, Gunadarma University",
      desc: "Led field coordination during the competition: supervised participants, committee members, and technical readiness so the event ran on schedule and by the rules."
    },
    "inspection-controlling": {
      theme: "HIMTI academic program", role: "Academic Lead (Instructor)", period: "Dec 2025", place: "Gunadarma University",
      desc: "Delivered Python material to participants, guided them during hands-on practice, and evaluated how well they understood the material."
    },
    "ti-peduli": {
      event: "Informatics Engineering Cares (TI Peduli)", theme: "HIMTI community service program", role: "Instructor", period: "2025/2026 Term", place: "HIMTI social activity",
      desc: "Taught and shared knowledge with the young participants in the association's community service program."
    },
    himticup: {
      theme: "HIMTI inter-student tournament", role: "Equipment Division", period: "2025/2026 Term", place: "Gunadarma University",
      desc: "Prepared and managed the tournament's equipment needs, from preparation until the event ended."
    }
  },

  idCards: [
    { role: "Academic Division Member", note: "Informatics Engineering Student Association, Gunadarma University" },
    { strapText: "LAB ASSISTANT • 2026 • ", title: "Lab Assistant", role: "Informatics Lab Assistant", note: "Informatics Laboratory, Gunadarma University" },
    { role: "#UangKita Community Member", note: "State finance education community, Ministry of Finance of Indonesia" }
  ],

  awards: [
    { title: "Programming Competition Finalist",
      desc: "Reached the final round of the CodeFest 4.0 programming competition organised by Gunadarma I/O, competing to solve algorithm and programming problems." }
  ],

  certCategories: {
    pelatihan: { label: "Training" },
    kepanitiaan: { label: "Committee" },
    lomba: { label: "Competition" },
    seminar: { label: "Seminar" },
    komunitas: { label: "Community" }
  },
  certificates: {
    "pelatihan-fundamental-python": { local: "Python Programming Fundamentals", issuer: "Gunadarma University",
      subjects: ["Using the Python programming language", "Python statement syntax rules", "Variables, data types, and operators", "Sequence, selection, and loop structures", "Websites and frameworks, Flask basics", "MySQL databases with XAMPP", "Connecting Flask to MySQL and CRUD operations"] },
    "pelatihan-fundamental-data-science": { local: "Introduction to Data Science", issuer: "Gunadarma University", date: "16 – 21 June 2025",
      subjects: ["Introduction, elements, and matrix operations", "Variables, objects, and classes", "Working with data in Python", "NumPy and Pandas libraries", "Preparing people and tools for AI development", "Applications and challenges of AI", "Data science development methodology and steps"] },
    "pelatihan-data-understanding-python": { local: "Understanding Data with Python", issuer: "Gunadarma University",
      subjects: ["Tools for data science projects", "Data collection", "Exploring data with statistical methods", "Exploring data with visualisation"] },
    "kepanitiaan-devlaunch-educamp": { title: "DevLaunch 2026 Bootcamp Committee", local: "Certificate of Appreciation", issuer: "HIMTI Gunadarma University", date: "18 – 26 May 2026",
      desc: "Appreciation for contributing to the Bootcamp \"From Data to Prediction: Supervised Learning Path\", part of Developer Launching 2026." },
    "kepanitiaan-devlaunch-cp": { title: "Competitive Programming Field Coordinator", local: "Certificate of Appreciation", issuer: "HIMTI Gunadarma University",
      desc: "Appreciation as Field Coordinator of the Developer Launching 2026 Competitive Programming event at Campus J6, Gunadarma University." },
    "lomba-codefest-4": { title: "Finalist · Programming Competition", desc: "Finalist certificate of the CodeFest 4.0 programming competition." },
    "seminar-lsp-gunadarma": { title: "Competent Human Resources in the Industry 4.0 Era Seminar", local: "Certificate of Attendance", issuer: "Professional Certification Agency, Gunadarma University", topic: "Industry 4.0",
      desc: "Participant of the seminar \"Building Competent, Highly Competitive Human Resources in the Industry 4.0 Era\"." },
    "komunita-kickoff": { local: "Certificate of Appreciation · Participant", issuer: "Ministry of Finance of Indonesia",
      desc: "Participant of the event themed \"The Future Asset Manager: Enlightening & Optimizing Asset to Empower Fiscal\" at the LMAN Headquarters." }
  },

  recap: [
    { title: "Bachelor of Informatics Student", org: "Gunadarma University", role: "Student", period: "Sep 2024 – Present" },
    { title: "Competent Human Resources in the Industry 4.0 Era Seminar", org: "LSP Gunadarma University", role: "Participant" },
    { org: "Gunadarma University", role: "Trainee" },
    { org: "Gunadarma University", role: "Trainee", period: "16 – 21 June 2025" },
    { org: "Gunadarma University", role: "Trainee" },
    { title: "Academic Division Member", org: "HIMTI Gunadarma University", role: "Member", period: "Oct 2025 – Aug 2026" },
    { title: "Informatics Engineering Cares (TI Peduli)", org: "HIMTI Gunadarma University", role: "Instructor", period: "2025/2026 Term" },
    { org: "HIMTI Gunadarma University", role: "Equipment Division", period: "2025/2026 Term" },
    { role: "Finalist" },
    { org: "HIMTI Gunadarma University", role: "Python Instructor", period: "Dec 2025" },
    { title: "Informatics Lab Assistant", org: "Informatics Laboratory, Gunadarma University", role: "Assistant", period: "2026 – Present" },
    { title: "Women's Reproductive Health Prediction (NLP)", role: "NLP Developer", period: "Apr – Aug 2026" },
    { org: "HIMTI Gunadarma University", role: "Field Coordinator", period: "18 – 26 May 2026" },
    { org: "HIMTI Gunadarma University", role: "Field Coordinator", period: "4 July 2026" },
    { title: "Komunita Member (#UangKita)", org: "Ministry of Finance of Indonesia", role: "Member" },
    { org: "Ministry of Finance of Indonesia · LMAN", role: "Participant" }
  ],

  frames: {
    cv: { note: "The CV is shown right inside the frame. If your browser can't display PDFs, open it in a new tab." },
    map: { label: "Campus Location", note: "Gunadarma University Campus D, Depok, where I study and work as a lab assistant." }
  },

  linkGroups: [
    { title: "My profiles", items: [
      { desc: "My project code and experiments" },
      { desc: "Professional profile and experience" },
      { label: "This portfolio's repo", desc: "Source code of the website you are viewing" },
      {}
    ] },
    { title: "Campus & laboratory", items: [
      { label: "Gunadarma University", desc: "Official campus website" },
      { label: "Informatics Engineering Laboratory", desc: "The lab where I work as an assistant" },
      { desc: "Student academic portal" },
      { desc: "The association's official account on X" }
    ] },
    { title: "Community", items: [
      { label: "Komunita (Ministry of Finance)", desc: "#UangKita Community, Ministry of Finance of Indonesia" },
      { desc: "State Asset Management Agency, the Kick-Off venue" }
    ] },
    { title: "Learning & tools", items: [
      { label: "Python Documentation", desc: "Official Python language reference" },
      { desc: "Python notebooks in the cloud" },
      { desc: "Notebooks for data experiments" },
      { desc: "Datasets and data science competitions" }
    ] }
  ],

  gallery: {
    "asisten-lab": { title: "Informatics Lab Assistant", photos: [["01", "Informatics Lab Assistants 2026"]] },
    "himti": { photos: [["01", "Group photo of the whole HIMTI 2025/2026 board"], ["02", "With HIMTI Division 1"]] },
    "educamp": { photos: [["01", "EduCamp webinar: Technical Skills in Demand"], ["02", "Bootcamp: Exploratory Data Analysis (EDA)"], ["03", "Bootcamp: the CRISP-DM methodology"], ["04", "Bootcamp: Logistic Regression classification algorithm"]] },
    "devlaunch-cp": { photos: [["01", "Group photo of the Competitive Programming committee and participants"], ["02", "Developer Launching 2026 committee"], ["03", "Overseeing the event at Campus J6"], ["04", "Committee coordination on site"], ["05", "Inside the competition room"], ["06", "Technical coordination between committee members"], ["07", "Group photo after the event"]] },
    "inspection-controlling": { photos: [["01", "Inspection Controlling teaching team"], ["02", "Guiding participants during practice"], ["03", "Material session with participants"], ["04", "Participants practising on their laptops"], ["05", "In the classroom"], ["06", "Helping participants while coding"], ["07", "The teaching team between sessions"]] },
    "ti-peduli": { title: "Informatics Engineering Cares", photos: [["01", "Group photo of the HIMTI committee and the young participants (children's faces blurred)"], ["02", "Teaching the young participants of TI Peduli"]] },
    "himticup": { photos: [["01", "Group photo of the HIMTICUP committee and participants"]] },
    "komunita": { title: "Komunita (Ministry of Finance)", photos: [["01", "Komunita Economic Championship 2026 Kick-Off at the LMAN Headquarters"], ["02", "At the State Asset Management Agency Headquarters"], ["03", "With fellow Komunita participants"]] }
  }
};

/* Gabungkan data dasar (Indonesia) dengan override bahasa lain. */
function mergePortfolio(base, ov) {
  if (ov === undefined || ov === null) return base;
  if (Array.isArray(base)) {
    if (Array.isArray(ov)) {
      const out = base.map((b, i) => (i < ov.length ? mergePortfolio(b, ov[i]) : b));
      for (let i = base.length; i < ov.length; i++) out.push(ov[i]);
      return out;
    }
    if (typeof ov === "object") {
      return base.map((b) => {
        const id = b && typeof b === "object" ? (b.id ?? b.slug ?? b.key) : undefined;
        return id !== undefined && ov[id] ? mergePortfolio(b, ov[id]) : b;
      });
    }
    return ov;
  }
  if (base && typeof base === "object" && typeof ov === "object" && !Array.isArray(ov)) {
    const out = { ...base };
    for (const k of Object.keys(ov)) out[k] = mergePortfolio(base[k], ov[k]);
    return out;
  }
  return ov;
}

if (typeof window !== "undefined") { window.PORTFOLIO_EN = PORTFOLIO_EN; window.mergePortfolio = mergePortfolio; }
if (typeof module !== "undefined" && module.exports) module.exports = { PORTFOLIO_EN, mergePortfolio };
