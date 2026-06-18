// ============================================================
// SITE DATA — Edit this file to update all website content
// ============================================================

export const siteConfig = {
  name: "Hassan Ahmed",
  title: "Hassan Ahmed — AI & Computational Chemistry Researcher",
  description:
    "Building next-generation AI systems for molecular science, quantum chemistry, and scientific discovery.",
  tagline: "AI for Chemistry • Quantum Machine Learning • Computational Chemistry",
  shortBio:
    "Building next-generation AI systems for molecular science, quantum chemistry, and scientific discovery.",
  email: "hassan.ahmed@example.com",
  github: "https://github.com/hassanahmed",
  linkedin: "https://linkedin.com/in/hassanahmed",
  scholar: "https://scholar.google.com/citations?user=hassanahmed",
  orcid: "https://orcid.org/0000-0000-0000-0000",
  twitter: "https://twitter.com/hassanahmed",
};

export const aboutText = {
  paragraphs: [
    "I am a researcher at the intersection of artificial intelligence and molecular science, working to accelerate scientific discovery through machine learning. My work focuses on developing AI-enhanced methods for quantum chemical simulations, building machine learning potentials, and designing foundation models for molecular science.",
    "Currently completing my Master's degree in AI and Machine Learning Enhanced Quantum and Computational Chemistry at Xiamen University under the supervision of Prof. Pavlo O. Dral, I am developing novel conformer search algorithms that combine meta-dynamics with machine learning interatomic potentials.",
    "I will be joining the Hong Kong University of Science and Technology (HKUST) as a PhD student in Chemical and Biological Engineering, where I will continue pushing the frontiers of AI-driven molecular simulation and quantum chemistry.",
  ],
  interests: [
    "Machine Learning Potentials",
    "Quantum Chemistry",
    "Molecular Simulation",
    "Scientific AI",
    "Foundation Models for Science",
    "Computational Chemistry",
    "Conformer Search",
    "High-Performance Computing",
  ],
};

export const education = [
  {
    degree: "PhD in Chemical and Biological Engineering",
    school: "Hong Kong University of Science and Technology (HKUST)",
    location: "Hong Kong, China",
    period: "2025 – Present",
    status: "upcoming",
    description:
      "Continuing research in AI-enhanced molecular simulation and quantum chemistry at one of Asia's leading technical universities.",
    logo: "HKUST",
  },
  {
    degree: "MS in AI & ML Enhanced Quantum and Computational Chemistry",
    school: "Xiamen University",
    location: "Xiamen, China",
    period: "2022 – 2025",
    status: "current",
    description:
      "Thesis research on AI-enhanced conformer search methods using meta-dynamics and machine learning potentials (MLatom, AIQM). Supervised by Prof. Pavlo O. Dral.",
    logo: "XMU",
  },
  {
    degree: "BS in Analytical Chemistry",
    school: "University of Agriculture Faisalabad",
    location: "Faisalabad, Pakistan",
    period: "2017 – 2021",
    status: "completed",
    description:
      "Foundation in chemical sciences, spectroscopy, and quantitative analysis. Graduated with distinction.",
    logo: "UAF",
  },
];

export const research = [
  {
    id: "aitomia",
    title: "Aitomia",
    subtitle: "AI Assistant for Atomistic Simulations",
    description:
      "An intelligent AI assistant platform for atomistic and quantum chemical simulations, enabling researchers to run complex molecular calculations through natural language interfaces. Built on the Aitomia platform with integration into MLatom workflows.",
    longDescription:
      "Aitomia bridges the gap between complex quantum chemistry software and researchers by providing an AI-powered interface that understands scientific intent and translates it into accurate simulations.",
    technologies: ["Python", "MLatom", "AIQM2", "ORCA", "LLMs", "API Design"],
    category: "Platform",
    featured: true,
    github: "#",
    paper: "#",
    status: "Active",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "ani-neural-networks",
    title: "ANI Neural Networks",
    subtitle: "Machine Learning Potentials",
    description:
      "Development and benchmarking of ANI-family neural network potentials for accurate prediction of molecular energies, forces, and properties across chemical space. Systematic evaluation on diverse molecular datasets.",
    technologies: ["PyTorch", "TorchANI", "Python", "HPC", "CUDA"],
    category: "ML Potentials",
    featured: true,
    github: "#",
    paper: "#",
    status: "Active",
    color: "from-violet-500 to-purple-700",
  },
  {
    id: "conformer-search",
    title: "AI-Enhanced Conformer Search",
    subtitle: "MTD + Machine Learning",
    description:
      "A novel meta-dynamics (MTD) conformer search algorithm enhanced with machine learning interatomic potentials. The method achieves CREST-level accuracy at a fraction of the computational cost, using RMSD-based diversity filtering and AIQM refinement.",
    technologies: ["MLatom", "AIQM1/2", "Python", "RMSD", "Meta-dynamics"],
    category: "Algorithm",
    featured: true,
    github: "#",
    paper: "#",
    status: "Manuscript in preparation",
    color: "from-teal-500 to-cyan-600",
  },
  {
    id: "foundation-models",
    title: "Foundation Models for Molecular Science",
    subtitle: "Large-Scale Pre-training",
    description:
      "Exploring the application of large-scale foundation model architectures to molecular science. Work includes dataset curation, pre-training strategies, and evaluation benchmarks for generalizable molecular AI.",
    technologies: ["Transformers", "PyTorch", "Python", "Quantum Datasets", "DFT"],
    category: "Foundation Models",
    featured: false,
    github: "#",
    paper: "#",
    status: "Ongoing",
    color: "from-orange-500 to-rose-600",
  },
  {
    id: "qc-datasets",
    title: "Quantum Chemistry Datasets",
    subtitle: "Large-Scale Benchmarking",
    description:
      "Generation and curation of large-scale quantum chemistry datasets for machine learning benchmarking. Includes high-level DFT and ab initio calculations across diverse chemical spaces for training and evaluation of ML potentials.",
    technologies: ["ORCA", "VASP", "Python", "HPC", "DFT", "CCSD(T)"],
    category: "Datasets",
    featured: false,
    github: "#",
    paper: "#",
    status: "Ongoing",
    color: "from-emerald-500 to-green-600",
  },
];

