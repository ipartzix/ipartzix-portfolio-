export const PROFILE = {
  name: 'Partha Paul',
  role: 'Machine Learning Engineer (MLE)',
  tagline: 'Deep Learning (PyTorch) · LLM Fine-Tuning (LoRA/PEFT) · Computer Vision',
  email: 'parthapaul2705@gmail.com',
  location: 'Chakdaha, Nadia, West Bengal',
  resumeUrl: '/assets/Partha_Paul_Resume_latest.pdf',
  avatarUrl: '/assets/profile.jpg',
  statusText: 'Open for MLE & Student Researcher Roles',
  heroDescription:
    'B.Tech CSE undergraduate (graduating July 2027) building fine-tuned language models (Banking Intent Intelligence: 92.5% accuracy on Banking77 with Qwen3-0.6B + LoRA) and computer vision systems (LeafScanAI: 95.47% test accuracy).',
  stats: [
    { value: '92.5%', label: 'Banking77 LoRA Acc' },
    { value: '95.47%', label: 'LeafScanAI Test Acc' },
    { value: '2', label: 'IGI Global Papers' },
    { value: '8.7/10', label: 'Latest GPA (~8.0 CGPA)' },
  ],
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/ipartzix',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ipartzix',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
    },
    {
      name: 'Kaggle',
      url: 'https://kaggle.com/ipartzix',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kaggle/kaggle-original.svg',
    },
    {
      name: 'Hugging Face',
      url: 'https://huggingface.co/ipartzix',
      icon: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@ipartzix',
      icon: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png',
    },
  ],
};

export const TERMINAL_LOGS = [
  { text: '$ uv run python -m banking_intent.eval_v2', type: 'cmd' },
  { text: '[INFO] Loading ipartzix/qwen3-0.6b-banking-intent (PEFT LoRA)...', type: 'out' },
  { text: '[BENCHMARK] 400 held-out Banking77 messages (77 intents + OOS)', type: 'out' },
  { text: '[ACCURACY] Constrained Scoring: 92.5% (370/400) | Gemini Baseline: 77.75%', type: 'success' },
  { text: '[EFFICIENCY] 26.7 input tokens/query (~21x fewer) | 1.33s mean CPU latency', type: 'accent' },
  { text: '[SAFETY] Out-of-scope recall: 96.9% on oos_hard (tau = -0.44)', type: 'out' },
  { text: '[PROFILE] B.Tech CSE (GIMT) | Latest GPA: 8.7/10 | CGPA: ~8.0/10', type: 'out' },
  { text: '[RESEARCH] 2 Publications in IGI Global (BCI Assistive Tech & GenAI)', type: 'accent' },
  { text: '✔ INFERENCE COMPLETE: Offline CPU model ready for deployment!', type: 'success' },
];

export const MAIN_PROJECT = {
  id: 'banking-intent-intelligence',
  badge: 'MAIN PROJECT · LLM FINE-TUNING (QWEN3-0.6B + LORA)',
  title: 'Banking Intent Intelligence',
  subtitle: 'LoRA-Tuned Small Language Model for 77 Banking Intents & Out-of-Scope Rejection',
  description:
    'A 0.6B-parameter language model (Qwen3-0.6B + LoRA) fine-tuned on Banking77 to classify customer messages into 77 intents and reject off-topic queries. Reaches 92.5% accuracy on 400 held-out messages with constrained label scoring, beating a zero-shot Gemini 3.5 Flash-Lite baseline (77.75%) while using ~21x fewer input tokens and running offline on a laptop CPU.',
  metrics: [
    { value: '92.5%', label: 'Banking77 v2 Acc (vs 77.75% Gemini)' },
    { value: '~21x Fewer', label: 'Input Tokens (26.7 vs ~571 / query)' },
    { value: '1.33 s', label: 'Mean CPU Latency (Offline)' },
    { value: '96.9%', label: 'OOS Hard Recall (tau = -0.44)' },
  ],
  benchmarks: [
    {
      system: 'Qwen3-0.6B + LoRA (v2, Constrained)',
      accuracy: '92.5% (370/400)',
      tokens: '26.7',
      latency: '1.33 s (CPU)',
      offline: 'Yes',
      highlight: true,
    },
    {
      system: 'Qwen3-0.6B + LoRA (v1, Constrained)',
      accuracy: '92.0% (368/400)',
      tokens: '26.7',
      latency: '1.33 s (CPU)',
      offline: 'Yes',
      highlight: false,
    },
    {
      system: 'Qwen3-0.6B + LoRA (v1, Free Gen)',
      accuracy: '91.25% (365/400)',
      tokens: '26.7',
      latency: 'Local CPU',
      offline: 'Yes',
      highlight: false,
    },
    {
      system: 'Gemini 3.5 Flash-Lite (Zero-Shot)',
      accuracy: '77.75% (311/400)',
      tokens: '~571',
      latency: '2.40 s (API)',
      offline: 'No',
      highlight: false,
    },
  ],
  highlights: [
    'PEFT LoRA (rank 16, alpha 32) across all attention & MLP projections trained on a free Kaggle T4 (val loss 0.068).',
    'Data-scaling study (10%–100%): passes the Gemini baseline between 950 and 2,375 examples; invalid-label rate drops from 6.25% to 0.0%.',
    'Out-of-scope handling (v2): trained with 369 hand-written OOS examples, lifting oos_test recall from 68.6% to 96.1% while cutting false rejects from ~5% to 0.25%.',
  ],
  tech: [
    { label: 'Python 3.11', highlight: true },
    { label: 'PyTorch', highlight: true },
    { label: 'Qwen3-0.6B', highlight: true },
    { label: 'PEFT LoRA', highlight: true },
    { label: 'Transformers', highlight: false },
    { label: 'Gradio', highlight: false },
    { label: 'scikit-learn', highlight: false },
    { label: 'pytest', highlight: false },
  ],
  links: [
    { label: 'GitHub Repository', url: 'https://github.com/ipartzix/banking-intent-intelligence', primary: true },
    { label: 'Hugging Face Model', url: 'https://huggingface.co/ipartzix/qwen3-0.6b-banking-intent', primary: false },
  ],
};

