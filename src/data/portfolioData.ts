export type SkillCategory = 'Languages' | 'Web & Backend' | 'AI & Data';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  categoryLine?: string;
  description: string;
  detailedOverview: string;
  architectureHighlights: string[];
  technologies: string[];
  imagePath: string;
  imageAlt: string;
  accentClass: string;
  githubKey: 'resumeiqGithub' | 'survivorDetectionGithub' | 'edutechGithub';
}

export interface SurvivorFeature {
  index: string;
  title: string;
  bullets: string[];
}

export interface ArchitectureStep {
  id: string;
  index: string;
  title: string;
  shortNote: string;
  detail: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  category: string;
  description: string;
  placeholderField?: string;
  hasCertificate?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  platform: string;
  issuer: string;
  achievement: string;
  session: string;
  duration: string;
  score: string;
  assignmentScore: string;
  examScore: string;
  credits: string;
  rollNo: string;
  previewImagePath: string;
  pdfPath: string;
  description: string;
}

export interface EducationEntry {
  id: string;
  index: string;
  title: string;
  institution?: string;
  qualification?: string;
  stream?: string;
  status?: string;
  expectedGraduation?: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface PortfolioCustomization {
  email: string;
  phone: string;
  location: string;
  resumeSummary: string;
  resumeiqGithub: string;
  survivorDetectionGithub: string;
  edutechGithub: string;
}

export const DEFAULT_CUSTOMIZATION: PortfolioCustomization = {
  email: '',
  phone: '',
  location: '',
  resumeSummary:
    'Computer Science Engineering student at RGUKT RK Valley (Expected 2028, CGPA 8.8) focused on Generative AI, AI Agent Development, and AI Security. NPTEL Elite certified in Advanced Distributed Systems, building practical applications across Python, FastAPI, React, Computer Vision, and Machine Learning.',
  resumeiqGithub: 'https://github.com/PUTTASWAPNA/ResumeIQ',
  survivorDetectionGithub: 'https://github.com/PUTTASWAPNA/Image_Recognition',
  edutechGithub: 'https://github.com/PUTTASWAPNA/edutech',
};

export const EDUCATION: EducationEntry[] = [
  {
    id: 'ssc',
    index: '01',
    title: 'Secondary School (10th)',
    qualification: 'SSC',
    scoreLabel: 'Score',
    scoreValue: '94%',
  },
  {
    id: 'puc',
    index: '02',
    title: 'Intermediate (Pre-University Course)',
    institution: 'RGUKT RK Valley',
    stream: 'Mathematics, Physics and Chemistry (MPC)',
    scoreLabel: 'Score',
    scoreValue: '9.47 CGPA',
  },
  {
    id: 'btech',
    index: '03',
    title: 'B.Tech – Computer Science and Engineering',
    institution: 'RGUKT RK Valley',
    status: 'Pursuing B.Tech',
    expectedGraduation: '2028',
    scoreLabel: 'CGPA',
    scoreValue: '8.8',
  },
];

export const PROFILE = {
  name: 'Putta Swapna',
  initials: 'PS',
  title: 'Aspiring AI Engineer | CSE Student',
  heroIntro:
    'Computer Science Engineering student at RGUKT RK Valley building intelligent applications across Generative AI, AI Agents, and AI Security.',
  photoPath: '/assets/aistudio/IMG-20251013-WA0000_4cc969c1.jpg',
  institution: 'RGUKT RK Valley',
  degree: 'B.Tech in Computer Science and Engineering',
  graduationYear: '2028',
  cgpa: '8.8',
  interests: ['Generative AI', 'AI Agents', 'AI Security'],
  linkedinHandle: 'putta-swapna-90773437b',
  linkedinUrl: 'https://www.linkedin.com/in/putta-swapna-90773437b',
  githubHandle: 'PUTTASWAPNA',
  githubUrl: 'https://github.com/PUTTASWAPNA',
};

export const NPTEL_CERTIFICATE: CertificateItem = {
  id: 'nptel-ads-2026',
  title: 'Advanced Distributed Systems',
  platform: 'NPTEL',
  issuer: 'Indian Institute of Technology Madras (SWAYAM)',
  achievement: 'Elite Certificate',
  session: 'JUL-OCT 2026',
  duration: '12-week course',
  score: '67%',
  assignmentScore: '25 / 25',
  examScore: '42 / 75',
  credits: '4 credits recommended',
  rollNo: 'NPTEL26CS169S1783503009',
  previewImagePath: '/assets/aistudio/nptel_certificate_preview.png',
  pdfPath: '/assets/aistudio/NOC26CS169S1783503009_7ea01728.pdf',
  description:
    'Completed the 12-week NPTEL Online Certification course in Advanced Distributed Systems offered by IIT Madras, earning the Elite designation.',
};

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Languages',
    note: 'Core language for AI, scripting, and FastAPI backends',
  },
  {
    name: 'C',
    category: 'Languages',
    note: 'Foundational systems logic, pointers, and DSA practice',
  },
  {
    name: 'Java',
    category: 'Languages',
    note: 'Object-oriented programming and structured problem solving',
  },
  {
    name: 'SQL',
    category: 'Languages',
    note: 'Relational schema design, joins, and structured querying',
  },
  {
    name: 'HTML',
    category: 'Web & Backend',
    note: 'Semantic document structure and accessible web markup',
  },
  {
    name: 'CSS',
    category: 'Web & Backend',
    note: 'Responsive layouts, typography, and modern visual styling',
  },
  {
    name: 'JavaScript',
    category: 'Web & Backend',
    note: 'Interactive client logic, DOM handling, and async APIs',
  },
  {
    name: 'React',
    category: 'Web & Backend',
    note: 'Reusable component architecture and state-driven UIs',
  },
  {
    name: 'FastAPI',
    category: 'Web & Backend',
    note: 'High-speed Python REST APIs for serving ML and AI workflows',
  },
  {
    name: 'Machine Learning',
    category: 'AI & Data',
    note: 'Model fundamentals, evaluation, and applied problem solving',
  },
  {
    name: 'Generative AI',
    category: 'AI & Data',
    note: 'LLM application workflows, prompting, and intelligent assistants',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resumeiq',
    index: '01',
    title: 'ResumeIQ – AI Resume Analyzer',
    shortTitle: 'ResumeIQ',
    subtitle: 'AI Document Analysis & Feedback',
    description:
      'An AI-powered application that analyzes resumes and provides insights to help improve resume quality.',
    detailedOverview:
      'ResumeIQ is designed to bridge the gap between student resumes and role expectations. It parses uploaded resume text, highlights missing keywords or formatting gaps, and generates actionable revision suggestions powered by Generative AI workflows.',
    architectureHighlights: [
      'Clean document ingestion and structured text extraction pipeline',
      'Generative AI evaluation layer for feedback on clarity and role relevance',
      'FastAPI backend service paired with a responsive React web interface',
      'Clear breakdown of strengths and suggested refinements without opaque black-box scoring',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'Generative AI', 'JavaScript'],
    imagePath: '/src/assets/images/project_resumeiq_1798045780110.jpg',
    imageAlt:
      'Abstract layered frosted glass document planes connected by indigo and violet optical scanning lines',
    accentClass: 'from-violet-600/20 via-indigo-600/10 to-blue-600/20',
    githubKey: 'resumeiqGithub',
  },
  {
    id: 'survivor-detection',
    index: '02',
    title: 'AI Survivor Detection & Live Communication System',
    shortTitle: 'AI Survivor Detection',
    subtitle: 'SIH Coal-Mine Rescue Rover System',
    categoryLine:
      'Computer Vision | Artificial Intelligence | Robotics | Rescue Technology',
    description:
      'An AI-powered coal-mine rescue rover system that uses YOLOv8-based person detection, low-light image enhancement and FastAPI communication to send survivor detection events to a live rescue dashboard.',
    detailedOverview:
      'Part of a Smart India Hackathon (SIH) coal-mine rescue rover concept, this system processes rover camera frames through low-light image enhancement and YOLOv8-based person detection. When a person is detected, the rover sends the annotated image, detection confidence, bounding box and available location metadata to a FastAPI backend that stores and broadcasts events via WebSockets to a live rescue dashboard.',
    architectureHighlights: [
      'YOLOv8n lightweight person detection with bounding boxes and confidence scoring',
      'OpenCV low-light image enhancement targeting dim and dusty tunnel conditions',
      'Structured detection event delivery to FastAPI backend with image and metadata',
      'WebSocket broadcasting to surface-level live rescue dashboard and alert history',
      'ONNX export support preparing the pipeline for resource-constrained edge hardware',
    ],
    technologies: [
      'Python',
      'YOLOv8',
      'Computer Vision',
      'OpenCV',
      'FastAPI',
      'WebSockets',
      'ONNX',
      'Deep Learning',
      'Object Detection',
    ],
    imagePath: '/src/assets/images/project_survivor_detection_1798048386810.jpg',
    imageAlt:
      'Abstract dark navy optical scanning beams and geometric wireframe sensor planes representing robotics vision',
    accentClass: 'from-blue-600/20 via-indigo-600/10 to-violet-600/20',
    githubKey: 'survivorDetectionGithub',
  },
  {
    id: 'edutech-ai',
    index: '03',
    title: 'EduTech AI Personalized Learning Assistant',
    shortTitle: 'EduTech AI',
    subtitle: 'Adaptive Learning Pathways',
    description:
      'An AI-powered personalized learning platform designed to support students through AI tutoring, quiz generation, learning progress tracking and task management.',
    detailedOverview:
      'EduTech AI explores how Generative AI can support students with personalized AI tutoring, automated quiz generation, structured learning progress tracking, and focused task management built around each learner’s study goals.',
    architectureHighlights: [
      'Learner-centered workflow structuring study tracks around individual topic needs',
      'Adaptive explanation depth combining Machine Learning concepts with Generative AI',
      'Reusable React UI components presenting clear learning modules and next steps',
      'Structured backend endpoints prepared for storing learner preferences and progress',
    ],
    technologies: ['Python', 'Machine Learning', 'Generative AI', 'React', 'SQL'],
    imagePath: '/src/assets/images/project_edutech_ai_1798045780541.jpg',
    imageAlt:
      'Curved satin-glass ribbon arcs connecting matte slate spheres and glowing cobalt-to-violet nodes',
    accentClass: 'from-indigo-600/20 via-violet-600/10 to-sky-600/20',
    githubKey: 'edutechGithub',
  },
];

