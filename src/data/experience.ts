export type Experience = {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
};

export const experiences: Experience[] = [
  {
    role: "System Engineer",
    company: "Tata Consultancy Services",
    period: "2023 - Present",
    location: "Bengaluru, India",
    description:
      "Developing and maintaining enterprise insurance applications for HDFC Life, with a focus on payment processing, policy validation, API integration, and production support.",
    highlights: [
      "Developed and maintained Java-based payment applications using Spring Boot, supporting high-volume transactions across payment processing, reconciliation, and receipt generation.",
      "Delivered 15+ business requirements, including WhatsApp Payments, integration of new payment channels, policy services, CRM integrations, and third-party financial service integrations.",
      "Implemented REST and SOAP APIs for payment initiation and policy enquiries, secured with JWT-based authentication and Apigee rate limiting, supporting 50,000+ requests/day.",
      "Automated 3 daily transaction reports and retry batches, reducing manual effort by 2–3 person-hours per day and improving payment processing efficiency.",
      "Optimized SQL queries and batch jobs, cutting reconciliation runtime from 45 to 10 minutes and maintained Jenkins CI/CD, shortening releases 30% and resolving 40+ production incidents.",
    ],
    tech: ["Java", "Spring Boot", "Oracle DB", "AWS", "RESTFul APIs", "IBM Integration Designer"],
    current: true,
  },
  // {
  //   role: "System Engineer",
  //   company: "Tata Consultancy Services",
  //   period: "2023 - Present",
  //   location: "Bengaluru, India",
  //   description:
  //     "Worked in a cross-functional team building internal tooling and customer-facing features.",
  //   highlights: [
  //     "Developed reusable React component libraries adopted by 3 product teams.",
  //     "Implemented RESTful microservices with automated test coverage above 85%.",
  //     "Wrote CI/CD pipelines that cut deployment time from 30 minutes to 6 minutes.",
  //   ],
  //   tech: ["React", "Express", "MongoDB", "Docker", "Jenkins"],
  // },
];
