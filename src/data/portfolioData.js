export const skillGroups = [
  { title: 'Programming', items: ['Python', 'SQL', 'Javascript', 'R'] },
  { title: 'Tools / Framework', items: ['Node.js', 'PostgreSQL', 'React', 'REST APIs', 'Django'] },
  { title: 'Engineering', items: ['Docker', 'Gitlab', 'CI/CD', 'Agile/Scrum'] },
  { title: 'Visualization', items: ['Tableau', 'Microsoft Power BI'] },
  { title: 'IoT', items: ['ESP32', 'Arduino(C++)', 'Blynk IoT Platform'] },
  { title: 'Languages', items: ['Indonesian (Native)', 'English (Professional Working Proficiency)', 'Arabic (Limited Working Proficiency)'] },
];
export const skills = skillGroups[0].items;

export const experience = [
  {
    title: 'Coding Instructor',
    company: 'PT Generasi Kode Cerdas (KodeKiddo)',
    period: 'Feb 2025 - Feb 2026',
    points: [
      'Delivered project-based coding and STEM curriculum to 120+ students across 5 classes, teaching Python / Scratch / JavaScript / HTML & CSS fundamentals such as variables, loops, conditionals, functions, and debugging, with 85% of students completing a final project.',
      'Collaborated with 6 fellow instructors to design and refine lesson plans, assessments, and project briefs, and incorporated feedback from each cohort to improve the clarity and engagement of the learning materials.',
      'Guided students through the full build cycle of small programs and games, from problem decomposition and algorithm design to testing and debugging, strengthening their logical thinking and problem-solving skills.',
    ],
  },
];

export const projects = [
  {
    title: 'RNA-seq Data Analysis - Molecular Subtype Discovery in Lung Adenocarcinoma',
    description:
      'Developed a reproducible RNA-seq analysis workflow for TCGA lung adenocarcinoma (LUAD) data, covering 500+ primary tumor samples and approximately 60,000 gene features.',
    image: '/images/RNADataAnalyst.jpeg',
    links: [
      { label: 'Source Code', url: 'https://github.com/hugozxcc/luad-clustering' },
      { label: 'Reserach Paper', url: 'https://drive.google.com/drive/folders/1tBHVRFtbu3xQKs5rFvja7e4149MqrTQj?usp=sharing' },
    ],
  },
  {
    title: 'CUSTOMER CHURN PREDICTION SYSTEM',
    description:
      'Built an end-to-end churn prediction pipeline analyzing 7,000+ telecom customer records to identify at-risk customers before they leave.',
    image: '/images/Churn Analysis.jpeg',
    links: [
      { label: 'Source Code', url: 'https://github.com/Fasain26/telco-churn-analysis' },
      { label: 'Live App', url: 'https://telco-churn-analysis-098.streamlit.app/' },
    ],
  },
  {
    title: 'CUSTOMER SEGMENTATION ANALYSIS (RFM + K-MEANS)',
    description:
      'End-to-end RFM segmentation of 5,856 retail customers using PostgreSQL window functions, validated with K-Means (Python) and presented via a Tableau dashboard and React landing page.',
    image: '/images/RFM.jpeg',
    links: [{ label: 'Source Code', url: 'https://github.com/Fasain26/RFM-segmentation-project.git' },
            { label: 'Tableau Public', url: 'https://public.tableau.com/app/profile/fabiano.intama/viz/1_17905767398310/CustomerSegmentationAnalysisOnlineRetailIIRFM?publish=yes' },
    ],
  },
  {
    title: 'IOT TEMPERATURE MONITORING SYSTEM',
    description:
      'Built a real-time temperature monitoring device using ESP32 and a DS18B20 sensor, displaying live readings on an OLED screen, programmed in C++ (Arduino framework).',
    image: '/images/IoT.jpeg',
    links: [{ label: 'Source Code', url: 'https://github.com/Fasain26/Salary-YearsOfExperience.git' }],
  },
];

export const contactLinks = [
  { label: 'Email Me', url: 'mailto:fabianos.intama@binus.ac.id' },
  { label: 'GitHub', url: 'https://github.com/Fasain26/' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/fabiano-salmaen-intama/' },
  { label: 'Instagram', url: 'https://www.instagram.com/fabiano.salman?igsh=M2tkN21qcTQwd3Jm' },
];

export const education = {
  school: 'Binus University, Jakarta',
  degree: 'Computer Science',
  focus: 'Concentration in Database',
  period: 'Graduating December 2026',
};

export const tech = ['Python', 'SQL', 'Power BI', 'Machine Learning', 'ESP32', 'C++', 'React', 'Statistics', 'Node.js', 'PostgreSQL'];

export const certifications = [
  { title: 'Bootcamp Data Analytics', issuer: 'RevoU', year: '2023', url: 'https://drive.google.com/file/d/1Pg6tP9YaVtfB7Le03hNo0cP-dTlYb1Om/view' },
  { title: 'Guide to Learn R with AI', issuer: 'DQLab', year: '2024', url: 'https://drive.google.com/file/d/1xjOOYxHqgOceVfQf8kb1cWQDD9PRaY0L/view?usp=sharing'},
  { title: 'Data Analytics Workshop: Tableau, KNIME, and Python', issuer: 'Patria&Co', year: '2024', url: 'https://drive.google.com/file/d/1WF1hW8AnGh-XxcWIePms7PEc2cpJOtVL/view?usp=sharing' },
  { title: 'SQL Course: Learn SQL from Beginner to Advanced', issuer: 'Udemy', year: '2026', url: 'https://www.udemy.com/certificate/UC-837813e0-d080-46cd-bcc6-28bb73f4f20e/'},
  
];
