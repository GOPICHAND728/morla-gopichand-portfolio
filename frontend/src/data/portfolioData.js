const driveCert = (id, title, issuer, driveId, viewUrl) => ({
  id,
  title,
  issuer,
  driveId,
  viewUrl,
  downloadUrl: `https://drive.google.com/uc?export=download&id=${driveId}`,
  thumbnailUrl: `https://drive.google.com/thumbnail?id=${driveId}&sz=w800`,
});

export const RESUME_DRIVE_ID = '1KlZbEf9ZW0IQ4f3T08Y9t5cRbdFXJWpj';
export const RESUME_VIEW_URL =
  'https://drive.google.com/file/d/1KlZbEf9ZW0IQ4f3T08Y9t5cRbdFXJWpj/view?usp=drive_link';
export const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`;

export const portfolioData = {
  brandName: 'Gopichand',
  brandSuffix: '.dev',
  fullName: 'Morla Gopichand',
  role: 'Python Developer & AI Enthusiast',
  heroEyebrow: 'HELLO, I AM',
  heroSummary:
    'Computer Science Engineering graduate from Hyderabad with a strong foundation in Python, SQL, Django, React.js, Flask, and JavaScript. Experienced in building AI-powered RAG solutions with LangChain and FAISS alongside full-stack web applications.',

  resumeViewUrl: RESUME_VIEW_URL,
  resumeDownloadUrl: RESUME_DOWNLOAD_URL,
  profileImageSrc: '/assets/profile.jpg',

  aboutSummary:
    'Computer Science Engineering (CSE-IoT) graduate from Malla Reddy College of Engineering & Technology who learns through hands-on, project-based engineering. Experienced in building Role-Based Access Control (RBAC) RAG chatbots, full-stack React.js and Django/Flask web portals, and IoT safety systems.',

  stats: [
    { value: '8.48', label: 'B.Tech CGPA (CSE-IoT)' },
    { value: '4', label: 'AI, Full-Stack & IoT projects' },
    { value: '9', label: 'Verified technical certificates' },
  ],

  education: [
    {
      period: '2022 – 2026',
      title: 'Bachelor of Technology in CSE-IoT',
      institution: 'Malla Reddy College of Engineering & Technology',
      details: 'CGPA: 8.48',
    },
    {
      period: '2020 – 2022',
      title: 'Intermediate',
      institution: 'Sri Chaitanya Arts and Science Junior Kalashala',
      details: 'Percentage: 89%',
    },
    {
      period: '2020',
      title: 'SSC',
      institution: 'Z P P School Bonakal',
      details: 'CGPA: 10.0',
    },
  ],

  certifications: [
    driveCert(
      'ihub',
      'Full Stack Python Developer',
      'iHub',
      '1e-g3Cb9zZeWtPjm1XoPNWevHwEboibgb',
      'https://drive.google.com/file/d/1e-g3Cb9zZeWtPjm1XoPNWevHwEboibgb/view?usp=drive_link'
    ),
    driveCert(
      'sql-intermediate',
      'SQL (Intermediate) Certification',
      'HackerRank',
      '1uUBgu7PRpQ2izTSqq3sGWoY5-A6kyb5A',
      'https://drive.google.com/file/d/1uUBgu7PRpQ2izTSqq3sGWoY5-A6kyb5A/view?usp=drive_link'
    ),
    driveCert(
      'ccna-cisco',
      'Cisco Certified Network Associate (CCNA)',
      'CISCO',
      '13gIbDfYYy_6HFnnE2iMRxZJ2wGmXaDwj',
      'https://drive.google.com/file/d/13gIbDfYYy_6HFnnE2iMRxZJ2wGmXaDwj/view?usp=drive_link'
    ),
    driveCert(
      'cambridge-c1',
      'Cambridge English Empower – Level C1',
      'Cambridge',
      '1U55uRQokSx-ZUCB1oF8nhND39hwG58hE',
      'https://drive.google.com/file/d/1U55uRQokSx-ZUCB1oF8nhND39hwG58hE/view?usp=sharing'
    ),
    driveCert(
      'ai-primer',
      'Artificial Intelligence Primer',
      'Infosys Springboard',
      '1LfHMvMtLn9IITtcrnM-5NxD_EMIBpFNI',
      'https://drive.google.com/file/d/1LfHMvMtLn9IITtcrnM-5NxD_EMIBpFNI/view?usp=drive_link'
    ),
    driveCert(
      'infosys-internship',
      'Infosys Springboard Internship',
      'Infosys Springboard',
      '14xagr9QP1hlT5oNTX_e7GhTY3LdZwpRl',
      'https://drive.google.com/file/d/14xagr9QP1hlT5oNTX_e7GhTY3LdZwpRl/view?usp=sharing'
    ),
    driveCert(
      'genai-principles',
      'Principles of Generative AI',
      'Infosys Springboard',
      '1Ji0rieVprnURZREsldFtfrgbJRMfBtAd',
      'https://drive.google.com/file/d/1Ji0rieVprnURZREsldFtfrgbJRMfBtAd/view?usp=sharing'
    ),
    driveCert(
      'python-ds',
      'Python 101 for Data Science',
      'IBM / Cognitive Class',
      '1jGfmxTjviVLzPGd3S70a4ZYrZ2cZWMJR',
      'https://drive.google.com/file/d/1jGfmxTjviVLzPGd3S70a4ZYrZ2cZWMJR/view?usp=sharing'
    ),
    driveCert(
      'wadhwani',
      'Wadhwani Foundation Certification',
      'Wadhwani Foundation',
      '1CzmcxMLbCBHADa22txxe5LcE7eCLo8aj',
      'https://drive.google.com/file/d/1CzmcxMLbCBHADa22txxe5LcE7eCLo8aj/view?usp=sharing'
    ),
  ],

  techSkills: [
    { name: 'Python', iconKey: 'python' },
    { name: 'SQL', iconKey: 'sql' },
    { name: 'HTML5', iconKey: 'html5' },
    { name: 'CSS3', iconKey: 'css3' },
    { name: 'JavaScript', iconKey: 'javascript' },
    { name: 'React.js', iconKey: 'react' },
    { name: 'Django', iconKey: 'django' },
    { name: 'Flask', iconKey: 'flask' },
    { name: 'MySQL', iconKey: 'mysql' },
    { name: 'SQLite', iconKey: 'sqlite' },
    { name: 'LangChain', iconKey: 'langchain' },
    { name: 'FAISS', iconKey: 'faiss' },
    { name: 'Hugging Face', iconKey: 'huggingface' },
  ],

  tools: [
    { name: 'Git', iconKey: 'git' },
    { name: 'GitHub', iconKey: 'github' },
    { name: 'VS Code', iconKey: 'vscode' },
  ],

  csFundamentals: ['Operating Systems', 'Computer Networks'],
  softSkills: ['Communication', 'Problem Solving', 'Teamwork', 'Time Management', 'Adaptability'],

  projects: [
    {
      id: 'rbac-rag-system',
      title: 'RBAC-Enabled RAG System',
      description:
        'AI-powered document Q&A chatbot with LangChain, FAISS semantic search, Hugging Face embeddings, and Role-Based Access Control (RBAC).',
      techStack: ['Python', 'LangChain', 'FAISS', 'Hugging Face'],
      githubUrl: 'https://github.com/GOPICHAND728/RBAC-ENABLED-RAG-SYSTEM',
      secondaryLabel: 'Media',
      coverVariant: 'rag',
      mediaItems: [
        {
          type: 'video',
          src: '/assets/rag/rag-submission.mp4',
          caption: 'RBAC-Enabled RAG System — Submission Demo Video',
        },
      ],
    },
    {
      id: 'online-bus-pass',
      title: 'Online Bus Pass Application System',
      description:
        'Full-stack web portal for bus pass registration, renewal, application status tracking, and separate student and administrator approval workflows.',
      techStack: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
      githubUrl: 'https://github.com/GOPICHAND728/Online-Bus-Pass-Application-System',
      secondaryLabel: 'Media',
      coverImage: '/assets/buspass/home.jpg',
      mediaItems: [
        {
          type: 'image',
          src: '/assets/buspass/home.jpg',
          caption: 'Home Page — Introduction & Pass Application Entry',
        },
        {
          type: 'image',
          src: '/assets/buspass/user-login.jpg',
          caption: 'User Login Portal',
        },
        {
          type: 'image',
          src: '/assets/buspass/user-register.jpg',
          caption: 'User Registration Portal',
        },
        {
          type: 'image',
          src: '/assets/buspass/application-form.png',
          caption: 'New Bus Pass Application Form',
        },
        {
          type: 'image',
          src: '/assets/buspass/renew-pass.jpg',
          caption: 'Renew Pass & Application Status Screen',
        },
        {
          type: 'image',
          src: '/assets/buspass/admin-login.jpg',
          caption: 'Administrator Login Portal',
        },
        {
          type: 'image',
          src: '/assets/buspass/admin-register.jpg',
          caption: 'Administrator Registration Portal',
        },
        {
          type: 'image',
          src: '/assets/buspass/contact-us.jpg',
          caption: 'Contact Us & Support Section',
        },
        {
          type: 'image',
          src: '/assets/buspass/features-footer.png',
          caption: 'Features Overview & Navigation',
        },
      ],
    },
    {
      id: 'curvsafe-iot',
      title: 'CurvSafe – Smart Road Safety System',
      description:
        'IoT vehicle detection system for blind curves using ultrasonic sensors to detect approaching vehicles and trigger LED, buzzer, and LCD alerts.',
      techStack: ['Arduino Uno', 'Ultrasonic Sensors', 'LCD Displays', 'LEDs', 'Buzzer'],
      githubUrl: 'https://github.com/GOPICHAND728',
      secondaryLabel: 'Media',
      coverImage: '/assets/curvsafe/prototype-team.jpg',
      mediaItems: [
        {
          type: 'video',
          src: '/assets/curvsafe/curvsafe-demo.mp4',
          caption: 'CurvSafe — Live Hardware Working Video',
        },
        {
          type: 'image',
          src: '/assets/curvsafe/prototype-team.jpg',
          caption: 'CurvSafe Hardware Prototype & Project Team Presentation',
        },
        {
          type: 'image',
          src: '/assets/curvsafe/prototype-demo.jpg',
          caption: 'CurvSafe Blind-Curve Detection Model Setup',
        },
      ],
    },
    {
      id: 'developer-portfolio',
      title: 'Personal Developer Portfolio',
      description:
        'Full-stack personal developer portfolio built with React.js and Django, featuring responsive layouts, interactive project media galleries, certificates carousel, and contact API.',
      techStack: ['React.js', 'JavaScript', 'Django', 'CSS3', 'SQLite'],
      githubUrl: 'https://github.com/GOPICHAND728/morla-gopichand-portfolio21',
      secondaryLabel: 'Live Demo',
      secondaryUrl: 'https://agent-6b18e284fb6f2f0--morla-gopichand-portfolio.netlify.app/',
      coverVariant: 'portfolio',
    },
  ],

  contact: {
    subtitle: 'Open to Python Developer, Full-Stack, and AI Engineer roles. Reach out any time.',
    linkedinDisplay: 'linkedin.com/in/morla-gopichand',
    linkedinUrl: 'https://www.linkedin.com/in/morla-gopichand',
    githubDisplay: 'github.com/GOPICHAND728',
    githubUrl: 'https://github.com/GOPICHAND728',
    email: 'morlagopichand953@gmail.com',
    phone: '+91 63042 53490',
    location: 'Hyderabad, India',
    djangoApiEndpoint: '/api/contact/',
    formspreeEndpoint: '',
  },
};
