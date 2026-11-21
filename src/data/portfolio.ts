export const site = {
  title: "Kamal Ennam | Software Engineer | Python, FastAPI & AWS",
  description:
    "Software Engineer specializing in Python, FastAPI, AWS, MongoDB, and AI-powered applications.",
} as const;

export const profile = {
  name: "Kamal Ennam",
  brand: "KAMAL",
  role: "Software Engineer",
  location: "Hyderabad, Telangana",
  stackLine: ["Python Backend", "FastAPI", "AWS", "MongoDB", "AI"],
  intro:
    "I build scalable backend systems, production-ready APIs, cloud infrastructure, and AI-powered applications.",
  email: "ennamkamal123@gmail.com",
  phone: "+91 8340923044",
  phoneHref: "tel:+918340923044",
  github: "https://github.com/Kamalennam",
  githubLabel: "github.com/Kamalennam",
  linkedin: "https://www.linkedin.com/in/ennam-kamal-930a0a231",
  linkedinLabel: "linkedin.com/in/ennam-kamal-930a0a231",
  resumePath: "/Kamal_Ennam_Resume_.pdf",
  resumeFileName: "Kamal_Ennam_Resume_.pdf",
  footerNote: "Software Engineer · Python · FastAPI · AWS · AI",
} as const;

export const about = {
  paragraphs: [
    "I am a backend software engineer. Since December 2023 I have been at BMDPE Technologies in Hyderabad, building the APIs behind school operations and food delivery.",
    "The work is Python and FastAPI. Data sits in MongoDB, PostgreSQL, and Redis. Services run on AWS with Docker, Kubernetes, and CI/CD. I also build AI-enabled backend features, including resume parsing and job matching.",
  ],
  education: {
    degree: "B.Tech in Computer Science",
    school: "Malla Reddy Institute of Technology, Hyderabad",
    years: "2019–2023",
  },
} as const;

export type ExperienceProject = {
  name: string;
  slug: string;
  technologies: readonly string[];
  bullets: readonly string[];
};

export const experience = {
  role: "Software Engineer",
  company: "BMDPE Technologies Pvt. Ltd.",
  location: "Hyderabad",
  start: "Dec 2023",
  startDateTime: "2023-12",
  endLabel: "Present",
  summary:
    "Production work on a school platform and a multi-app food delivery system: APIs, role-based access, payments, notifications, and the AWS path they ship on.",
  projects: [
    {
      name: "EduTrackio",
      slug: "education-management",
      technologies: [
        "Python",
        "FastAPI",
        "MongoDB",
        "AWS Lambda",
        "Firebase",
        "Docker",
        "ECR",
        "GitHub Actions",
        "EventBridge",
        "JWT",
      ],
      bullets: [
        "Built the FastAPI and MongoDB backend on AWS Lambda for parents, staff, and admins, covering fee collection and academic records.",
        "Set up multi-tier RBAC with JWT authentication and token refresh. Parent, Staff, and Admin access is scoped in middleware.",
        "Integrated a payment gateway for school-fee payments and Firebase Cloud Messaging for dues, announcements, and academic alerts.",
        "Optimized student-record queries in MongoDB with compound indexes and projection filters.",
        "Packaged the service with Docker and ECR, released it through GitHub Actions, and used EventBridge for scheduled work.",
      ],
    },
    {
      name: "Theez",
      slug: "food-delivery",
      technologies: [
        "Python",
        "FastAPI",
        "MongoDB",
        "AWS EC2",
        "ECS",
        "Redis",
        "Celery",
        "S3",
        "Firebase",
        "JWT",
        "CI/CD",
      ],
      bullets: [
        "Built the shared FastAPI backend for customer, vendor, and delivery flows, including orders, authentication, and payments.",
        "Deployed FastAPI microservices on EC2 and ECS, with circuit breakers and graceful degradation.",
        "Added Redis caching on high-traffic endpoints and Celery for order-tracking notifications and background jobs.",
        "Authenticated all three apps with JWT and token refresh, and integrated payments with idempotent requests and retries.",
        "Stored restaurant and menu images on S3, and shipped weekly releases through CI/CD without downtime.",
      ],
    },
  ] satisfies readonly ExperienceProject[],
} as const;

