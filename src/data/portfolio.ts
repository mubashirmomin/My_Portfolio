export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  phoneHref: string;
  resumeUrl: string;
}

export interface InfoCardItem {
  label: string;
  value: string;
  icon: "graduation" | "location" | "cpu";
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  icon: "code" | "chart" | "brain" | "layers" | "terminal";
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  contributions: string[];
  githubUrl: string;
  variant: "rfm" | "intrusion" | "regression";
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  current?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLinks = {
  github: "https://github.com/mubashirmomin",
  linkedin: "https://linkedin.com/in/mubashir-momin-1a9894395",
  email: "mubashirmomin202520@gmail.com",
  phone: "+91 8655303062",
  phoneHref: "tel:+918655303062",
  resumeUrl: "/Mubashir_Momin_Resume.pdf",
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Mubashir Momin, a Computer Engineering student at Rizvi College of Engineering, Mumbai. I'm interested in developing software solutions and applying Artificial Intelligence and Machine Learning to practical problems.",
  "My experience includes working on machine learning models, data analysis, interactive dashboards, and full-stack applications integrating AI and IoT technologies.",
  "I believe in continuous learning, experimenting with new technologies, and turning ideas into functional solutions.",
];

export const ABOUT_CARDS: InfoCardItem[] = [
  {
    label: "Education",
    value: "B.E. Computer Engineering",
    icon: "graduation",
  },
  {
    label: "Location",
    value: "Mumbai, India",
    icon: "location",
  },
  {
    label: "Interests",
    value: "Software Engineering, AI & Machine Learning",
    icon: "cpu",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    subtitle: "Core syntax & web foundations",
    icon: "code",
    skills: ["Python", "JavaScript", "Java", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Data Science & Analytics",
    subtitle: "Exploration, statistics & insight",
    icon: "chart",
    skills: [
      "Data Analysis",
      "Exploratory Data Analysis",
      "Data Cleaning",
      "Statistical Analysis",
      "Data Visualization",
    ],
  },
  {
    title: "Machine Learning",
    subtitle: "Modeling & evaluation pipelines",
    icon: "brain",
    skills: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Model Evaluation",
      "Feature Engineering",
      "Scikit-learn",
    ],
  },
  {
    title: "Libraries & Frameworks",
    subtitle: "Scientific, UI & backend stacks",
    icon: "layers",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "Streamlit",
      "React",
      "Spring Boot",
    ],
  },
  {
    title: "Tools & Platforms",
    subtitle: "Version control & environments",
    icon: "terminal",
    skills: [
      "Git",
      "GitHub",
      "Google Colab",
      "Jupyter Notebook",
      "Conda",
      "VS Code",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "customer-segmentation",
    index: "01",
    title: "Customer Segmentation & Churn Prediction Dashboard",
    category: "Machine Learning & Analytics",
    description:
      "Developed a customer analytics solution using RFM features to segment retail customers based on engagement levels.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Plotly"],
    contributions: [
      "Engineered RFM features from retail transaction data.",
      "Built a machine learning model to predict customer retention risk.",
      "Developed an interactive Streamlit dashboard featuring segmentation analytics, churn insights, and downloadable reports.",
      "Generated actionable insights to identify high-value customers and customers at risk of churn.",
    ],
    githubUrl:
      "https://github.com/mubashirmomin/customer-segmentation-churn-prediction",
    variant: "rfm",
  },
  {
    id: "animal-intrusion-detection",
    index: "02",
    title: "Animal Intrusion Detection System",
    category: "AIoT & Full-Stack Engineering",
    description:
      "Developed a real-time animal intrusion detection system combining IoT motion sensing, AI image recognition, and full-stack technologies.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "ESP32",
      "Roboflow API",
    ],
    contributions: [
      "Built RESTful APIs using Spring Boot to process motion events and image uploads.",
      "Integrated Roboflow AI models for animal classification.",
      "Implemented confidence-based filtering to reduce false positives.",
      "Automated Telegram notifications with animal information, confidence scores, and timestamps.",
    ],
    githubUrl: "https://github.com/mubashirmomin/Animal_Intrusion_Project",
    variant: "intrusion",
  },
  {
    id: "house-price-prediction",
    index: "03",
    title: "House Price Prediction Using Machine Learning",
    category: "Predictive Modeling",
    description:
      "Built an end-to-end machine learning regression model to predict residential property prices using the Kaggle House Prices dataset.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    contributions: [
      "Performed data preprocessing and exploratory data analysis.",
      "Handled missing values and categorical encoding.",
      "Applied feature engineering and target log transformation.",
      "Trained and evaluated a Random Forest Regressor using 5-fold cross-validation.",
    ],
    githubUrl: "https://github.com/mubashirmomin/house-price-prediction",
    variant: "regression",
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    degree: "Bachelor of Engineering – Computer Engineering",
    institution: "Rizvi College of Engineering",
    period: "December 2023 – December 2027",
    scoreLabel: "CGPA",
    scoreValue: "8.87",
    current: true,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "D.G. Ruparel College of Arts, Science and Commerce",
    period: "2021 – 2023",
    scoreLabel: "Percentage",
    scoreValue: "67%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "St. Andrews High School",
    period: "2021",
    scoreLabel: "Percentage",
    scoreValue: "93%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Data Science for Engineers",
    issuer: "NPTEL – IIT Madras",
    domain: "Data Science & Applied Statistics",
  },
];
