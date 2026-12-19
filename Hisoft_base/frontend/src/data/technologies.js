// =============================================
// HYPER INFOSOFT — Technologies Data
// =============================================

export const technologies = {
  frontend: [
    { name: 'React.js', icon: '⚛️', level: 95, desc: 'Enterprise React applications, SPAs, and component libraries' },
    { name: 'Next.js', icon: '▲', level: 88, desc: 'SSR/SSG web apps, SEO-optimized portals' },
    { name: 'Tailwind CSS', icon: '🎨', level: 92, desc: 'Utility-first CSS for rapid, consistent UI development' },
    { name: 'TypeScript', icon: '🔷', level: 85, desc: 'Type-safe JavaScript for large-scale applications' },
    { name: 'Material UI', icon: '🎯', level: 80, desc: 'Enterprise-grade React component library' },
    { name: 'Bootstrap', icon: '🅱️', level: 90, desc: 'Responsive web design framework' },
  ],
  backend: [
    { name: 'PHP / Laravel', icon: '🐘', level: 97, desc: 'Primary backend framework for enterprise web apps' },
    { name: 'Node.js', icon: '🟩', level: 88, desc: 'Real-time applications, REST APIs, microservices' },
    { name: 'Express.js', icon: '🚀', level: 85, desc: 'Lightweight Node.js REST API framework' },
    { name: 'Java', icon: '☕', level: 78, desc: 'Enterprise backend services and integrations' },
    { name: 'Spring Boot', icon: '🍃', level: 75, desc: 'Java-based microservices and enterprise APIs' },
    { name: 'Python', icon: '🐍', level: 82, desc: 'AI/ML development, data processing, automation scripts' },
  ],
  database: [
    { name: 'MySQL', icon: '🐬', level: 97, desc: 'Primary relational database for all ERP systems' },
    { name: 'SQL Server', icon: '🗄️', level: 95, desc: 'Enterprise database for complex business applications' },
    { name: 'PostgreSQL', icon: '🐘', level: 85, desc: 'Advanced open-source relational database' },
    { name: 'MongoDB', icon: '🍃', level: 80, desc: 'NoSQL database for flexible document storage' },
    { name: 'Redis', icon: '🔴', level: 82, desc: 'In-memory caching and real-time data store' },
    { name: 'Firebase', icon: '🔥', level: 78, desc: 'Realtime database for mobile and web applications' },
  ],
  mobile: [
    { name: 'Flutter', icon: '💙', level: 88, desc: 'Cross-platform mobile apps for Android & iOS' },
    { name: 'Android (Java)', icon: '🤖', level: 92, desc: 'Native Android application development' },
    { name: 'iOS (Swift)', icon: '🍎', level: 75, desc: 'Native iOS application development' },
    { name: 'React Native', icon: '⚛️', level: 82, desc: 'JavaScript-based cross-platform mobile development' },
  ],
  cloud: [
    { name: 'AWS', icon: '☁️', level: 82, desc: 'EC2, RDS, S3, Lambda, CloudFront deployment' },
    { name: 'Microsoft Azure', icon: '🔷', level: 78, desc: 'Azure VMs, App Service, SQL Database, DevOps' },
    { name: 'Google Cloud', icon: '🌐', level: 75, desc: 'GCE, Cloud SQL, Firebase, Cloud Run' },
    { name: 'Docker', icon: '🐳', level: 85, desc: 'Containerization for consistent development & deployment' },
    { name: 'Kubernetes', icon: '🎡', level: 72, desc: 'Container orchestration for production workloads' },
    { name: 'Nginx', icon: '🔧', level: 90, desc: 'Web server, reverse proxy, and load balancing' },
  ],
  devops: [
    { name: 'Git & GitHub', icon: '🐙', level: 97, desc: 'Version control and collaborative development' },
    { name: 'CI/CD Pipelines', icon: '⚙️', level: 80, desc: 'Automated build, test, and deployment workflows' },
    { name: 'REST APIs', icon: '🔗', level: 95, desc: 'Standard API design for all integrations' },
    { name: 'GraphQL', icon: '◼', level: 75, desc: 'Flexible query language for complex data requirements' },
  ],
};

export const techCategories = ['frontend', 'backend', 'database', 'mobile', 'cloud', 'devops'];

export const techCategoryLabels = {
  frontend: 'Frontend & UI',
  backend: 'Backend & APIs',
  database: 'Databases',
  mobile: 'Mobile Apps',
  cloud: 'Cloud & DevOps',
  devops: 'Tools & DevOps',
};

export default technologies;
