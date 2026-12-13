export const PROFILE = {
  name: 'Likhit Meshram',
  headline: 'Full-Stack & DevOps Engineer',
  bio: 'MCA student at MANIT Bhopal building scalable full-stack web applications and automated cloud infrastructure. Passionate about bridging clean MERN development with containerized CI/CD pipelines on AWS.',
  location: 'Bhopal / Pune, India',
  links: {
    email: 'mailto:likhit.meshram@example.com', // Replace with your email
    linkedin: 'https://linkedin.com/in/likhit-meshram', // Replace with your LinkedIn URL
    leetcode: 'https://leetcode.com/u/Likhit-19', // Replace with your LeetCode URL
    github: 'https://github.com/Likhit-19',
    dockerhub: 'https://hub.docker.com/u/likhit03',
  },
};

export const SKILLS = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'C', 'JavaScript (ES6+)', 'Bash'],
  },
  {
    category: 'Web & Databases',
    items: ['MongoDB', 'Express.js', 'React', 'Node.js', 'MySQL', 'REST APIs'],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      'AWS (EC2, IAM)',
      'Docker',
      'Jenkins',
      'Terraform',
      'Ansible',
      'Packer',
      'Git & GitHub',
    ],
  },
];

export const PROJECTS = [
  {
    title: 'NearTrip — Smart Nearby Discovery',
    description:
      'Location-aware MERN stack web application that automatically recommends nearby destinations and points of interest within a user-defined range bracket without requiring manual search queries.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Geolocation'],
    github: 'https://github.com/Likhit-19', // Update with exact repo slug if public
    live: '',
  },
  {
    title: 'End-to-End Java CI/CD Pipeline',
    description:
      'Automated build, containerization, and deployment workflow using Jenkins, Docker, and GitHub webhooks hosted on AWS EC2, automatically building and pushing versioned Java images to Docker Hub.',
    tags: ['Jenkins', 'Docker', 'AWS EC2', 'Java', 'GitHub'],
    github: 'https://github.com/Likhit-19/3-java-jenkins-docker-app',
    live: 'https://hub.docker.com/u/likhit03',
  },
  {
    title: 'AWS Infrastructure Automation Lab',
    description:
      'Declarative Infrastructure-as-Code templates and configuration management playbooks provisioning hardened EC2 environments, IAM roles, and automated server setups.',
    tags: ['Terraform', 'Ansible', 'Packer', 'AWS IAM', 'Bash'],
    github: 'https://github.com/Likhit-19',
    live: '',
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Maulana Azad National Institute of Technology (MANIT), Bhopal',
    period: '2025 – Present',
    details: 'NIMCET 2025 AIR 1963 • Focus on Data Structures, OS, Cloud & Distributed Systems',
  },
  {
    degree: 'B.Sc. in Computer Science',
    institution: 'Fergusson College (Autonomous), Pune — SPPU',
    period: 'Graduated 2025',
    details: 'Aggregate: 79.38% (5398 / 6800) • Core CS fundamentals, Algorithms & DBMS',
  },
];
