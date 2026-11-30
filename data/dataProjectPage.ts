export type ProjectHighlight =
  | string
  | {
      textKey: string
      subItems?: string[]
    }

export interface ProjectItem {
  id: string
  name: string
  periodKey: string
  roleKey?: string
  summaryKey: string
  techStack: string[]
  highlights: ProjectHighlight[]
  repoUrl?: string
}

export const projectsFe: ProjectItem[] = [
  {
    id: "dat-document-control",
    name: "DAT Document Control",
    periodKey: "projects.fe.items.dat.period",
    summaryKey: "projects.fe.items.dat.summary",
    techStack: [
      "ReactJs",
      "Vite",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Ant Design",
      "Axios",
    ],
    highlights: [
      "projects.fe.items.dat.b1",
      "projects.fe.items.dat.b2",
      "projects.fe.items.dat.b3",
      "projects.fe.items.dat.b4",
    ],
  },
  {
    id: "recruitment-management-system",
    name: "Recruitment Management System",
    periodKey: "projects.fe.items.rms.period",
    summaryKey: "projects.fe.items.rms.summary",
    techStack: [
      "ReactJs",
      "Vite",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Axios",
    ],
    highlights: [
      "projects.fe.items.rms.b1",
      "projects.fe.items.rms.b2",
      "projects.fe.items.rms.b3",
      "projects.fe.items.rms.b4",
    ],
  },
  {
    id: "banh-mi-nhu-y",
    name: "Bánh mì Như Ý E-Commerce Website",
    periodKey: "projects.fe.items.nhuy.period",
    summaryKey: "projects.fe.items.nhuy.summary",
    techStack: [
      "ReactJs",
      "Vite",
      "NextJs",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Axios",
      "Ant Design",
      "Shadcn",
      "React Hook Form",
      "Zod",
    ],
    highlights: [
      "projects.fe.items.nhuy.b1",
      "projects.fe.items.nhuy.b2",
      "projects.fe.items.nhuy.b3",
      "projects.fe.items.nhuy.b4",
    ],
  },
]

export const projectsBe: ProjectItem[] = [
  {
    id: "booking-room-website",
    name: "Booking Room Website",
    periodKey: "projects.be.items.booking.period",
    roleKey: "projects.be.items.booking.role",
    summaryKey: "projects.be.items.booking.summary",
    techStack: [
      "Spring Boot",
      "MySQL",
      "JWT",
      "VNPAY API",
      "OAuth2(Google, Github)",
      "Spring AI",
      "Redis",
      "Bucket4j",
      "RabbitMQ",
    ],
    highlights: [
      "projects.be.items.booking.b1",
      {
        textKey: "projects.be.items.booking.b2Title",
        subItems: [
          "projects.be.items.booking.b2_1",
          "projects.be.items.booking.b2_2",
          "projects.be.items.booking.b2_3",
          "projects.be.items.booking.b2_4",
          "projects.be.items.booking.b2_5",
          "projects.be.items.booking.b2_6",
          "projects.be.items.booking.b2_7",
        ],
      },
    ],
    repoUrl: "https://github.com/chinhanne/BookingRoom.git",
  },
  {
    id: "ecommerce-website-be",
    name: "E-commerce Website",
    periodKey: "projects.be.items.ecommerce.period",
    roleKey: "projects.be.items.ecommerce.role",
    summaryKey: "projects.be.items.ecommerce.summary",
    techStack: [
      "Java",
      "Spring Boot",
      "MySQL",
      "JWT",
      "VNPAY API",
      "Google OAuth2",
      "ReactJs",
    ],
    highlights: [
      "projects.be.items.ecommerce.b1",
      {
        textKey: "projects.be.items.ecommerce.b2Title",
        subItems: [
          "projects.be.items.ecommerce.b2_1",
          "projects.be.items.ecommerce.b2_2",
          "projects.be.items.ecommerce.b2_3",
          "projects.be.items.ecommerce.b2_4",
          "projects.be.items.ecommerce.b2_5",
          "projects.be.items.ecommerce.b2_6",
        ],
      },
    ],
    repoUrl: "https://github.com/chinhanne/DoAnChuyenNghanh.git",
  },
]