export const PROJECTS = [
  {
    id: 'leafscanai',
    category: 'cv',
    badge: 'COMPUTER VISION · 95.47% ACCURACY',
    title: 'LeafScanAI: Crop Disease Detection',
    description:
      'Multi-crop disease classifier engineered using transfer learning on EfficientNet-B0 (PyTorch) across 19 disease classes spanning 5 crops (rice, wheat, maize, potato, tomato), trained on 22,169 images.',
    highlights: [
      '95.47% Test Accuracy (95.36% weighted F1, 94.82% macro F1)',
      'Stratified 15,512 / 3,325 / 3,332 train/val/test split',
      'Validated with full per-class precision/recall/F1 report',
    ],
    tech: ['PyTorch', 'EfficientNet-B0', 'OpenCV', 'NumPy', 'Matplotlib'],
    links: [{ label: 'GitHub Repo', url: 'https://github.com/ipartzix/crop-disease-detection' }],
    featured: true,
  },
  {
    id: 'voidchat',
    category: 'systems',
    badge: 'DISTRIBUTED SYSTEMS · P2P',
    title: 'VoidChat: Decentralized P2P Messaging',
    description:
      'Contributed to the Parsing Layer of a decentralized peer-to-peer messaging application, implementing message serialization, deserialization, and packet parsing.',
    highlights: [
      'Protocol parsing & chunk reassembly logic',
      'Reliable structured communication over TCP sockets',
      'Modular packet framing & error handling',
    ],
    tech: ['Python', 'TCP Sockets', 'Protocol Parsing', 'Serialization'],
    links: [{ label: 'GitHub Repo', url: 'https://github.com/ipartzix/voidchat' }],
    featured: false,
  },
  {
    id: 'ai-ml-journey',
    category: 'llm',
    badge: 'MLE EDUCATION',
    title: 'AI-ML-ENGINEERING-JOURNEY',
    description:
      'Comprehensive end-to-end AI/ML engineering codebase covering mathematical foundations, Machine Learning algorithms, Deep Learning (PyTorch), and MLOps pipelines.',
    highlights: [
      'PyTorch model training loops & custom loss functions',
      'MLOps, model serving, and pipeline optimization',
      'Scalable software architecture for ML deployment',
    ],
    tech: ['Python', 'PyTorch', 'MLOps', 'NumPy', 'PostgreSQL'],
    links: [{ label: 'GitHub Repo', url: 'https://github.com/ipartzix/AI-ML-ENGINEERING-JOURNEY' }],
    featured: true,
  },
  {
    id: 'sql-learning',
    category: 'db',
    badge: 'DATABASE SYSTEMS FOR AI',
    title: 'SQL-Learning (PostgreSQL)',
    description:
      'Structured relational database repository documenting PostgreSQL schema design, B-tree indexing, complex query optimization, and database architecture for ML backends.',
    highlights: [
      'PostgreSQL schema normalization & indexing strategies',
      'Window functions, CTEs, and aggregation pipelines',
      'Data storage layer for ML model inference logs',
    ],
    tech: ['PostgreSQL', 'SQL', 'MySQL', 'Data Infrastructure'],
    links: [{ label: 'GitHub Repo', url: 'https://github.com/ipartzix/SQL-Learning' }],
    featured: false,
  },
  {
    id: 'faang-dsa',
    category: 'systems',
    badge: 'ALGORITHMIC ENGINEERING',
    title: 'FAANG-DSA-Python',
    description:
      'Data Structures & Algorithms implementations in Python & C focused on computational complexity optimization, memory efficiency, and problem-solving.',
    highlights: [
      'Graph algorithms, DP, Sliding Window, Heap & Trees',
      'Optimized space/time complexity bounds',
      'Core CS algorithmic rigor',
    ],
    tech: ['Python', 'C', 'DSA', 'Algorithms'],
    links: [{ label: 'GitHub Repo', url: 'https://github.com/ipartzix/FAANG-DSA-Python' }],
    featured: false,
  },
  {
    id: 'film-fusion',
    category: 'llm',
    badge: 'GENERATIVE AI WEB APP',
    title: 'Film Fusion',
    description:
      'AI-driven movie recommendation engine integrating Google Gemini LLM API for natural language prompt processing with TMDB REST API.',
    highlights: [
      'Gemini AI LLM prompt engineering',
      'Async REST API integration & Vercel deployment',
    ],
    tech: ['JavaScript', 'Gemini AI', 'TMDB API'],
    links: [
      { label: 'Live Demo', url: 'https://film-fusion-001.vercel.app/' },
      { label: 'Code', url: 'https://github.com/ipartzix/Film-Fusion' },
    ],
    featured: false,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'aiml',
    title: 'Deep Learning, LLMs & Data Science',
    type: 'icons',
    items: [
      { name: 'PyTorch', star: 'PRIMARY', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
      { name: 'Transformers & LoRA', star: 'LLM', icon: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg' },
      { name: 'TensorFlow / Keras', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
      { name: 'Scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
      { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
      { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      { name: 'Matplotlib / Seaborn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    type: 'icons',
    items: [
      { name: 'Python', star: 'PRIMARY', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    ],
  },
  {
    id: 'cs',
    title: 'Core CS & ML Systems',
    type: 'list',
    items: [
      'Data Structures & Algorithms (Arrays, DP, Graphs, Sliding Window)',
      'LLM Fine-Tuning (LoRA/PEFT), Constrained Scoring & Thresholding',
      'Database Management Systems (MySQL, PostgreSQL, Distributed DBMS)',
      'Operating Systems (OS) & Computer Networks (TCP Sockets)',
      'Data Mining, Exploratory Data Analysis (EDA) & Model Evaluation',
    ],
  },
  {
    id: 'tools',
    title: 'Databases & Developer Tools',
    type: 'icons',
    items: [
      { name: 'PostgreSQL', star: 'PRIMARY', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Kaggle', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kaggle/kaggle-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Jupyter / Colab', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
    ],
  },
];

export const PUBLICATIONS = [
  {
    tag: 'PEER-REVIEWED PUBLICATION 1 · IGI GLOBAL (2025)',
    title: 'Training BCI-Based Assistive Technology for People with Disabilities',
    authors: 'Partha Paul, Rupam Hazra, Parag Chatterjee, Soumen Ghosh, Sudeep Biswas',
    venue: 'IGI Global Scientific Publishing, 2025',
    summary:
      'Developed a framework for Brain-Computer Interface (BCI) systems, focusing on optimizing neural signal processing to enhance accessibility for individuals with severe motor impairments.',
    highlights: [
      { val: 'BCI Framework', lbl: 'Brain-Computer Interface' },
      { val: 'Signal Processing', lbl: 'EEG Neural Decoding' },
      { val: 'Assistive AI', lbl: 'Human-Computer Interaction' },
    ],
    url: 'https://www.igi-global.com/affiliate/partha-paul/514208',
    accent: 'cyan',
  },
  {
    tag: 'PEER-REVIEWED PUBLICATION 2 · IGI GLOBAL (2026)',
    title: 'Branding and Identity Through Culturally Sensitive GenAI',
    authors: 'Partha Paul, Rupam Hazra, Parag Chatterjee, Soumen Ghosh',
    venue: 'IGI Global Scientific Publishing, 2026',
    summary:
      'Investigated the implementation of Generative AI in branding, focusing on fine-tuning models to respect cultural nuances and produce ethically aligned visual & textual brand identities.',
    highlights: [
      { val: 'Generative AI', lbl: 'Model Fine-Tuning' },
      { val: 'Cultural AI Ethics', lbl: 'Nuanced Alignment' },
      { val: 'IGI Global', lbl: 'Chapter Publication' },
    ],
    url: 'https://www.igi-global.com/gateway/chapter/400546',
    accent: 'purple',
  },
];

export const EDUCATION = [
  {
    date: '08/2023 – PRESENT (EXPECTED JULY 2027)',
    degree: 'B.Tech, Computer Science and Engineering',
    institution: 'Global Institute of Management and Technology (GIMT)',
    detail:
      'Affiliated to MAKAUT, Krishnanagar, West Bengal | Coursework: Machine Learning, Deep Learning, Data Mining, DSA, DBMS, Distributed DBMS, Operating Systems, Computer Networks, OOPs',
    scores: ['CGPA: ~8.0 / 10', 'Latest Year GPA: 8.7 / 10'],
  },
  {
    date: 'COMPLETED 2023',
    degree: 'Higher Secondary (12th Grade)',
    institution: 'Chakdaha Purbachal Vidhyapith (HS)',
    detail: 'WBCHSE | Stream: Pure Science',
    scores: ['Percentage: 68%'],
  },
  {
    date: 'COMPLETED 2021',
    degree: 'Secondary (10th Grade)',
    institution: 'Chakdaha Purbachal Vidhyapith (HS)',
    detail: 'West Bengal Board of Secondary Education (WBBSE)',
    scores: ['Percentage: 86%'],
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Convolutional Neural Networks',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'In progress',
  },
  {
    name: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford Online (Coursera)',
    date: '10/2026',
  },
  {
    name: 'AI/ML for Geodata Analytics',
    issuer: 'Indian Institute of Remote Sensing (IIRS), ISRO',
    date: '08/2026',
  },
  {
    name: 'Fundamentals of Generative AI',
    issuer: 'Microsoft Learn',
    date: '01/2025 – 03/2025',
  },
];

export const ACHIEVEMENTS = [
  'Built Banking Intent Intelligence (Qwen3-0.6B + LoRA) reaching 92.5% accuracy on Banking77, beating zero-shot Gemini 3.5 Flash-Lite (77.75%) with offline CPU inference.',
  'Engineered LeafScanAI (EfficientNet-B0) achieving 95.47% test accuracy across 19 disease classes and 22,169 images.',
  'Published 2 Peer-Reviewed Academic Papers in IGI Global (2025 & 2026).',
  'Selected Team Member for Smart India Hackathon (SIH) — AI Category.',
];

export const SEARCH_ITEMS = [
  { title: 'Home / Machine Learning Engineer (MLE)', category: 'Navigation', link: '#home' },
  { title: 'About Partha Paul (MLE & B.Tech CSE)', category: 'Navigation', link: '#about' },
  { title: 'Banking Intent Intelligence — Qwen3-0.6B + LoRA (92.5% Acc)', category: 'Main Project', link: 'https://github.com/ipartzix/banking-intent-intelligence' },
  { title: 'Hugging Face Model: qwen3-0.6b-banking-intent', category: 'Model Weights', link: 'https://huggingface.co/ipartzix/qwen3-0.6b-banking-intent' },
  { title: 'LeafScanAI: Crop Disease Detection — EfficientNet-B0 (95.47% Acc)', category: 'Computer Vision', link: 'https://github.com/ipartzix/crop-disease-detection' },
  { title: 'VoidChat — Decentralized P2P Messaging (TCP Sockets)', category: 'Distributed Systems', link: 'https://github.com/ipartzix/voidchat' },
  { title: 'AI-ML-ENGINEERING-JOURNEY (GitHub Repo)', category: 'GitHub Repo', link: 'https://github.com/ipartzix/AI-ML-ENGINEERING-JOURNEY' },
  { title: 'SQL-Learning (PostgreSQL Repo)', category: 'GitHub Repo', link: 'https://github.com/ipartzix/SQL-Learning' },
  { title: 'FAANG-DSA-Python (GitHub Repo)', category: 'GitHub Repo', link: 'https://github.com/ipartzix/FAANG-DSA-Python' },
  { title: 'Film Fusion (AI Movie Recommender)', category: 'Live App', link: 'https://film-fusion-001.vercel.app/' },
  { title: 'PyTorch, Transformers, LoRA & TensorFlow Stack', category: 'Skills', link: '#skills' },
  { title: '2 Academic Research Publications in IGI Global', category: 'Research', link: '#publications' },
  { title: 'Education (GIMT · Latest GPA 8.7/10 · CGPA ~8.0/10)', category: 'Education', link: '#education' },
  { title: 'Certifications (DeepLearning.AI, ISRO IIRS, Microsoft Learn)', category: 'Certification', link: '#resume' },
  { title: 'Contact & Send Message', category: 'Contact', link: '#contact' },
  { title: 'Download Latest Resume PDF', category: 'Action', link: '/assets/Partha_Paul_Resume_latest.pdf' },
];
