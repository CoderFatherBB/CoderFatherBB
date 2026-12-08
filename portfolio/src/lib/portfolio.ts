type Experience = {
  id: string;
  role: string;
  company: string;
  domain: string;
  logoId: string;
  date: string;
  end?: string;
  start: string;
  type: string;
  description: string;
  skills: string[];
  metrics: string[];
};

export const experiences: Experience[] = [
  {
    id: "persistent",
    role: "Lead Software Engineer (GenAI/ML)",
    company: "Persistent Systems",
    domain: "persistent.com",
    logoId: "persistent",
    start: "2025-09",
    date: "Sep 2025 - Present",
    type: "Full-time | Hybrid",
    description: "Worked on enterprise-scale Generative AI and multi-agent AI systems focused on intelligent analytics, business automation, and conversational data access.",
    skills: ["Python", "FastAPI", "LangChain", "LLMs", "SQL", "PostgreSQL", "Multi-Agent Systems", "RAG", "Docker", "REST APIs"],
    metrics: [
      "Contributed to a Text-to-SQL Conversational AI Platform for enterprise users to interact with databases using natural language.",
      "Developed a multi-agent AI workflow handling query understanding, schema retrieval, SQL generation, and data summarization.",
      "Built a Text-to-SQL engine using LLMs with prompt engineering and database-aware context injection.",
      "Designed a dynamic Python visualization engine that automatically generated graphs/charts based on returned query data.",
      "Used FastAPI-based microservices for modular deployment, orchestration, and asynchronous communication."
    ]
  },
  {
    id: "mit",
    role: "Expert Collaborator & AI Mentor",
    company: "MIT World Peace University",
    domain: "mitwpu.edu.in",
    logoId: "mitwpu",
    start: "2025-04",
    end: "2025-12",
    date: "Apr 2025 - Dec 2025",
    type: "Freelance | Hybrid",
    description: "Worked on advanced AI/ML systems and real-world applied research projects focused on automation, intelligent analytics, and deep learning applications.",
    skills: ["Python", "TensorFlow", "PyTorch", "OpenCV", "NLP", "Deep Learning", "Machine Learning", "Data Analytics"],
    metrics: [
      "Built AI-driven proof-of-concept systems for industrial and enterprise use cases.",
      "Developed end-to-end ML pipelines including data preprocessing, feature engineering, model training, and deployment.",
      "Collaborated on research-oriented experimentation involving Generative AI, Transformer architectures, and applied neural networks.",
      "Conducted comparative model analysis and optimization for production-ready deployment."
    ]
  },
  {
    id: "provilac-ai",
    role: "AI / ML Engineer",
    company: "Provilac Milk",
    domain: "provilac.com",
    logoId: "provilac",
    start: "2024-11",
    end: "2025-08",
    date: "Nov 2024 - Aug 2025",
    type: "Full-time | On-site",
    description: "Worked on multiple AI and Machine Learning projects aimed at improving operational intelligence, delivery validation, and logistics optimization.",
    skills: ["Python", "OpenCV", "YOLO", "FastAPI", "LangChain", "RAG", "Vector Databases", "Pandas", "APIs"],
    metrics: [
      "Delivery Personnel Proximity Validation: Built an AI-driven system using GPS analytics to validate delivery locations.",
      "Distance Tracking & Route Analysis: Developed a system using spatial analysis to optimize travel and monitor performance.",
      "Object Detection & Delivery Identification: Built workflows using Computer Vision to verify delivered products matched customer orders.",
      "LLM & RAG-Based Customer Support Chatbot: Designed architecture for a full-stack chatbot capable of subscription management and ticket raising."
    ]
  },
  {
    id: "drdo",
    role: "Research Intern",
    company: "DRDO, Ministry of Defence",
    domain: "drdo.gov.in",
    logoId: "drdo",
    start: "2024-07",
    end: "2024-12",
    date: "Jul 2024 - Dec 2024",
    type: "Internship | Hybrid",
    description: "Worked on AI and Machine Learning-based audio intelligence systems focused on perception, localization, and signal understanding applications.",
    skills: ["Python", "Audio Signal Processing", "TensorFlow", "PyTorch", "Spectrogram Analysis", "NumPy"],
    metrics: [
      "Developed models capable of audio source identification, sound direction estimation, and environmental audio analysis.",
      "Performed preprocessing and feature extraction on audio datasets using signal processing techniques.",
      "Experimented with Deep Learning architectures for audio classification and localization tasks.",
      "Conducted research and benchmarking for defense-oriented intelligent sensing applications."
    ]
  },
  {
    id: "vu",
    role: "Research And Development Intern",
    company: "Vishwakarma University - VU",
    domain: "vupune.ac.in",
    logoId: "vu",
    start: "2023-07",
    end: "2024-01",
    date: "Jul 2023 - Jan 2024",
    type: "Internship | Hybrid",
    description: "Worked on AI and ML research initiatives focused on solving real-world problems using intelligent systems.",
    skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Deep Learning", "Data Analytics"],
    metrics: [
      "Worked on research-oriented projects involving disease detection systems, predictive analytics, and intelligent automation.",
      "Developed and trained ML/DL models with 90%+ accuracy on selected datasets.",
      "Worked on data collection, cleaning, annotation, feature engineering, and model evaluation.",
      "Contributed to technical research documentation and publications."
    ]
  }
];