export const publications = [
  {
    year: 2024,
    title:
      "AI-Enhanced Meta-Dynamics Conformer Search with Machine Learning Interatomic Potentials",
    authors: "Ahmed, H.; Dral, P. O.",
    journal: "Journal of Chemical Theory and Computation",
    volume: "",
    pages: "",
    doi: "10.1021/acs.jctc.2024.xxxxx",
    type: "Article",
    status: "In preparation",
    tags: ["Conformer Search", "ML Potentials", "Meta-dynamics"],
  },
  {
    year: 2024,
    title:
      "Benchmarking AIQM2 for Molecular Property Prediction Across Chemical Space",
    authors: "Ahmed, H.; Dral, P. O.",
    journal: "Physical Chemistry Chemical Physics",
    volume: "",
    pages: "",
    doi: "10.1039/D4CPxxxxxx",
    type: "Article",
    status: "In preparation",
    tags: ["AIQM2", "Benchmarking", "Quantum Chemistry"],
  },
];

export const skills = [
  { name: "Python", level: 95, category: "Programming" },
  { name: "PyTorch", level: 88, category: "ML Frameworks" },
  { name: "Machine Learning", level: 90, category: "AI/ML" },
  { name: "Quantum Chemistry", level: 87, category: "Science" },
  { name: "MLatom", level: 92, category: "Simulation" },
  { name: "ORCA", level: 85, category: "Simulation" },
  { name: "TorchANI", level: 83, category: "ML Frameworks" },
  { name: "Scientific Computing", level: 90, category: "Computing" },
  { name: "High Performance Computing", level: 80, category: "Computing" },
  { name: "Linux / Bash", level: 88, category: "Tools" },
  { name: "Git", level: 85, category: "Tools" },
  { name: "VASP", level: 75, category: "Simulation" },
  { name: "Deep Learning", level: 85, category: "AI/ML" },
  { name: "Docker", level: 70, category: "Tools" },
];

export const stats = [
  { label: "Research Projects", value: 5, suffix: "+" },
  { label: "Publications", value: 2, suffix: "+" },
  { label: "Citations", value: 12, suffix: "+" },
  { label: "Years Research", value: 3, suffix: "+" },
];

export const conferences = [
  {
    name: "ACS National Meeting & Exposition",
    location: "Boston, MA",
    year: "2025",
    role: "Presenter",
    topic: "AI-Enhanced Conformer Search Methods",
    status: "upcoming",
  },
  {
    name: "Molecular Modeling & Simulation Workshop",
    location: "Xiamen, China",
    year: "2024",
    role: "Presenter",
    topic: "Machine Learning Potentials for Conformer Search",
    status: "completed",
  },
  {
    name: "Scientific AI Symposium",
    location: "Hong Kong",
    year: "2025",
    role: "Attendee",
    topic: "Foundation Models for Chemistry",
    status: "upcoming",
  },
];

export const experience = [
  {
    title: "Research Assistant & AI Researcher",
    organization: "Dral Research Group, Xiamen University",
    period: "2022 – 2025",
    description:
      "Leading development of AI-enhanced conformer search algorithms integrating meta-dynamics with machine learning potentials. Benchmark studies against CREST on the Aitomia platform. Implementation in MLatom software package.",
    highlights: [
      "Developed MTD-based conformer search algorithm",
      "Integrated AIQM1/2 potentials for energy refinement",
      "Benchmarked against CREST on real drug-like molecules",
      "Contributed to MLatom open-source package",
    ],
  },
  {
    title: "Computational Chemistry Researcher",
    organization: "University of Agriculture Faisalabad",
    period: "2020 – 2022",
    description:
      "Undergraduate research in computational chemistry and spectroscopy. Applied quantum chemical calculations to study molecular properties and reaction mechanisms.",
    highlights: [
      "DFT calculations using Gaussian and ORCA",
      "Molecular dynamics simulations",
      "Spectroscopic data analysis",
      "Scientific computing with Python",
    ],
  },
];
