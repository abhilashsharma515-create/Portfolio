export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  gradeLabel: string;
  gradeValue: string;
  coursework?: string[];
  summary: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'ai-systems' | 'systems' | 'data';
  categoryLabel: string;
  context: string;
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  repoLabel: string;
  visualType: 'geovision' | 'graphics' | 'ipl';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  courseCode?: string;
  date: string;
  detail: string;
  verifyUrl: string;
  pdfUrl: string;
  downloadName: string;
}

export interface DocumentPreview {
  title: string;
  subtitle: string;
  pdfUrl: string;
  downloadName: string;
  verifyUrl?: string;
}

export const PROFILE = {
  name: 'Abhilash Sharma A',
  shortMark: 'Abhilash Sharma A',
  headline: 'B.Tech AI & ML Student | Full-Stack Developer & Problem Solver',
  intro:
    'Passionate about building intelligent AI systems, scalable web applications, and solving real-world problems through code.',
  location: 'Bengaluru, Karnataka, India',
  email: 'abhilashsharma515@gmail.com',
  phone: '+91-9902293097',
  githubUrl: 'https://github.com/abhilashsharma515-create',
  linkedinUrl: 'https://www.linkedin.com/in/abhilashsharmaa/',
  resumeHref: './resume.pdf',
  resumeAssetPath: '/assets/aistudio/Professional_Resume_b5d7808c.pdf',
  resumeDownloadName: 'Abhilash_Sharma_A_Resume.pdf',
} as const;

export const KEY_METRICS = [
  {
    value: '9.19 / 10',
    label: 'B.Tech AI & ML CGPA',
    context: 'REVA University, Bengaluru',
  },
  {
    value: '6–12 hr',
    label: 'Pre-Failure Lead Time',
    context: 'GEOVISION AI · SIH 2026',
  },
  {
    value: '4',
    label: 'Verified Credentials',
    context: 'IBM SkillsBuild & Udemy',
  },
  {
    value: '90.33%',
    label: 'Class XII Science (PCM)',
    context: 'Vision PU College, 2025',
  },
] as const;

