import { PortfolioData } from '../types';

export const PROFILE_IMAGE = '/profile.jpg';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  personalInfo: {
    name: 'Padmavati B',
    role: 'Full Stack Developer | AI/ML Enthusiast',
    professionalFocus:
      'Full Stack Development, Artificial Intelligence & Machine Learning, Python Development, Web Application Development, and Software Engineering.',
    tagline:
      'I build intelligent, scalable, and user-friendly applications — blending modern full-stack engineering with practical AI and machine learning.',
    aboutBio:
      'I am Padmavati B, a 3rd year BE engineering student at Aditya College of Engineering and Technology, Bangalore. As a Full Stack Developer and AI/ML enthusiast, I enjoy designing end-to-end web applications — from clean, responsive interfaces to reliable APIs and data layers — while applying machine learning to solve meaningful, real-world problems. My interests span Full Stack Development, Artificial Intelligence and Machine Learning, Python Development, Web Application Development, and Software Engineering.',
    github: 'https://github.com/Padmavati2611',
    email: 'padmavatibellikoppa@gmail.com',
    phone: '+91 85490 54525',
    linkedin: 'https://www.linkedin.com/in/padmavati-b-aa8314329',
    profileImage: PROFILE_IMAGE,
    resume: null,
  },
  education: {
    degree: 'B.E. – Artificial Intelligence & Machine Learning',
    collegeName: 'Aditya College of Engineering and Technology, Bangalore',
    university: 'Visvesvaraya Technological University (VTU)',
    location: 'Bengaluru, Karnataka',
    period: '2024 — 2028',
    description:
      'Currently in the 3rd year of a Bachelor of Engineering in Artificial Intelligence & Machine Learning, combining full stack web development with applied ML, data structures, and intelligent software engineering.',
    history: [
      {
        id: 'edu_be',
        degree: 'B.E. – Artificial Intelligence & Machine Learning',
        collegeName: 'Aditya College of Engineering and Technology, Bangalore',
        university: 'Visvesvaraya Technological University (VTU)',
        location: 'Bengaluru, Karnataka',
        period: '2024 — 2028',
        description:
          'Specializing in Artificial Intelligence and Machine Learning, deep learning, computer vision, data structures, and engineering intelligent software systems.',
      },
      {
        id: 'edu_puc',
        degree: 'PUC – Science',
        collegeName: 'Swami Vivekananda PU Science College, Hulkoti',
        university: 'Department of Pre-University Education, Karnataka',
        location: 'Hulkoti, Karnataka',
        period: 'Completed',
        description:
          'Pre-University Course in Science (PCMB) with strong foundational training in Mathematics, Physics, Chemistry, and analytical problem-solving.',
      },
      {
        id: 'edu_sslc',
        degree: 'SSLC',
        collegeName: 'Bright Horizon English Medium School, Gadag',
        university: 'Karnataka Secondary Education Examination Board (KSEEB)',
        location: 'Gadag, Karnataka',
        period: 'Completed',
        description:
          'Secondary School Leaving Certificate (10th Standard) with strong academic background and fundamental sciences.',
      },
    ],
  },
  skills: {
    programming: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
    frontend: [
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Responsive Web Design',
      'UI/UX Development',
    ],
    backend: [
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST API Integration',
    ],
    fullStack: [
      'Full Stack Web Application Development',
      'Frontend and Backend Integration',
      'Database Integration',
      'API Development',
      'Authentication and Authorization',
      'Application Deployment',
    ],
    aiMl: [
      'Machine Learning',
      'Artificial Intelligence',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'OpenCV',
      'Recommendation Systems',
      'Natural Language Processing',
    ],
    databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
    tools: [
      'Git',
      'GitHub',
      'VS Code',
      'Render',
      'GitHub Pages',
      'Streamlit',
    ],
  },
  projects: [
    {
      id: 'proj_trustchain_ai',
      title: 'TrustChain AI',
      category: 'AI · Blockchain · Full Stack',
      accent: 'violet',
      icon: 'shield',
      shortDescription:
        'A full-stack academic and research credential verification platform that combines AI-assisted document risk analysis, cryptographic signatures, QR-based validation, and blockchain-assisted audit proofs to make certificates easier to trust.',
      problemSolved:
        'Reduces certificate fraud and slow manual verification by giving institutions, students, and recruiters one transparent workflow to issue, manage, and verify credentials.',
      technologies: [
        'React 19',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Gemini API',
        'Solidity',
        'Ethers.js',
      ],
      githubUrl: 'https://github.com/Padmavati2611/TrustChain-AI',
      liveDemoUrl: 'https://trustchain-ai-4tv3.onrender.com/',
    },
    {
      id: 'proj_recommendation_engine',
      title: 'AI Recommendation Engine',
      category: 'AI · Recommendation Systems',
      accent: 'sky',
      icon: 'sparkles',
      shortDescription:
        'An intelligent recommendation application that suggests relevant items from user preferences and interaction history, using a hybrid approach that blends content signals, semantic similarity, and collaborative popularity.',
      problemSolved:
        'Helps users discover products that match their interests while demonstrating how a real recommendation pipeline and REST API fit together end-to-end.',
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'SQLite',
        'REST API',
      ],
      githubUrl: 'https://github.com/Padmavati2611/ai-recommendation-engine',
      liveDemoUrl: 'https://ai-recommendation-engine-5jwc.onrender.com/',
    },
    {
      id: 'proj_spam_detection',
      title: 'Real-Time Email Spam Detection',
      category: 'Machine Learning · NLP',
      accent: 'emerald',
      icon: 'mail',
      shortDescription:
        'A machine learning web application that analyzes email and SMS content and classifies it as spam or legitimate using natural language processing, text vectorization, and trained classification models.',
      problemSolved:
        'Automates the identification of unwanted and suspicious messages, improving email security and reducing the noise users have to review manually.',
      technologies: [
        'Python',
        'Scikit-learn',
        'NLP',
        'Pandas',
        'NumPy',
        'React',
        'TypeScript',
      ],
      githubUrl: 'https://github.com/Padmavati2611/real-time-email-spam-detection',
      liveDemoUrl: 'https://real-time-email-spam-detection.onrender.com/',
    },
    {
      id: 'proj_multi_tier_hosting',
      title: 'Automated Multi-Tier Web Hosting',
      category: 'Cloud · Full Stack',
      accent: 'amber',
      icon: 'server',
      shortDescription:
        'A real-time cloud hosting management dashboard that demonstrates multi-tier application hosting with load balancing, auto-scaling, live server monitoring, deployment controls, and secure database access.',
      problemSolved:
        'Makes complex infrastructure concepts observable through a single dashboard, showing how traffic, scaling policies, and server health interact in a hosted application.',
      technologies: [
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Firebase Auth',
        'Recharts',
        'SSE',
      ],
      githubUrl: 'https://github.com/Padmavati2611/Automated-Multi-Tier-Web-Hosting',
      liveDemoUrl: 'https://automated-multi-tier-web-hosting.onrender.com/',
    },
    {
      id: 'proj_sunchill_agritech',
      title: 'Agriculture FoodTech & Rural Development',
      category: 'AgriTech · IoT · Flask',
      accent: 'rose',
      icon: 'sprout',
      shortDescription:
        'SunChill — a solar-powered, IoT-enabled smart mini cold storage concept for fresh vegetables in rural North Eastern India, paired with a live Flask dashboard for weather, sensor telemetry, and spoilage-risk alerts.',
      problemSolved:
        'Tackles post-harvest crop losses in off-grid farming communities by combining clean solar cooling with honest, sensor-driven monitoring and actionable alerts for farmers.',
      technologies: [
        'Python',
        'Flask',
        'JavaScript',
        'HTML5',
        'CSS3',
        'IoT Sensors',
        'Open-Meteo API',
      ],
      githubUrl: 'https://github.com/Padmavati2611/agriculture-foodtech-rural-development',
      liveDemoUrl: 'https://padmavati2611.github.io/agriculture-foodtech-rural-development/',
    },
  ],
  experiences: [
    {
      id: 'exp_web_dev',
      organization: '',
      role: 'Web Development Intern',
      duration: '',
      category: 'Intern',
      description:
        'Successfully completed a Web Development Internship, gaining practical exposure to web development, technical implementation, and professional communication.',
      skillsLearned: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'Programming'],
      appliedTools: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Git & GitHub'],
      certificateName: 'Web Development Intern Completion Certificate',
      certificateImage: null,
    },
    {
      id: 'exp_ml',
      organization: '',
      role: 'Machine Learning Intern',
      duration: '',
      category: 'Intern',
      description:
        'Completed a Machine Learning Internship with practical exposure to Machine Learning concepts, problem-solving, technical assignments, and developing AI/ML skills.',
      skillsLearned: ['Machine Learning', 'Artificial Intelligence', 'Python', 'Data Analysis'],
      appliedTools: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Model Evaluation'],
      certificateName: 'Machine Learning Intern Completion Certificate',
      certificateImage: null,
    },
    {
      id: 'exp_python_dev',
      organization: '',
      role: 'Python Development Intern',
      duration: '',
      category: 'Intern',
      description:
        'Successfully completed a Python Development Internship, gaining practical experience in Python programming, data handling, file operations, exception handling, modular programming, automation, web scraping, and developing Python-based applications.',
      skillsLearned: ['Python Programming', 'Data Handling', 'Web Development', 'Automation'],
      appliedTools: ['Python 3', 'File I/O', 'Web Scraping', 'Automation Scripts', 'Modular Design'],
      certificateName: 'Python Development Intern Completion Certificate',
      certificateImage: null,
    },
  ],
  certifications: [
    {
      id: 'cert_web_dev',
      title: 'Web Development Internship',
      organization: 'Internship Completion',
      date: '',
    },
    {
      id: 'cert_ml',
      title: 'Machine Learning Internship',
      organization: 'Internship Completion',
      date: '',
    },
    {
      id: 'cert_python',
      title: 'Python Development Internship',
      organization: 'Internship Completion',
      date: '',
    },
  ],
};
