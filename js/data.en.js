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
    roles: ["AI & Computer Vision Developer", "Front End Developer", "Informatics Lab Assistant", "IoT & Robotics Enthusiast"],
    university: "Gunadarma University",
    location: "Depok, West Java",
    tagline:
      "Informatics student at Gunadarma University and Informatics Lab Assistant focused on Python, artificial intelligence, computer vision, and IoT. I enjoy turning ideas into systems people can use, and I love sharing knowledge through teaching.",
    about: [
      "I am an active Informatics student at Gunadarma University with a strong interest in programming and information technology. Python is my main language, especially for data processing, machine learning, and NLP.",
      "Outside class, I am active in the Academic Division of the Informatics Engineering Student Association and have served on five event committees, from field coordinator at DevLaunch 2026 to Python instructor at Inspection Controlling. In competitions, I won 3rd place in AI Innovation at KOMPRES 16 with ARMOR, received Honourable Mention 2 at UG-GBIC Festival 2026 with JejakPangan, and was a CodeFest 4.0 finalist. I now serve as an Informatics Lab Assistant and am deepening my robotics skills with the UG-VORTEX team."
    ],
    stats: [
      { label: "Current GPA" },
      { label: "Committees" },
      { label: "Certificates" },
      { label: "Competition awards" }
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
    { label: "Computer Networking" },
    { label: "Computer Vision" },
    { label: "IoT & Robotics" }
  ],

  skillCategories: ["Programming", "Data & AI", "Tools", "Networking", "Soft Skills", "Web", "IoT & Robotics"],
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
    { name: "Adaptability", cat: "Soft Skills" },
    { name: "Computer Vision (InsightFace)", cat: "Data & AI" },
    { name: "HTML & CSS", cat: "Web" },
    { name: "JavaScript", cat: "Web" },
    { name: "Three.js", cat: "Web" },
    { name: "Web Accessibility (WCAG)", cat: "Web" },
    { name: "ESP32 & Sensors", cat: "IoT & Robotics" },
    { name: "Wokwi Simulation", cat: "IoT & Robotics" },
    { name: "Line Follower Robot", cat: "IoT & Robotics" },
    { name: "Team Leadership", cat: "Soft Skills" }
  ],

  projects: {
    armor: {
      category: "AI & Computer Vision",
      context: "KOMPRES 16 · 3rd Place, AI Innovation",
      period: "Oct 2026",
      summary:
        "A multimodal AI Safety Gateway that checks requests to generative AI services before any content is created, to prevent misuse of a person's face and voice.",
      overview:
        "ARMOR (AI-Aware Identity Protection) is a multimodal AI Safety Gateway that protects faces and voices from generative AI misuse. This 4-person team project won 3rd place in the AI Innovation category at KOMPRES 16, Gunadarma University. I was the General Manager and also developed the AI computer vision system and the front end.",
      problem:
        "Generative AI lets anyone create realistic photos, videos, and voices of other people without consent, such as deepfake videos of officials used for scams. Existing solutions usually act only after the content has been created and spread.",
      solution:
        "ARMOR sits in front of generative AI services. Every image, video, or audio request is checked by five AI components (Face AI, Voice AI, Text Identity Matcher, Intent AI, and Risk AI), and a deterministic policy engine then decides ALLOW, REVIEW, or DENY, with reasons and suggestions.",
      features: [
        "Face AI for images and video: SCRFD detection and ArcFace embeddings (InsightFace), matched with cosine similarity",
        "Two layers of protection: general protection for everyone and personal protection through Identity Lock",
        "Consent inbox, trusted circle, and guardian mode for identity owners",
        "An auditable policy engine that explains every decision (ARMOR Explain)",
        "Output Guard and ARMOR Shield to label approved content",
        "Opt-in biometric database in line with Indonesia's Personal Data Protection Law"
      ],
      process: [
        "Defining the problem and leading task allocation as General Manager",
        "Early face recognition experiments with a public dataset",
        "Redesigning the system as an opt-in registry with the same enrollment and inference pipeline",
        "Building the Face AI and the front end",
        "Functional and security testing, and writing the proposal"
      ],
      challenges: [
        "Low real-world accuracy because gallery preprocessing differed from the inference pipeline",
        "Balancing identity protection with personal data protection principles",
        "Coordinating many AI components in a single decision flow"
      ],
      result:
        "Won 3rd place in the AI Innovation category at KOMPRES 16 (October 2026). The backend passed 46 automated pytest tests, including three end-to-end ALLOW, REVIEW, and DENY scenarios."
    },
    "cekguard-edu": {
      category: "Web App & Education",
      period: "Oct 2026",
      summary:
        "A smart and inclusive digital safety learning ecosystem. Students check suspicious comments, messages, links, YouTube videos, or phone call transcripts, then learn from that case.",
      overview:
        "CekGuard Edu is a web app for high school and university students, built by team Colokan (3 people) for the USB 2026 Software Development competition. Every check follows four steps: Detect, Explain, Learn, Act. I was the front end and UI/UX developer.",
      problem:
        "Students are exposed to online gambling promotions, phishing, and digital scams every day. Blocking only gives a \"dangerous\" label without an explanation, while digital literacy material is theoretical and not based on content students actually encounter.",
      solution:
        "Users paste the content they found. The system highlights risky indicators directly in the text, explains why at three language levels, turns the case into a practice question, and suggests safe actions and official reporting channels.",
      features: [
        "Comment and message checker (online gambling and scams) with normalisation of disguised text",
        "CekLink: a URL checker that never opens the link",
        "YouTube link and phone call transcript checkers",
        "Explanations at three language levels that can be read aloud",
        "Modules, quizzes from users' own cases, and an AI Tutor with an offline mode",
        "Teacher and institution dashboards, plus a full set of accessibility features"
      ],
      process: [
        "Creating a 13-panel interface mockup",
        "Building the multi-screen interface with plain HTML, CSS, and JavaScript",
        "Adding 3D graphics (Three.js) plus sound and text-to-speech (Web Audio and Web Speech API)",
        "Integrating a Claude-based AI Tutor with a local answer bank for offline mode",
        "Accessibility audits with axe-core and black-box testing with Playwright"
      ],
      challenges: [
        "Meeting WCAG contrast ratios without sacrificing the visual design",
        "Keeping the AI Tutor working without an AI connection",
        "Keeping the interface comfortable on 360 px phone screens"
      ],
      result:
        "The interface passed automated WCAG 2.2 AA audits with zero violations on 7 pages, and 25 of 25 black-box test scenarios passed. The URL checker was right on 28 of 30 samples, with no official site wrongly flagged."
    },
    jejakpangan: {
      category: "IoT & Digital Business",
      context: "UG-GBIC Festival 2026 · Honourable Mention 2",
      period: "Oct 2026",
      summary:
        "An IoT-based digital passport and food safety transparency system to prevent food poisoning in mass food production kitchens such as caterers.",
      overview:
        "JejakPangan is a business idea by team Jaga Piring (4 people) for UG-GBIC Festival 2026 in the Technology Products and Digital Business category, where it received Honourable Mention 2. I was the CEO (Product & Business) and helped design the sensor node. This project is what brought me back to robotics.",
      problem:
        "Mass food poisoning keeps happening. In catering kitchens, temperatures and times are still logged by hand, risks after cooking are not monitored, and the source of a problem is hard to trace when an incident occurs.",
      solution:
        "Every ingredient batch gets a QR-based digital passport that records its history at five control points. Sensor nodes automatically record temperature, humidity, and chiller door status, and a risk engine turns temperature and time exposure into a Safe, Caution, or Hold status.",
      features: [
        "QR food passport per batch, from receiving ingredients until the client receives the food",
        "ESP32 sensor nodes with DS18B20, SHT31, and a reed switch",
        "A risk engine based on HACCP principles with Safe, Caution, and Hold statuses",
        "A cook-to-consumption timer that involves the receiving client",
        "A consumer transparency page accessed by scanning a QR code"
      ],
      process: [
        "Researching food poisoning cases and the needs of catering kitchens",
        "Designing a three-layer architecture: devices, cloud, and transparency",
        "Designing the ESP32 sensor node and simulating the circuit in Wokwi",
        "Building the business model, financial analysis, and validation plan with caterers",
        "Pitching at UG-GBIC Festival 2026"
      ],
      challenges: [
        "The physical build was not ready to demo, so the circuit was proven through a Wokwi simulation",
        "Keeping kitchen staff workload light (only 3 scans per batch)",
        "Setting a price that is affordable yet still profitable"
      ],
      result:
        "Received Honourable Mention 2 in the Technology Products and Digital Business category at UG-GBIC Festival 2026 (10 October 2026)."
    },
    "robot-line-follower": {
      category: "Robotics",
      title: "Line Follower Robot",
      context: "High school robotics project (grade 12)",
      summary:
        "A robot that follows a line on a track. I handled every stage, from assembly and programming to testing.",
      tags: ["Robotics", "Line Sensor", "Microcontroller", "DC Motor"],
      overview:
        "My first robotics project in grade 12 of high school, which I also took to a line follower competition. This experience is what first got me interested in robotics.",
      problem:
        "The robot has to read the line on the track and steer its own motors to stay on course, including through corners.",
      solution:
        "Reading the line position with sensors under the robot, then adjusting the speed of the left and right motors based on those readings.",
      features: [
        "Reading the line position with sensors",
        "Adjusting left and right motor speeds to turn",
        "Tested directly on the competition track"
      ],
      process: [
        "Assembling the robot body, sensors, and motors",
        "Programming the logic that reads the sensors and drives the motors",
        "Testing and tuning the robot on the track"
      ],
      challenges: [
        "Keeping the robot on the line through sharp corners",
        "Balancing speed and stability"
      ],
      result:
        "Hands-on experience building a robot from scratch, which I now bring to the UG-VORTEX robotics team."
    },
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
    { period: "Oct 2026 – Present", title: "Informatics Lab Assistant", org: "Gunadarma University",
      desc: "Leading practicum sessions as Person in Charge (PJ) for year 1–4 students in Informatics, Electrical Engineering, and Agrotechnology, including preparing teaching materials, ACT, LA, and exam questions, and managing grades. As an assistant, I support the PJ in class and help students fix programming problems.",
      tags: ["Lab Assistant", "Practicum", "Teaching"] },
    { title: "Komunita Member & Economic Championship Kick-Off Participant",
      org: "Komunita (#UangKita Community) · Ministry of Finance of Indonesia",
      desc: "Attended the Komunita Economic Championship 2026 Kick-Off themed \"The Future Asset Manager: Enlightening & Optimizing Asset to Empower Fiscal\" at the headquarters of the State Asset Management Agency (LMAN) on 24 September 2026.",
      tags: ["Community", "Economics & Fiscal", "Ministry of Finance"] },
    { title: "General Manager · ARMOR", org: "KOMPRES 16 · Informatics Laboratory, Gunadarma University",
      desc: "Led a 4-person team building ARMOR, a multimodal AI Safety Gateway that prevents misuse of faces and voices by generative AI, while developing the Face AI and the front end. Won 3rd place in AI Innovation.",
      tags: ["Computer Vision", "Leadership", "3rd Place"] },
    { title: "Front End & UI/UX Developer · CekGuard Edu",
      desc: "Built the CekGuard Edu interface (comment and message checker, CekLink, YouTube links, phone transcripts, modules, and quizzes), integrated a Claude-based AI Tutor, and applied WCAG 2.2 AA accessibility.",
      tags: ["Front End", "Three.js", "Accessibility"] },
    { title: "CEO (Product & Business) · JejakPangan",
      desc: "Led team Jaga Piring in designing an IoT-based digital food safety passport, helped design the ESP32 sensor node through a Wokwi simulation, and handled the business model and pitching. Received Honourable Mention 2.",
      tags: ["IoT", "ESP32", "Digital Business", "Honourable Mention 2"] }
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
      role: "Informatics Lab Assistant", place: "Gunadarma University", period: "Oct 2026 – Present",
      desc: "Trusted to serve as an Informatics Lab Assistant with two roles: Person in Charge (PJ) who leads practicum sessions, and assistant who supports the PJ in class.",
      facts: ["Practicum Person in Charge", "Years 1–4", "Informatics, Electrical, Agrotechnology"],
      activities: [
        { title: "Informatics Lab Assistant", role: "Person in Charge & Practicum Assistant", period: "Oct 2026 – Present", place: "Informatics Laboratory, Gunadarma University",
          desc: "Part of the 2026 Informatics Laboratory assistant team.",
          points: ["Leading practicum sessions as Person in Charge (PJ) for year 1–4 students in Informatics, Electrical Engineering, and Agrotechnology", "Preparing teaching materials as well as ACT, LA, and exam questions", "Compiling and entering students' grades", "As an assistant, supporting the PJ in class and helping students fix programming problems", "Grading ACT and LA"] }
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
    { title: "3rd Place, AI Innovation Category", badge: "3rd Place", event: "KOMPRES 16 · Oct 2026", org: "Informatics Laboratory, Gunadarma University",
      desc: "With team ARMOR, won 3rd place at the Software Creativity Competition (KOMPRES 16) with an AI Safety Gateway that protects faces and voices from generative AI misuse. I was the team's General Manager." },
    { title: "Honourable Mention 2, Technology Products and Digital Business", badge: "Honourable Mention 2", event: "UG-GBIC Festival 2026 · 10 Oct 2026", org: "UGPreneurs, Gunadarma University",
      desc: "With team Jaga Piring, received Honourable Mention 2 for JejakPangan, an IoT-based digital passport and food safety transparency system. I was the CEO (Product & Business)." },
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
    "lomba-kompres-16": { title: "3rd Place · AI Innovation", issuer: "Informatics Study Program & Informatics Laboratory, Gunadarma University", date: "13 Oct 2026",
      desc: "3rd place in the AI Innovation category of the Software Creativity Competition (KOMPRES 16), with the ARMOR project." },
    "lomba-ugbic-2026": { title: "Honourable Mention 2 · Technology Products and Digital Business", issuer: "UGPreneurs, Gunadarma University", date: "10 Oct 2026",
      desc: "Award certificate for team Jaga Piring with the JejakPangan business idea. Other team members' student IDs are blurred." },
    "lomba-usb-2026": { title: "Participant · Software Development", issuer: "Faculty of Computer Science & Information Technology, Gunadarma University",
      desc: "Participant in the Software Development category of USB 2026, themed \"A Smart Digital Ecosystem for an Inclusive and Sustainable Future Indonesia\", with the CekGuard Edu project." },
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
    { title: "Informatics Lab Assistant", org: "Informatics Laboratory, Gunadarma University", role: "Person in Charge & Assistant", period: "Oct 2026 – Present" },
    { title: "Women's Reproductive Health Prediction (NLP)", role: "NLP Developer", period: "Apr – Aug 2026" },
    { org: "HIMTI Gunadarma University", role: "Field Coordinator", period: "18 – 26 May 2026" },
    { org: "HIMTI Gunadarma University", role: "Field Coordinator", period: "4 July 2026" },
    { title: "Komunita Member (#UangKita)", org: "Ministry of Finance of Indonesia", role: "Member" },
    { org: "Ministry of Finance of Indonesia · LMAN", role: "Participant" },
    { title: "Line Follower Robot", org: "High school project", role: "Builder & programmer" },
    { org: "Informatics Laboratory, Gunadarma University", role: "General Manager · 3rd Place", period: "Oct 2026" },
    { org: "FIKTI, Gunadarma University", role: "Front End & UI/UX Developer", period: "Oct 2026" },
    { org: "UGPreneurs, Gunadarma University", role: "CEO · Honourable Mention 2", period: "10 Oct 2026" }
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