export const EDUCATION: EducationItem[] = [
  {
    id: 'reva',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    degree: 'B.Tech in Artificial Intelligence & Machine Learning',
    period: '2025 – 2029',
    gradeLabel: 'CGPA',
    gradeValue: '9.19 / 10.0',
    summary:
      'Undergraduate engineering track focused on machine learning architectures, algorithmic problem solving, full-stack web engineering, and relational database design.',
    coursework: [
      'Data Structures & Algorithms',
      'Python Programming',
      'Object-Oriented Programming',
      'Web Application Development',
      'Database Management Systems',
    ],
  },
  {
    id: 'vision-pu',
    institution: 'Vision PU College',
    location: 'Karnataka State Board',
    degree: 'Class XII — Pre-University Science (PCM)',
    period: '2025',
    gradeLabel: 'Aggregate',
    gradeValue: '90.33%',
    summary:
      'Completed higher secondary curriculum with strong quantitative foundations across Physics, Chemistry, and Mathematics.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core systems, scripting, and typed web languages',
    skills: ['Python', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Responsive interfaces, frameworks, and APIs',
    skills: ['HTML5', 'CSS3', 'React', 'Next.js', 'Tailwind CSS', 'REST APIs', 'Leaflet.js'],
  },
  {
    id: 'data-ai',
    title: 'Data & AI',
    subtitle: 'Analytical pipelines, visualization, and modeling',
    skills: [
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Machine Learning Fundamentals',
      'Spatial-Temporal GNN Concepts',
      'IoT Telemetry Simulation',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Version control, databases, and cloud deployment',
    skills: ['Git', 'GitHub', 'MySQL', 'SQLite', 'VS Code', 'Vercel', 'Supabase'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'geovision-ai',
    index: '01',
    title: 'GEOVISION AI',
    subtitle: 'Landslide & Earthquake Early Warning Platform',
    category: 'ai-systems',
    categoryLabel: 'AI & GIS Platform',
    context: 'Smart India Hackathon · SIH26001',
    year: '2026',
    description:
      'An AI-based landslide and earthquake early warning and risk monitoring platform for North Eastern India featuring a 6–12 hour pre-failure lead-time model and interactive GIS mapping.',
    highlights: [
      'Built a zero-dependency Python REST API server backed by SQLite to process simulated IoT sensor telemetry across pore water pressure, ground tilt, rainfall intensity, and seismic acceleration.',
      'Designed an interactive Leaflet GIS risk dashboard with 1-touch SOS distress dispatch for rapid emergency response across hill corridors.',
      'Implemented a 6-language client-side localization engine to ensure regional accessibility for local communities and disaster teams.',
    ],
    techStack: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'SQLite', 'Leaflet.js', 'REST API'],
    githubUrl: 'https://github.com/abhilashsharma515-create/Landslide',
    repoLabel: 'abhilashsharma515-create/Landslide',
    visualType: 'geovision',
  },
  {
    id: 'graphics-editor-c',
    index: '02',
    title: '2D Graphics Editor in C',
    subtitle: 'Algorithmic Raster Drawing Engine',
    category: 'systems',
    categoryLabel: 'Systems & Graphics',
    context: 'Academic & Personal Project',
    year: '2026',
    description:
      "A menu-driven 2D graphics editor built in C implementing Bresenham's line drawing and midpoint circle algorithms from first principles.",
    highlights: [
      "Implemented Bresenham's integer line rasterization algorithm to draw anti-drift geometric segments using strictly integer arithmetic.",
      'Engineered midpoint circle generation utilizing 8-way octant symmetry for accurate pixel plotting.',
      'Organized into modular C source files with clean CLI menu navigation and structured Git version control.',
    ],
    techStack: ['C', 'Bresenham Algorithm', 'Midpoint Circle', 'Computer Graphics', 'Git'],
    githubUrl: 'https://github.com/abhilashsharma515-create/c-graphics-editor',
    repoLabel: 'abhilashsharma515-create/c-graphics-editor',
    visualType: 'graphics',
  },
  {
    id: 'ipl-analytics',
    index: '03',
    title: 'IPL Analytics & Management System',
    subtitle: 'Cricket Match Statistics & Insights Platform',
    category: 'data',
    categoryLabel: 'Data & Software',
    context: 'Analytics Software Project',
    year: '2026',
    description:
      'A software project analyzing IPL statistics, team performance trends, and historical match datasets with structured querying and clean visual reporting.',
    highlights: [
      'Structured multi-season IPL match and delivery datasets for player batting, bowling economy, and venue-level win-rate comparisons.',
      'Built automated summary pipelines in Python using Pandas, Matplotlib, and Seaborn for repeatable statistical charts.',
      'Integrated relational SQL querying to manage team rosters, match records, and leaderboard metrics.',
    ],
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'SQL'],
    githubUrl: 'https://github.com/abhilashsharma515-create',
    repoLabel: 'abhilashsharma515-create',
    visualType: 'ipl',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'udemy-dsa',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy · Elshad Karimov',
    courseCode: '46.5 Hours',
    date: 'Nov 18, 2026',
    detail: 'Certificate ID: UC-eea0fbeb-1f1c-4070-bcaf-a6e9cebc982d',
    verifyUrl: 'https://ude.my/UC-eea0fbeb-1f1c-4070-bcaf-a6e9cebc982d',
    pdfUrl: '/assets/aistudio/Abhilash_sharma_A_UC-eea0fbeb-1f1c-4070-bcaf-a6e9cebc982d_8b77f56b.pdf',
    downloadName: 'Abhilash_Sharma_A_Udemy_DSA_Python.pdf',
  },
  {
    id: 'ibm-py0101',
    title: 'Python 101 for Data Science',
    issuer: 'IBM SkillsBuild · Cognitive Class',
    courseCode: 'PY0101EN',
    date: 'Apr 25, 2026',
    detail: 'Python foundations, data structures, NumPy, and Pandas workflows',
    verifyUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/2c73f9cec62d4186b1f22c73fc01b2b1',
    pdfUrl: '/assets/aistudio/IBM_01_71d6c74e.pdf',
    downloadName: 'Abhilash_Sharma_A_IBM_PY0101EN.pdf',
  },
  {
    id: 'ibm-da0101',
    title: 'Data Analysis with Python',
    issuer: 'IBM SkillsBuild · Cognitive Class',
    courseCode: 'DA0101EN',
    date: 'Apr 25, 2026',
    detail: 'Data wrangling, exploratory statistical analysis, and regression modeling',
    verifyUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/a5bca7f383e44332beebe71a9941d54b',
    pdfUrl: '/assets/aistudio/IBM_02_46956808.pdf',
    downloadName: 'Abhilash_Sharma_A_IBM_DA0101EN.pdf',
  },
  {
    id: 'ibm-dv0101',
    title: 'Data Visualization with Python',
    issuer: 'IBM SkillsBuild · Cognitive Class',
    courseCode: 'DV0101EN',
    date: 'Apr 25, 2026',
    detail: 'Analytical plotting and geospatial dashboards with Matplotlib and Seaborn',
    verifyUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/5a80ef7c021f4002a04840cf2d626627',
    pdfUrl: '/assets/aistudio/IBM_03_2d6eac82.pdf',
    downloadName: 'Abhilash_Sharma_A_IBM_DV0101EN.pdf',
  },
];
