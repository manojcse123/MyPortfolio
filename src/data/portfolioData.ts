// Portfolio data for Manoj Kumaravel
export const portfolioData = {
  personal: {
    name: "Manoj Kumaravel",
    role: "Backend Developer",
    tagline: "Building Scalable & Efficient Web Solutions",
    summary:
      "Dedicated and detail-oriented Backend Developer with strong fundamentals in computer science and experience building efficient, scalable web applications. Proficient in developing RESTful APIs, managing databases, and delivering full-stack features using modern technologies. Enthusiastic to contribute to dynamic, growth-oriented teams.",
    email: "manoj20232027@gmail.com",
    phone: "+91 99423 34113",
    location: "Chennai, India",
    resumeUrl: "/resume.html", // Opens resume page that can be printed/saved as PDF
    profileImage: "/image.png", // Place your profile image in public folder
  },

  social: {
    github: "https://github.com/manojcse123",
    linkedin: "https://www.linkedin.com/in/manoj-k-528726297",
    leetcode: "https://leetcode.com/u/manojk_cse_rit/",
    skillrack: "http://www.skillrack.com/profile/474950/ed5e84e2978eb54fe40b698a6ea4509838e7ae00",
  },

  skills: {
    backend: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "RESTful APIs", level: 88 },
    ],
    frontend: [
      { name: "React.js", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "HTML/CSS", level: 90 },
      { name: "TypeScript", level: 75 },
    ],
    programming: [
      { name: "Java", level: 92 },
      { name: "C", level: 80 },
      { name: "Data Structures", level: 85 },
      { name: "Python", level: 75 },
    ],
    tools: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 92 },
      { name: "WebSockets", level: 78 },
    ],
  },

  projects: [
    {
      id: 1,
      title: "Certificate Verification System",
      description:
        "Built a comprehensive system to validate academic and professional certificates. Features a modern frontend dashboard with secure backend API for certificate authentication and verification.",
      technologies: ["React.js", "Node.js", "Express.js", "MySQL"],
      highlights: [
        "Secure certificate validation API",
        "Admin dashboard for certificate management",
        "QR code generation for quick verification",
        "Role-based access control",
      ],
      github: "#",
      live: "#",
      image: "/projects/certificate.png",
    },
    {
      id: 2,
      title: "AI Resume Screening App",
      description:
        "Developed an AI-powered web application that intelligently screens, ranks, and filters resumes based on dynamic job requirements. Helps recruiters find the best candidates efficiently.",
      technologies: ["React.js", "AI/ML", "Node.js", "Python"],
      highlights: [
        "AI-powered resume parsing",
        "Dynamic job requirement matching",
        "Candidate ranking algorithm",
        "Bulk resume processing",
      ],
      github: "#",
      live: "#",
      image: "/projects/resume.png",
    },
    {
      id: 3,
      title: "Chess Learning Platform",
      description:
        "Real-time multiplayer chess platform with interactive lessons, live chat, and challenge system. Built with WebSockets for seamless real-time gameplay experience.",
      technologies: ["React.js", "Node.js", "WebSockets", "Chess.js"],
      highlights: [
        "Real-time multiplayer gameplay",
        "Interactive chess lessons",
        "Live chat functionality",
        "Challenge and matchmaking system",
      ],
      github: "#",
      live: "#",
      image: "/projects/chess.png",
    },
  ],

  achievements: [
    {
      title: "Agentic Ethereum Hackathon Finalist",
      description: "Participated in the finals of Agentic Ethereum Hackathon",
      icon: "trophy",
    },
    {
      title: "Hackforge Hackathon Runner Up",
      description: "Secured 2nd place in Hackforge Hackathon",
      icon: "medal",
    },
    {
      title: "1750+ Skillrack Problems",
      description: "Solved 1750+ coding problems demonstrating strong DSA skills",
      icon: "code",
    },
    {
      title: "100+ LeetCode Problems",
      description: "Consistent problem solver on LeetCode platform",
      icon: "laptop",
    },
  ],

  certifications: [
    {
      title: "Node.js Developer Certification",
      issuer: "Udemy",
      year: "2024",
    },
    {
      title: "Java Programming Mastery",
      issuer: "Udemy",
      year: "2024",
    },
    {
      title: "React Frontend Developer",
      issuer: "Coursera",
      year: "2024",
    },
  ],

  education: [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Rajalakshmi Institute of Technology, Chennai",
      period: "2023 – 2027",
      grade: "CGPA: 8.61",
      current: true,
    },
    {
      degree: "12th Grade (State Board)",
      institution: "Center of Excellence (Model School), Chennai",
      period: "2022 – 2023",
      grade: "93%",
      current: false,
    },
    {
      degree: "10th Grade (CBSE)",
      institution: "Vidya Mandir Hr. Sec. School, Salem",
      period: "2020 – 2021",
      grade: "84%",
      current: false,
    },
  ],
};
