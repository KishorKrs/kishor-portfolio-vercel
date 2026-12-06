export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType?: string;
  period: string;
  duration: string;
  location: string;
  category: "engineering" | "volunteering";
  summary: string;
  highlights: string[];
  projects?: { name: string; description: string }[];
  skills: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  organization: string;
  period: string;
  domain: "Data & Cloud" | "Full-Stack" | "3D & Systems";
  summary: string;
  impact: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  grade?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  level: number; // 1 to 5
}

export const profile = {
  name: "Kishor Sharma",
  pronouns: "He/Him",
  initials: "KS",
  headline: "Software/Data Engineer | High-volume Attractions | Turning raw data into operational magic",
  shortRole: "Software & Data Engineer",
  currentCompany: "Universal Studios Japan (USJ LLC)",
  location: "Greater Tokyo Area / Osaka, Japan",
  availability: "Open to opportunities in Tokyo (On-site · Hybrid · Remote)",
  email: "rockkishor2002@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/kishorkumarsharma/",
  about:
    "With 5 years of relative experience in IT, I have grown the tendency to work in challenging and critical projects where quality matters.",
  narrative:
    "Engineering resilient data pipelines, serverless cloud architectures, high-traffic full-stack web platforms, and real-time 3D visualization systems across Japan, Thailand, and Nepal.",
  metrics: [
    {
      value: "70%",
      label: "Infra Cost Reduction",
      context: "AWS serverless transformation at Nankai Electric Railway",
    },
    {
      value: "45%",
      label: "Storage Cost Savings",
      context: "Optimized large-scale data pipelines & dataset linking",
    },
    {
      value: "22%",
      label: "Faster Data Processing",
      context: "Streamlined ETL workflows and backend throughput",
    },
    {
      value: "20%",
      label: "Performance Gain",
      context: "Scalable full-stack architecture & systems engineering",
    },
  ] satisfies ImpactMetric[],

  featuredProjects: [
    {
      id: "usj-attractions-data",
      title: "High-Volume Attractions Data & Software Systems",
      organization: "Universal Studios Japan (USJ LLC)",
      period: "Oct 2025 – Present",
      domain: "Data & Cloud",
      summary:
        "Building software and data engineering solutions in a high-volume theme park environment to turn raw operational telemetry into reliable, actionable magic.",
      impact: [
        "Supports mission-critical, high-throughput attraction operations in Osaka",
        "Bridges data engineering and full-stack software reliability",
      ],
      stack: ["Data Engineering", "Software Systems", "Python", "AWS", "Data Processing"],
    },
    {
      id: "nankai-serverless-pipelines",
      title: "AWS Serverless & Data Pipeline Modernization",
      organization: "Nankai Electric Railway Co. Ltd.",
      period: "Oct 2022 – Nov 2025",
      domain: "Data & Cloud",
      summary:
        "Led serverless cloud transformations and redesigned large-scale data pipelines to link enterprise datasets efficiently while cutting cloud and storage overhead.",
      impact: [
        "70% reduction in cloud infrastructure costs via AWS serverless migration",
        "45% lower storage costs and 22% faster data processing speeds",
        "20% increase in overall system performance",
      ],
      stack: ["AWS", "Python", "FastAPI", "Django", "PostgreSQL", "Docker"],
    },
    {
      id: "nankai-seat-allocation",
      title: "QR-Based Seat Allocation System",
      organization: "Nankai Electric Railway Co. Ltd.",
      period: "2022 – 2025",
      domain: "Full-Stack",
      summary:
        "Designed and built a QR code-based seating allocation web application that replaced manual processes and improved day-to-day operational efficiency.",
      impact: [
        "Eliminated manual seating coordination bottlenecks",
        "Delivered a responsive, user-centric React & Python full-stack solution",
      ],
      stack: ["React.js", "TypeScript", "Python", "Django", "FastAPI", "PostgreSQL"],
    },
    {
      id: "cotiviti-network-intelligence",
      title: "Network Intelligence Platform (U.S. Healthcare)",
      organization: "Cotiviti Nepal",
      period: "May 2021 – Nov 2022",
      domain: "Full-Stack",
      summary:
        "Contributed to high-traffic U.S. healthcare web applications integrating large-scale data systems, automated PDF report generation, and real-time data accuracy.",
      impact: [
        "Improved operational efficiency for medical personnel and insurance institutions",
        "Optimized cloud scalability, security, and data-processing cost efficiency",
      ],
      stack: ["Python", "Django", "Backbone.js", "JavaScript", "AWS", "MySQL"],
    },
    {
      id: "akapen-3d-cad-viewer",
      title: "Akapen 3D Viewer & Mechanical CAD System",
      organization: "E&T Nepal / Honda R&D (HRAP Thailand)",
      period: "May 2017 – Sep 2020",
      domain: "3D & Systems",
      summary:
        "Developed browser-based 3D CAD viewers for automotive and mechanical models using Three.js, featuring Product Manufacturing Information (PMI), feature recognition, and custom camera controls.",
      impact: [
        "Served onsite in Bangkok for Honda Research & Development (HRAP) rapid development workflows",
        "Built interactive 3D inspection tools for mechanical parts and assemblies",
      ],
      stack: ["Three.js", "JavaScript", "Web Technologies", "Version Control", "Linux"],
    },
    {
      id: "cuda-mac-driver",
      title: "CUDA Particle Simulation & macOS Audio Driver",
      organization: "E&T Nepal & Namespace Inc.",
      period: "Nov 2015 – Apr 2021",
      domain: "3D & Systems",
      summary:
        "Engineered parallel particle-method simulations in C/C++ with NVIDIA CUDA alongside low-level macOS audio driver development, iOS prototypes, FastAPI services, and Chrome extensions.",
      impact: [
        "Accelerated physical particle simulations with GPU parallel computing",
        "Delivered cross-layer engineering from kernel/driver level up to web extensions",
      ],
      stack: ["C/C++", "CUDA", "Parallel Programming", "Mac Driver Development", "FastAPI", "Chrome Extensions"],
    },
  ] satisfies FeaturedProject[],

  experiences: [
    {
      id: "usj",
      role: "Data Engineer | Software Engineer",
      company: "Universal Studios Japan (USJ LLC)",
      employmentType: "Contract",
      period: "Oct 2025 – Present",
      duration: "1 yr 3 mos",
      location: "Osaka, Japan · Hybrid",
      category: "engineering",
      summary:
        "Driving software and data engineering initiatives for high-volume attractions, turning raw operational data into reliable guest and operational experiences.",
      highlights: [
        "Building data and software workflows in a high-volume attraction environment.",
        "Turning raw operational data into actionable engineering magic.",
      ],
      skills: ["Data Engineering", "Software Development", "Python", "AWS", "Data Processing"],
    },
    {
      id: "nankai",
      role: "Full Stack Developer & Data Engineer",
      company: "Nankai Electric Railway Co. Ltd.",
      employmentType: "Permanent",
      period: "Oct 2022 – Nov 2025",
      duration: "3 yrs 2 mos",
      location: "Osaka, Japan · Hybrid",
      category: "engineering",
      summary:
        "Spearheaded scalable full-stack architectures, AWS serverless transformations, and optimized data pipelines to solve complex operational problems.",
      highlights: [
        "Technical Leadership: Designed and implemented scalable full-stack architectures, driving a 20% increase in system performance.",
        "Cloud & Serverless Solutions: Led AWS-based serverless transformations, cutting infrastructure costs by 70%.",
        "Full-Stack Proficiency: Built user-centric applications using Python/Django/FastAPI and React/JavaScript.",
        "Data Engineering: Designed optimized data pipelines, achieving a 45% reduction in storage costs and 22% faster data processing.",
        "Quality & Agile: Conducted thorough testing, code reviews, documentation, and agile sprint delivery.",
      ],
      projects: [
        {
          name: "Data Analysis Project",
          description: "Linked large datasets efficiently, saving costs and boosting workflow performance.",
        },
        {
          name: "Seat Allocation System",
          description: "Developed a QR code-based seating tool, replacing manual processes and improving operational efficiency.",
        },
      ],
      skills: ["Python", "AWS", "FastAPI", "Django", "React.js", "PostgreSQL", "Docker", "Data Processing"],
    },
    {
      id: "cotiviti",
      role: "Software Engineer II",
      company: "COTIVITI NEPAL (formerly Verscend Nepal)",
      employmentType: "Full-time",
      period: "May 2021 – Nov 2022",
      duration: "1 yr 7 mos",
      location: "Hattisar, Kathmandu, Nepal",
      category: "engineering",
      summary:
        "Contributed to high-traffic U.S. healthcare web applications, integrating large-scale data systems with a focus on security, accuracy, and scalability.",
      highlights: [
        "Developed and maintained high-traffic web applications for the U.S. healthcare sector.",
        "Integrated large-scale data systems using Python/Django and JavaScript/Backbone.js.",
        "Deployed and optimized applications on AWS for scalability and cost-efficiency.",
        "Designed and implemented automated PDF report generators and real-time data processing checks.",
      ],
      projects: [
        {
          name: "Network Intelligence Platform",
          description:
            "Web-based solution managing critical healthcare data for medical personnel, insurance companies, and institutions.",
        },
      ],
      skills: ["Django", "Python", "Backbone.js", "AWS", "Server Side", "High Traffic", "Quality Assurance"],
    },
    {
      id: "namespace",
      role: "Software Engineer",
      company: "Namespace Inc.",
      employmentType: "Full-time",
      period: "Sep 2020 – Apr 2021",
      duration: "8 mos",
      location: "Pulchowk, Kathmandu · Remote",
      category: "engineering",
      summary: "Delivered specialized systems and web engineering across macOS audio drivers and modern web services.",
      highlights: [
        "Developed macOS Audio Driver components alongside full-stack web services.",
        "Built APIs and browser tooling with FastAPI and Chrome Extensions.",
      ],
      skills: ["Mac Driver Development", "FastAPI", "Chrome Extensions", "Python", "C/C++"],
    },
    {
      id: "et-senior-nepal",
      role: "Senior Software Engineer",
      company: "E&T Nepal Pvt. Ltd.",
      employmentType: "Permanent",
      period: "May 2017 – Sep 2020",
      duration: "3 yrs 5 mos",
      location: "Lokanthali, Nepal · On-site",
      category: "engineering",
      summary:
        "Built a Three.js-powered 3D viewer for a Japanese engineering project to visualize and manage mechanical models and parts.",
      highlights: [
        "Developed 3D CAD viewer capabilities with extensive use of JavaScript and Three.js.",
        "Implemented feature recognition, PMI (Product Manufacturing Information) development, and custom camera handling.",
        "Led debugging, verification, and testing of complex 3D model workflows.",
      ],
      skills: ["Three.js", "JavaScript", "Version Control", "Software Systems", "Quality Assurance"],
    },
    {
      id: "et-thailand",
      role: "Senior System Engineer",
      company: "E&T Co. Ltd, Chiangmai, Thailand",
      period: "Nov 2017 – May 2018",
      duration: "7 mos",
      location: "Chiang Mai & Bangkok, Thailand",
      category: "engineering",
      summary:
        "Served onsite for Honda Research and Development (HRAP) in Bangkok, delivering 3D model inspection tools and intranet infrastructure.",
      highlights: [
        "Worked on Akapen Viewer, a 3D viewer for car models and parts supporting Honda's Rapid Development Process.",
        "Managed HRAP intranet operations and configured development/runtime environments.",
        "Led client meetings, project delivery, and user training onsite.",
      ],
      skills: ["Three.js", "Linux", "Software Systems", "Technical Documentation", "Public Speaking"],
    },
    {
      id: "et-software",
      role: "Software Engineer",
      company: "E&T Nepal Pvt. Ltd.",
      period: "Nov 2015 – Sep 2020",
      duration: "4 yrs 11 mos",
      location: "Sallaghari, Nepal",
      category: "engineering",
      summary: "Delivered multi-disciplinary engineering projects spanning GPU simulation, mobile prototyping, and Ruby on Rails.",
      highlights: [
        "Implemented parallel programming with CUDA and C/C++ for Particle Method Simulation.",
        "Developed an in-house designed prototype application for iOS.",
        "Built and maintained web application features using Ruby on Rails (ROR).",
      ],
      skills: ["C/C++", "Parallel Programming", "Software Systems", "Version Control", "Research"],
    },
    {
      id: "et-intern",
      role: "Intern",
      company: "E&T Nepal Pvt. Ltd.",
      period: "Jun 2015 – Aug 2015",
      duration: "3 mos",
      location: "Lokanthali, Kathmandu, Nepal",
      category: "engineering",
      summary: "Completed foundational software engineering internship following undergraduate Computer Engineering studies.",
      highlights: ["Contributed to production codebase workflows, version control, and software debugging."],
      skills: ["C", "C++", "Linux", "Version Control"],
    },
    {
      id: "tprf-volunteer",
      role: "Volunteer",
      company: "The Prem Rawat Foundation (TPRF)",
      period: "Jan 2011 – Present",
      duration: "16 yrs",
      location: "Nepal",
      category: "volunteering",
      summary:
        "Long-term volunteer supporting TPRF initiatives that provide nutritious local meals, free education access, health campaigns, and community programs for underprivileged children and families.",
      highlights: [
        "Supports Food for People programs providing daily nutritious local meals and free educational support.",
        "Participates in community organizing, fundraising, and health/education outreach campaigns.",
      ],
      skills: ["Community Organizing", "Leadership", "Fundraising", "Public Speaking", "Teaching"],
    },
  ] satisfies ExperienceItem[],

  skillGroups: [
    {
      title: "Data, Cloud & Infrastructure",
      description: "High-throughput pipelines, serverless architectures, and reliable relational databases.",
      skills: [
        "Amazon Web Services (AWS)",
        "Data Processing",
        "PostgreSQL",
        "MySQL",
        "Databases",
        "Docker",
        "Linux",
        "Shell Scripting",
        "Vagrant",
        "Service Automation",
      ],
    },
    {
      title: "Backend & Full-Stack APIs",
      description: "Production services built for high traffic, strict security, and low-latency response.",
      skills: [
        "Python",
        "Django",
        "FastAPI",
        "Back-End Web Development",
        "Server Side",
        "High Traffic",
        "HTTPS",
        "Selenium",
        "Quality Assurance",
        "Code Review",
      ],
    },
    {
      title: "Frontend, Mobile & 3D Graphics",
      description: "Interactive web applications, browser extensions, and real-time 3D CAD visualization.",
      skills: [
        "React.js",
        "TypeScript",
        "JavaScript",
        "Three.js",
        "React Native",
        "Backbone.js",
        "Front-End Development",
        "HTML",
        "Chrome Extensions",
        "Web Technologies",
      ],
    },
    {
      title: "Systems, Simulation & Leadership",
      description: "Low-level performance engineering paired with cross-cultural team leadership.",
      skills: [
        "C/C++",
        "Parallel Programming (CUDA)",
        "Mac Driver Development",
        "Software Systems",
        "Version Control",
        "Technical Documentation",
        "Research",
        "Leadership",
        "Public Speaking",
        "Teaching",
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      institution: "Kathmandu University (KU)",
      degree: "Bachelor's degree, Computer Engineering",
      period: "2011 – 2015",
      grade: "Grade: 3.08",
    },
    {
      institution: "Birat Science Campus",
      degree: "+2, Science",
      period: "2008 – 2010",
      grade: "Grade: 68%",
    },
    {
      institution: "Orchid Public School",
      degree: "SLC",
      period: "2004 – 2007",
      grade: "Grade: 82.67%",
    },
  ] satisfies EducationItem[],

  languages: [
    { name: "Nepali", proficiency: "Native or bilingual", level: 5 },
    { name: "Maithili", proficiency: "Native or bilingual", level: 5 },
    { name: "English", proficiency: "Full professional", level: 5 },
    { name: "Hindi", proficiency: "Professional working", level: 4 },
    { name: "Japanese", proficiency: "Limited working", level: 3 },
  ] satisfies LanguageItem[],

  causes: [
    "Animal Welfare",
    "Children",
    "Disaster & Humanitarian Relief",
    "Education",
    "Environment",
    "Health",
    "Human Rights",
    "Science & Technology",
    "Social Services",
  ],
};
