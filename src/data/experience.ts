import type { ExperienceEntry } from "./types";

/**
 * Add a new role by appending an entry. Entries render newest first.
 * Every optional field is hidden when empty. Do not add anything that has not
 * been verified: employer names, dates, titles, and metrics must be accurate.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    id: "bmdpe-technologies",
    company: "BMDPE Technologies Pvt. Ltd.",
    title: "Software Engineer",
    // employmentType: "Full-time", // add once confirmed
    startDate: "2023-12",
    // endDate omitted: current role
    location: "Hyderabad, India",
    summary:
      "Production work on a school platform and a multi-app food delivery system: APIs, role-based access, payments, notifications, and the AWS path they ship on.",
    responsibilities: [],
    contributions: [],
    technologies: [],
    achievements: [],
    projects: [
      {
        name: "EduTrackio",
        projectId: "education-management",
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
        contributions: [
          "Built the FastAPI and MongoDB backend on AWS Lambda for parents, staff, and admins, covering fee collection and academic records.",
          "Set up multi-tier RBAC with JWT authentication and token refresh. Parent, Staff, and Admin access is scoped in middleware.",
          "Integrated a payment gateway for school-fee payments and Firebase Cloud Messaging for dues, announcements, and academic alerts.",
          "Optimized student-record queries in MongoDB with compound indexes and projection filters.",
          "Packaged the service with Docker and ECR, released it through GitHub Actions, and used EventBridge for scheduled work.",
        ],
      },
      {
        name: "Theez",
        projectId: "food-delivery",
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
        contributions: [
          "Built the shared FastAPI backend for customer, vendor, and delivery flows, including orders, authentication, and payments.",
          "Deployed FastAPI microservices on EC2 and ECS, with circuit breakers and graceful degradation.",
          "Added Redis caching on high-traffic endpoints and Celery for order-tracking notifications and background jobs.",
          "Authenticated all three apps with JWT and token refresh, and integrated payments with idempotent requests and retries.",
          "Stored restaurant and menu images on S3, and shipped weekly releases through CI/CD without downtime.",
        ],
      },
    ],
    visible: true,
  },
];