export type ProjectLink = {
  href: string;
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  status: string;
  context: string;
  summary: string;
  cardTags: readonly string[];
  technologies: readonly string[];
  highlights: readonly string[];
  overview: string;
  problem: string;
  solution: string;
  features: readonly string[];
  architecture: readonly string[];
  decisions: readonly string[];
  challenges: readonly string[];
  outcome: readonly string[];
  links: readonly ProjectLink[];
  sourceNote?: string;
};

const githubProfile: ProjectLink = {
  href: profile.github,
  label: "GitHub profile",
};

const privateSource =
  "This product is private. The GitHub link goes to my profile, not a public repository for this system.";

export const projects: readonly Project[] = [
  {
    slug: "ai-job-agent",
    name: "AI Job Agent",
    subtitle: "AI-Powered Job Matching Platform",
    status: "In progress",
    context: "Personal project",
    summary:
      "AI-powered job discovery and matching platform that analyzes resumes and matches candidate skills against relevant job opportunities.",
    cardTags: ["Python", "FastAPI", "MongoDB", "Redis", "Celery", "JWT"],
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "MongoDB",
      "Beanie",
      "JWT",
      "Celery",
      "Redis",
      "Greenhouse API",
      "PyMuPDF",
      "pdfplumber",
      "Docker",
    ],
    highlights: [
      "Resume upload and PDF parsing with PyMuPDF and pdfplumber",
      "Structured candidate skills and resume metadata",
      "Job retrieval through the Greenhouse API",
      "Resume-specific matching on a FastAPI service",
    ],
    overview:
      "AI Job Agent turns an uploaded resume into structured skills and compares that profile with jobs collected from Greenhouse. Authentication, upload, parsing, deletion, job collection, and matching are implemented. Embedding and LLM scoring are the next phase.",
    problem:
      "A job search leaves resumes in one pile and openings in another. The useful step is reading the resume into structured skills and lining those skills up with jobs that were actually retrieved.",
    solution:
      "The API accepts a PDF resume, parses it, stores the metadata, and matches that profile to jobs collected from the Greenhouse API.",
    features: [
      "JWT authentication, plus resume upload, parsing, and deletion",
      "PDF parsing with PyMuPDF, and pdfplumber as a fallback",
      "Structured candidate skills and resume metadata in MongoDB",
      "Job retrieval from the Greenhouse API",
      "Resume-specific matching on skills, role, experience, and projects",
    ],
    architecture: [
      "The user signs in. The API issues a JWT.",
      "A resume PDF is uploaded and stored.",
      "A Celery worker parses it with PyMuPDF, falls back to pdfplumber, and writes structured skills and metadata to MongoDB through Beanie.",
      "Jobs are collected from the Greenhouse API.",
      "A deterministic score compares the resume with those jobs and the API returns the match.",
    ],
    decisions: [
      "FastAPI and Pydantic define the API contract.",
      "Beanie holds the async MongoDB models.",
      "Celery and Redis keep parsing and job collection off the request path. Worker queues cover resume, scraping, and matching.",
      "PyMuPDF is the primary parser. pdfplumber is the fallback.",
      "The current match score is deterministic so a result can be explained. Embedding and LLM scoring come after this phase.",
    ],
    challenges: [
      "Resume PDFs are inconsistent, so parsing cannot depend on a single library.",
      "A match has to stay explainable. The current score is built from skills, role, experience, and projects rather than an opaque model.",
    ],
    outcome: [
      "Auth, resume upload, parsing, deletion, Greenhouse job collection, and resume-specific matching are implemented.",
    ],
    links: [
      {
        href: "https://github.com/Kamalennam/ai-job-agent",
        label: "View on GitHub",
      },
    ],
  },
  {
    slug: "education-management",
    name: "EduTrackio",
    subtitle: "Education Management Platform",
    status: "Production",
    context: "BMDPE Technologies",
    summary:
      "School platform for parents, staff, and admins, covering fees, academic records, role-based access, and notifications.",
    cardTags: ["Python", "FastAPI", "MongoDB", "AWS", "Firebase", "JWT"],
    technologies: [
      "Python",
      "FastAPI",
      "MongoDB",
      "AWS",
      "AWS Lambda",
      "EventBridge",
      "Docker",
      "ECR",
      "GitHub Actions",
      "Firebase",
      "JWT",
    ],
    highlights: [
      "RBAC with JWT authentication and token refresh",
      "Fee collection, academic records, and a payment gateway",
      "Firebase notifications for dues, announcements, and alerts",
      "MongoDB query optimization and AWS deployment",
    ],
    overview:
      "EduTrackio is the API for a school platform used by parents, staff, and admins. It runs on FastAPI and MongoDB on AWS Lambda, and covers fees, academic records, access control, and notifications.",
    problem:
      "A school has to collect fees, keep academic records, and reach parents, staff, and admins without giving every user the same access.",
    solution:
      "One FastAPI service scopes each role in middleware and stores records in MongoDB. Payments and Firebase notifications sit on that same API.",
    features: [
      "Parent, Staff, and Admin roles with middleware-enforced RBAC",
      "JWT authentication and token refresh",
      "Fee collection and academic records",
      "Payment gateway integration for school-fee collection",
      "Firebase Cloud Messaging for fee reminders, announcements, and academic alerts",
      "Docker images in ECR, GitHub Actions releases, and EventBridge for scheduled work",
    ],
    architecture: [
      "Parents, staff, and admins sign in. Middleware checks the JWT and the role.",
      "FastAPI on AWS Lambda reads and writes MongoDB for fees, records, and accounts.",
      "Fee payments go out through the payment gateway.",
      "Firebase Cloud Messaging sends dues, announcements, and academic alerts.",
      "Images are built with Docker, stored in ECR, and released with GitHub Actions. EventBridge covers scheduled work.",
    ],
    decisions: [
      "Role checks live in middleware, with refresh tokens, so access rules are not copied into every handler.",
      "Student-record queries use compound indexes and projections instead of loading full documents.",
      "Lambda hosts the API. Docker, ECR, and GitHub Actions are the release path.",
      "Push notifications go through Firebase so reminders are not tied to the request cycle.",
    ],
    challenges: [
      "Parent, Staff, and Admin rules had to stay consistent across every API used by those roles.",
      "Student-record reads needed indexes and projections before they were fast enough for daily use.",
    ],
    outcome: [
      "Admin processing time came down by about 40% after fee and academic workflows were automated.",
      "No unauthorized access incidents since go-live.",
      "Staff reported roughly 35% faster task completion after the workflows were automated, based on internal feedback.",
      "Manual fee-collection effort dropped by 60%, and the on-time payment rate reached 97%.",
      "Firebase notification delivery success is 98% across devices.",
      "Compound indexes and projection filters cut average student-record load time by 45%.",
    ],
    links: [githubProfile],
    sourceNote: privateSource,
  },
  {
    slug: "food-delivery",
    name: "Theez",
    subtitle: "Multi-App Food Delivery Platform",
    status: "Production",
    context: "BMDPE Technologies",
    summary:
      "Shared FastAPI backend for customer, vendor, and delivery flows, with Redis, Celery, payments, and the AWS release path.",
    cardTags: ["Python", "FastAPI", "Redis", "Celery", "AWS", "S3"],
    technologies: [
      "Python",
      "FastAPI",
      "MongoDB",
      "AWS",
      "EC2",
      "ECS",
      "Redis",
      "Celery",
      "S3",
      "Firebase",
      "JWT",
      "CI/CD",
    ],
    highlights: [
      "One API for customer, vendor, and delivery order flows",
      "FastAPI microservices with Redis caching and Celery",
      "Payment integration, S3 media, and JWT across the apps",
      "CI/CD with zero-downtime weekly releases",
    ],
    overview:
      "Theez is one FastAPI backend for customers, vendors, and delivery partners. Redis, Celery, S3, and the EC2 and ECS services carry the production load.",
    problem:
      "Food delivery needs the customer, the restaurant, and the driver to share one order without three backends falling out of sync.",
    solution:
      "A shared FastAPI API owns the order rules for every client. Caching, background jobs, payments, and media sit beside that API, and releases go out without downtime.",
    features: [
      "Shared FastAPI backend for customer, vendor, and delivery flows",
      "Microservices on EC2 and ECS",
      "Redis caching on high-traffic endpoints",
      "Celery for order-tracking notifications and background jobs",
      "Payment integration with idempotent requests and retry logic",
      "Restaurant and menu images on S3",
      "JWT authentication with token refresh for every client of the API",
      "CI/CD for zero-downtime weekly releases",
    ],
    architecture: [
      "Customer, vendor, and delivery clients call one FastAPI API.",
      "Services run on EC2 and ECS, with circuit breakers and graceful degradation.",
      "Redis caches high-traffic reads. Celery handles notifications and other background work.",
      "Payments use idempotent requests and retries.",
      "Menu and restaurant images are stored on S3.",
      "CI/CD builds, tests, and deploys. Weekly releases ship without downtime.",
    ],
    decisions: [
      "One backend owns the order rules for every app.",
      "Redis sits in front of hot endpoints. Celery takes work that can finish after the response.",
      "Circuit breakers and graceful degradation wrap the services on EC2 and ECS.",
      "Payment requests are idempotent so a retry does not create a second charge.",
      "The pipeline is built so a weekly release does not take the apps down.",
    ],
    challenges: [
      "Three clients had to share authentication, payments, and notifications without drifting apart under peak order traffic.",
      "High-traffic reads were reaching MongoDB directly until Redis sat in front of those endpoints.",
    ],
    outcome: [
      "The apps stayed stable under peak-hour traffic.",
      "Backend error rate dropped by 52%, with 99.9% availability in production.",
      "Redis caching cut API response times by 42% and database query load by 60% during busy order windows.",
      "Deployments that used to take 45 minutes finish in under 8 minutes, with zero downtime on weekly releases.",
      "No unauthorized access incidents after launch.",
      "Celery notification delivery reached 98.7%.",
      "Payment success rate is 99.5%, and failure callbacks came down by 70%.",
      "Average image load time from S3 dropped by 55%.",
    ],
    links: [githubProfile],
    sourceNote: privateSource,
  },
];