export const projects = [
  {
    id: "offline-ocr",
    name: "Offline OCR & Summary",
    description: "A local Flask app that extracts text with Tesseract and summarizes it with FLAN-T5 after a one-time model download.",
    tech: ["Tesseract", "FLAN-T5", "Flask"],
    repo: "https://github.com/CoderFatherBB/Offline_OCR_and_Summary_Generation"
  },
  {
    id: "reinforcement-learning",
    name: "Deep Reinforcement Learning",
    description: "A runnable CartPole baseline with archived notebooks from reinforcement learning experiments.",
    tech: ["CartPole", "Reinforcement learning", "Python"],
    repo: "https://github.com/CoderFatherBB/Deep_Reinforcement_Learning"
  },
  {
    id: "delivery-intelligence",
    name: "Delivery Intelligence System",
    description: "A logistics case study on delivery routing and computer-vision-assisted verification.",
    tech: ["Logistics", "Routing", "Computer vision"],
    repo: null
  },
  {
    id: "crop-doctor",
    name: "Crop Doctor",
    description: "A Flask app for previewing leaf photos, with an optional local Keras classifier for grape and sugarcane images.",
    tech: ["Flask", "Keras", "Computer vision"],
    repo: "https://github.com/CoderFatherBB/Crop-Doctor-Final-Year-Project-"
  },
  {
    id: "digits",
    name: "Handwritten Digit Classification",
    description: "Classifies handwritten digits with scikit-learn and compares results with a simple baseline using cross-validation.",
    tech: ["scikit-learn", "Python", "Cross-validation"],
    repo: "https://github.com/CoderFatherBB/Digits-Classification-Demo"
  },
  {
    id: "complaint-routing",
    name: "Bank Complaint Routing",
    description: "Routes synthetic banking complaints by topic with TF-IDF and Naive Bayes.",
    tech: ["TF-IDF", "Naive Bayes", "scikit-learn"],
    repo: "https://github.com/CoderFatherBB/Bank-Complaint-Routing-Demo"
  }
] as const;

export const privateProjectLabel = "Source private";

export const publications = [
  {
    title: "Exploring the natural pothole dataset generated by the abrasion and cavitation effects of river water on rocks",
    publisher: "Elsevier Inc",
    date: "Aug 24, 2024",
    description: "The Natural Pothole Dataset within River Environments is an extensive collection of 3992 high-resolution images documenting various natural potholes located in riverine settings. Each image has been rigorously annotated utilizing the YOLO object detection framework.",
    link: "https://www.sciencedirect.com/science/article/pii/S2352340924008370?via%3Dihub"
  },
  {
    title: "Coconut (Cocos nucifera) tree disease dataset: A dataset for disease detection and classification for machine learning applications",
    publisher: "Elsevier Inc",
    date: "Oct 15, 2023",
    description: "The dataset comprises 5,798 images across five disease categories. Intended for machine learning applications, facilitating disease detection and classification in coconut trees. This dataset supports advancements in plant pathology.",
    link: "https://www.sciencedirect.com/science/article/pii/S2352340923007692"
  }
];

export const education = [
  {
    institution: "Vishwakarma University - VU",
    degree: "Bachelor of Technology - BTech, Artificial Intelligence",
    start: "2021-06",
    date: "Jun 2021 - Jun 2025",
    grade: "9.01 CGPA",
    domain: "vupune.ac.in",
    logoId: "vu",
    skills: ["Deep Learning", "Machine Learning", "Generative AI", "Computer Vision", "Natural Language Processing"]
  },
  {
    institution: "Mahaveer Jr. College",
    degree: "High School, Science",
    start: "2019-06",
    date: "Jun 2019 - May 2021",
    grade: "89.88%",
    domain: "mahaveercollege.org",
    logoId: "mahaveer",
    skills: ["Physics", "Chemistry", "Mathematics"]
  }
];