export const SURVIVOR_DETECTION_DETAILS = {
  demoImageFilename: 'demo_detection_proof.jpg',
  demoImagePublicPath: '/assets/aistudio/demo_detection_proof.jpg',
  demoExplanation:
    'A YOLOv8 pretrained baseline was tested on a Kaggle dataset test image. The pipeline successfully detected 10 people in a crowd image, demonstrating the initial image detection, bounding-box visualization and confidence-scoring workflow.',
  baselineNote:
    'Pretrained baseline demonstration only — not a coal-mine-specific trained model.',
  features: [
    {
      index: '01',
      title: 'AI-Based Person Detection',
      bullets: [
        'YOLOv8-based person detection.',
        'Bounding boxes around detected people.',
        'Confidence score for each detection.',
      ],
    },
    {
      index: '02',
      title: 'Low-Light Image Enhancement',
      bullets: [
        'Image enhancement for dim and dusty environments.',
        'Designed to improve visibility in underground tunnels.',
      ],
    },
    {
      index: '03',
      title: 'Rover-to-Backend Communication',
      bullets: [
        'Sends detection events from the rover to the backend.',
        'Includes annotated images and detection metadata.',
        'Supports timestamp and available GPS/location information.',
      ],
    },
    {
      index: '04',
      title: 'Live Rescue Dashboard',
      bullets: [
        'FastAPI backend.',
        'Real-time detection updates using WebSockets.',
        'Latest detection display and alert history.',
      ],
    },
    {
      index: '05',
      title: 'Edge AI Deployment',
      bullets: [
        'YOLOv8n lightweight model.',
        'ONNX export for potential edge deployment.',
        'Designed with resource-constrained hardware in mind.',
      ],
    },
  ] as SurvivorFeature[],
  architectureSteps: [
    {
      id: 'camera',
      index: '01',
      title: 'Rover Camera',
      shortNote: 'Frame capture',
      detail:
        'Rover-mounted camera captures live video frames along the underground tunnel path for downstream computer vision processing.',
    },
    {
      id: 'enhance',
      index: '02',
      title: 'Low-Light Image Enhancement',
      shortNote: 'OpenCV preprocessing',
      detail:
        'Applies OpenCV-based low-light and contrast enhancement steps to improve frame clarity in dim and dusty environments.',
    },
    {
      id: 'yolo',
      index: '03',
      title: 'YOLOv8 Person Detection',
      shortNote: 'YOLOv8n / ONNX',
      detail:
        'Runs lightweight YOLOv8n person detection (with ONNX export support for edge targets) to produce bounding boxes and confidence scores.',
    },
    {
      id: 'event',
      index: '04',
      title: 'Detection Event',
      shortNote: 'Payload & metadata',
      detail:
        'Packages the annotated image, bounding box coordinates, confidence score, timestamp, and any available GPS/location metadata.',
    },
    {
      id: 'backend',
      index: '05',
      title: 'FastAPI Backend',
      shortNote: 'Ingestion & storage',
      detail:
        'Receives incoming rover detection events, stores structured records and annotated frames, and manages active surface connections.',
    },
    {
      id: 'websocket',
      index: '06',
      title: 'WebSocket Communication',
      shortNote: 'Real-time broadcast',
      detail:
        'Streams newly recorded detection events over persistent WebSocket channels so surface teams receive immediate updates.',
    },
    {
      id: 'dashboard',
      index: '07',
      title: 'Live Rescue Team Dashboard',
      shortNote: 'Monitoring & alerts',
      detail:
        'Displays the latest annotated detection frame, confidence metadata, and chronological alert history for surface rescue coordination.',
    },
  ] as ArchitectureStep[],
  implementationWorkflow: [
    'Dataset preparation using Kaggle data.',
    'YOLO-format annotation handling.',
    'YOLOv8n model training and fine-tuning.',
    'Image enhancement and object detection.',
    'Rover-to-backend event communication.',
    'Live dashboard integration.',
  ],
  technicalAccuracyPoints: [
    'This system has not been deployed in a real coal mine or tested in an actual underground rescue operation.',
    'It is a prototype concept and does not guarantee detection of trapped survivors.',
    'The pretrained YOLOv8 baseline is not yet optimized for thermal or underground mine imagery.',
    'Full GPS/underground localization is not yet fully implemented; location metadata is supported where available.',
    'The current Kaggle dataset uses general-purpose person imagery — additional underground low-light or thermal training data is required for reliable mine-specific detection.',
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: 'NPTEL Elite Certificate – Advanced Distributed Systems',
    category: 'Technical Certification',
    description:
      'Earned the Elite Certificate in the 12-week Advanced Distributed Systems course conducted by IIT Madras via NPTEL / SWAYAM (JUL-OCT 2026), achieving a 67% consolidated score.',
    hasCertificate: true,
  },
  {
    index: '02',
    title: 'Smart India Hackathon Participant',
    category: 'National Hackathon',
    description:
      'Participated in Smart India Hackathon, collaborating in a team environment to analyze problem statements and design practical technology solutions under time constraints.',
  },
  {
    index: '03',
    title: 'NSS Volunteer',
    category: 'Community Service',
    description:
      'Contributed as a National Service Scheme (NSS) volunteer, supporting community outreach, teamwork, and civic responsibility initiatives alongside academic studies.',
  },
  {
    index: '04',
    title: 'NMMS Scholarship',
    category: 'Academic Merit',
    description:
      'Recipient of the National Means-cum-Merit Scholarship (NMMS), recognizing consistent academic performance and aptitude.',
  },
];

export const CUSTOMIZATION_STORAGE_KEY = 'putta_swapna_portfolio_customization_v4';
export const THEME_STORAGE_KEY = 'putta_swapna_portfolio_theme_v1';

export function isValidHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