export function getProject(slug: string | undefined) {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

export const skillGroups = [
  {
    title: "Backend",
    items: ["Python", "FastAPI", "REST APIs", "Pydantic", "Celery", "WebSockets"],
  },
  {
    title: "Databases & caching",
    items: ["MongoDB", "Beanie ODM", "PostgreSQL", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS",
      "EC2",
      "ECS",
      "Lambda",
      "S3",
      "CloudWatch",
      "IAM",
      "EventBridge",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
  },
  {
    title: "Auth & security",
    items: [
      "JWT",
      "Token refresh",
      "RBAC",
      "Session management",
      "HTTPS/TLS",
      "Input validation",
    ],
  },
  {
    title: "AI / Development",
    items: ["AI-assisted development", "GitHub Copilot", "Cursor", "Claude", "ChatGPT"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "JIRA"],
  },
] as const;

export const engineeringSteps = [
  {
    title: "Understand",
    text: "Clarify the requirement, who it is for, and the constraints before changing the system.",
  },
  {
    title: "Design",
    text: "Settle the architecture, the API contract, and the data model so the boundaries are explicit.",
  },
  {
    title: "Build",
    text: "Implement the service, the data access, and the integrations behind that contract.",
  },
  {
    title: "Test",
    text: "Check authentication, authorization, data access, payments, and the failure paths.",
  },
  {
    title: "Deploy",
    text: "Ship through CI/CD onto AWS, with containers and a release that does not require downtime.",
  },
  {
    title: "Monitor",
    text: "Watch the running system and use what it shows to fix the next bottleneck.",
  },
] as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
  { id: "resume", label: "Resume" },
] as const;

export const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    external: false,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    external: true,
  },
] as const;

export const footerLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
] as const;
