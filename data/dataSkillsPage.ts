export interface SkillGroup {
  id: string
  title: string
  subtitle: string
  accent: "indigo" | "cyan" | "violet" | "emerald" | "amber" | "rose"
  items: string[]
}

export const skillsFeData: SkillGroup[] = [
  {
    id: "frontend",
    title: "skills.fe.frontend",
    subtitle: "skills.fe.frontendDesc",
    accent: "indigo",
    items: [
      "skills.items.html",
      "skills.items.css",
      "skills.items.javascript",
      "skills.items.typescript",
      "skills.items.jquery",
      "skills.items.react",
      "skills.items.next",
    ],
  },
  {
    id: "ui-design",
    title: "skills.fe.uiDesign",
    subtitle: "skills.fe.uiDesignDesc",
    accent: "cyan",
    items: [
      "skills.items.responsive",
      "skills.items.tailwind",
      "skills.items.antd",
      "skills.items.shadcn",
      "skills.items.figma",
      "skills.items.photoshop",
    ],
  },
  {
    id: "others",
    title: "skills.fe.others",
    subtitle: "skills.fe.othersDesc",
    accent: "violet",
    items: [
      "skills.items.restApi",
      "skills.items.zustand",
      "skills.items.tanstackQuery",
      "skills.items.gitGitlab",
      "skills.items.redux",
      "skills.items.reactHookForm",
      "skills.items.zod",
    ],
  },
]

export const skillsBeData: SkillGroup[] = [
  {
    id: "programming-languages",
    title: "skills.be.programmingLanguages",
    subtitle: "skills.be.programmingLanguagesDesc",
    accent: "indigo",
    items: [
      "skills.items.java",
      "skills.items.sql",
      "skills.items.csharp",
      "skills.items.javascript",
    ],
  },
  {
    id: "frameworks-platforms",
    title: "skills.be.frameworksPlatforms",
    subtitle: "skills.be.frameworksPlatformsDesc",
    accent: "rose",
    items: [
      "skills.items.spring",
      "skills.items.react",
      "skills.items.aspnetCore",
      "skills.items.restApi",
      "skills.items.html",
      "skills.items.css",
      "skills.items.bootstrap",
      "skills.items.responsive",
      "skills.items.figma",
    ],
  },
  {
    id: "aws-services",
    title: "skills.be.awsServices",
    subtitle: "skills.be.awsServicesDesc",
    accent: "amber",
    items: [
      "skills.items.awsCloudWatch",
      "skills.items.awsLambda",
      "skills.items.awsCloudFormation",
      "skills.items.awsIam",
      "skills.items.awsSns",
      "skills.items.awsEc2",
      "skills.items.awsS3",
    ],
  },
  {
    id: "database",
    title: "skills.be.database",
    subtitle: "skills.be.databaseDesc",
    accent: "cyan",
    items: [
      "skills.items.mssql",
      "skills.items.mysql",
      "skills.items.mongodb",
    ],
  },
  {
    id: "tools",
    title: "skills.be.tools",
    subtitle: "skills.be.toolsDesc",
    accent: "violet",
    items: [
      "skills.items.git",
      "skills.items.vscode",
      "skills.items.docker",
      "skills.items.intellij",
      "skills.items.postman",
    ],
  },
  {
    id: "soft-skills",
    title: "skills.be.softSkills",
    subtitle: "skills.be.softSkillsDesc",
    accent: "emerald",
    items: [
      "skills.items.problemSolving",
      "skills.items.communication",
      "skills.items.teamwork",
      "skills.items.computerLiteracy",
      "skills.items.fastLearning",
      "skills.items.english",
    ],
  },
]
