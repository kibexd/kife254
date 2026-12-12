"use client"

import { PageContainer } from "@/components/page-container"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Download,
  Github,
  Linkedin,
  X,
  Star,
  Briefcase,
  GraduationCap,
  Server,
  Globe,
  Shield,
  Code,
  Database,
  Cpu,
  Car,
  Brain,
  Rocket,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion"
import { CVPreview } from "@/components/cv-preview"
import { HoverImage } from "@/components/hover-image"

// Interfaces defined at the top of the file
interface EducationItem {
  school: string
  years: string
  location: string
  degree: string
  description: string
  achievements: string[]
  website?: string
}

interface ExperienceItem {
  position: string
  company: string
  years: string
  location?: string
  website?: string
  description: string[]
  technologies?: string[]
  projects?: { name: string; url: string }[]
}

interface TechnicalSkill {
  category: string
  icon: React.ReactElement
  skills: string[]
}

interface CareerAspiration {
  title: string
  icon: React.ReactElement
}

interface ProjectSource {
  title: string
  projects?: { name: string; url: string }[]
  description?: string
  services?: string[]
}

interface SkillBarProps {
  skill: { name: string; level: number }
  index: number
}

interface TimelineItemProps {
  item: EducationItem | ExperienceItem
  index: number
  type: "education" | "experience"
}

interface SkillCategoryProps {
  category: string
  icon: React.ReactElement
  skills: string[]
  index: number
}

interface ProjectSourceProps {
  source: ProjectSource
  index: number
}

interface CareerAspirationProps {
  aspiration: CareerAspiration
  index: number
}

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("education")
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false })
  const [showCVPreview, setShowCVPreview] = useState(false)
  const [isImageHovered, setIsImageHovered] = useState(false)

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  const educationItems = [
    {
      school: "KCA University",
      years: "2020 - 2024 (Graduation: November 29th 2024)",
      location: "Nairobi, Kenya",
      degree: "Bachelor of Science in Information Technology (BScIT)",
      description:
        "Studied information technology with a focus on software development, systems design, and IT infrastructure. Participated in various coding competitions and projects.",
      achievements: [
        "Dean's List for academic excellence",
        "Developed a hotel management system as capstone project",
        "Participated in hackathons and coding competitions",
        "Research assistant for faculty-led cybersecurity project",
      ],
      website: "https://www.kcau.ac.ke/",
    },
    {
      school: "Nyangwa High School",
      years: "2016 - 2019",
      location: "Kiritiri Town, Embu County",
      degree: "Secondary Education (KCSE)",
      description:
        "Completed secondary education with a focus on sciences and mathematics, laying the foundation for further technical studies.",
      achievements: [
        "Graduated with honors",
        "Participated in regional science competitions",
        "Led the computer club for 2 years",
        "Developed interest in programming through extracurricular activities",
      ],
    },
    // Commented out for future use
    /*
    {
      school: "Future University",
      years: "2025 - 2027",
      degree: "Master's in Cybersecurity",
      description: "Advanced studies in cybersecurity with focus on ethical hacking and security architecture.",
      achievements: [
        "Research on blockchain security",
        "Published paper on zero-trust architecture",
        "Teaching assistant for undergraduate courses",
        "Internship at major security firm"
      ]
    }
    */
  ]

  const experienceItems: ExperienceItem[] = [
    {
      position: "Software Developer",
      company: "Coretec Solutions Africa",
      years: "October 2024 – Present",
      location: "Nairobi",
      website: "https://coretecafrica.com",
      description: [
        "Joined as an intern (October 2024 – April 2025), then moved to a contract role from May 2025. Building and supporting Business Central for SACCOs and a government institution.",
        "Shipped Board Portal, payments, loans, and reporting features for Balozi, Tramon, Stima, Tabasamu, and Waumini Saccos.",
        "Fixed student management and course registration at the Kenya School of Governance.",
        "Moved on-premises Business Central apps into Docker and built an Azure DevOps pipeline, cutting deployment time by about 40%.",
        "Support CoopMIS plus ongoing work for Kenya Re, URA Uganda, and 15 SACCOs. Also convert Dynamics NAV systems to Business Central.",
      ],
      technologies: [
        "Business Central",
        "Dynamics NAV",
        "Docker",
        "Azure DevOps",
        "APIs",
        "SQL",
      ],
    },
    {
      position: "Freelance Developer",
      company: "Self-employed",
      years: "2021 - Present",
      description: [
        "Developed responsive websites for small businesses and individuals",
        "Created custom management systems using Microsoft Dynamic Business Central",
        "Implemented secure authentication and database solutions",
        "Provided ongoing maintenance and support for client websites",
      ],
      projects: [
        {
          name: "Umithio Consultancy Website",
          url: "https://umithio.netlify.app/",
        },
        // {
        //   name: "Ivy's Website",
        //   url: "https://ivyy.netlify.app/",
        // },
        {
          name: "Decentralized Voting System (Work in Progress)",
          url: "https://decentralizedvotingsystem.netlify.app/",
        },
        {
          name: "Personal Portfolio Website",
          url: "https://kifee.netlify.app/",
        },
      ],
    },
    // Commented out for future use
    /*
    {
      position: "Senior Developer",
      company: "Future Tech Ltd",
      years: "2025 - Future",
      description: [
        "Leading development team for enterprise solutions",
        "Architecting cloud-native applications",
        "Implementing CI/CD pipelines",
        "Mentoring junior developers"
      ],
      technologies: ["Cloud Services", "Kubernetes", "Microservices", "DevOps"]
    }
    */
  ]

  const technicalSkills = [
    {
      category: "Enterprise Solutions",
      icon: <Server className="h-5 w-5 text-primary" />,
      skills: [
        "Microsoft Dynamics Business Central Development",
        "ERP System Implementation & Customization",
        "Business Process Automation",
        "System Integration & API Development",
      ],
    },
    {
      category: "Infrastructure & Support",
      icon: <Globe className="h-5 w-5 text-primary" />,
      skills: [
        "Network Administration & Troubleshooting",
        "Windows/Linux Server Management",
        "Hardware/Software Installation & Configuration",
        "System Security & Performance Optimization",
      ],
    },
    {
      category: "Basic Networking Knowledge",
      icon: <Shield className="h-5 w-5 text-primary" />,
      skills: [
        "Understanding of basic network concepts: TCP/IP, LAN/WAN",
        "Familiarity with common networking hardware (routers, switches)",
        "Basic Wi-Fi setup and troubleshooting",
        "General understanding of network security principles",
      ],
    },
    {
      category: "Development & Programming",
      icon: <Code className="h-5 w-5 text-primary" />,
      skills: [
        "HTML, CSS, JavaScript",
        "React.js, Next.js",
        "Working Knowledge of Web Development tools and IDE's (Visual Studio Code, Pulsar, Vim)",
        "Version Control using Git/GitHub",
      ],
    },
    {
      category: "Other Skills",
      icon: <Cpu className="h-5 w-5 text-primary" />,
      skills: [
        "IT Technical assistance and problem-solving",
        "Hardware/Software setup and Maintenance",
        "IT documentation development and project support",
        "IT technology trend analysis and recommendation",
        "Operating systems Installation and Deployment",
        "Network and server system management assistance",
        "Proficient in Linux/Windows Operating systems",
        "Working Knowledge of Google workspace, Microsoft 365, Adobe creative suite and Libre suite",
        "Fast typing skills - 40 words per minute",
        "Ability to learn quickly",
        "DIY Creations: Innovatively designed custom setups",
      ],
    },
    {
      category: "Additional Skills",
      icon: <Car className="h-5 w-5 text-primary" />,
      skills: ["Driving Experience: 2 years, 6 months plus of safe driving", "Possess a valid driving license"],
    },
  ]

  const careerAspirations = [
    { title: "IT Administration and Security", icon: <Shield className="h-5 w-5" /> },
    { title: "Cybersecurity", icon: <Shield className="h-5 w-5" /> },
    { title: "Prompt Engineering", icon: <Code className="h-5 w-5" /> },
    { title: "Backend Programming", icon: <Code className="h-5 w-5" /> },
    { title: "AI and Machine Learning", icon: <Brain className="h-5 w-5" /> },
    { title: "Database Development and maintenance", icon: <Database className="h-5 w-5" /> },
  ]

  const projectSources = [
    {
      title: "Academic Projects",
      projects: [
        {
          name: "Theta Hotel Management System",
          url: "https://github.com/kibexd/Hotel-Management-System-Visual-Basic-",
        },
        {
          name: "Check-inn Hotel Management System",
          url: "https://github.com/kibexd/Checkinn-Hms-",
        },
      ],
      description: "Two undergraduate course projects completed and submitted for marking.",
    },
    {
      title: "Professional Client Work",
      projects: [
        {
          name: "Umithio Consultancy Website",
          url: "https://umithio.netlify.app/",
        },
        // {
        //   name: "Ivy's Website",
        //   url: "https://ivyy.netlify.app/",
        // },
        {
          name: "Decentralized Voting System (Work in Progress)",
          url: "https://decentralizedvotingsystem.netlify.app/",
        },
        {
          name: "Personal Portfolio Website",
          url: "https://kifee.netlify.app/",
        },
      ],
    },
    {
      title: "Technical Support & Troubleshooting",
      description: "Provided technical assistance to schoolmates, parents, and friends.",
      services: [
        "Troubleshooting, diagnosing and fixing laptop/computer issues",
        "Debloating Windows installations",
        "Data recovery (retrieving deleted files from drives)",
        "Operating System setup and updates",
      ],
    },
  ]

  const SkillBar = ({ skill, index }: SkillBarProps) => {
    const barRef = useRef(null)
    const isInView = useInView(barRef, { once: false })

    return (
      <motion.div
        ref={barRef}
        className="fancy-skill-bar p-4 rounded-lg border bg-card"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <div className="skill-icon-container w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Star className="h-4 w-4 text-primary" />
            </div>
            <span className="font-medium">{skill.name}</span>
          </div>
          <span className="text-sm font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full">
            {skill.level}%
          </span>
        </div>
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary/80 to-primary rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{ duration: 1, delay: index * 0.1 }}
          />
          <div className="skill-dots absolute top-0 left-0 h-full w-full flex items-center">
            {[...Array(10)].map((_, i: number) => (
              <div
                key={i}
                className={`skill-dot h-1.5 w-1.5 rounded-full bg-white/50 absolute`}
                style={{ left: `${(i + 0.5) * 10}%` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {skill.name === "HTML, CSS, JavaScript" &&
            "Proficient in building responsive and interactive web interfaces."}
          {skill.name === "React.js, Next.js" &&
            "Experience with modern frontend frameworks and server-side rendering."}
          {skill.name === "Microsoft Dynamic Business Central" &&
            "Specialized in ERP solutions for business management."}
          {skill.name === "SQL, Database Design" &&
            "Skilled in designing efficient database schemas and writing complex queries."}
          {skill.name === "Visual Basic" && "Used for developing desktop applications and automation tools."}
          {skill.name === "Cybersecurity Fundamentals" &&
            "Knowledge of security best practices and vulnerability assessment."}
          {skill.name === "Problem Solving" &&
            "Analytical approach to identifying and resolving complex technical challenges."}
          {skill.name === "Project Management" &&
            "Experience in planning, executing, and delivering projects on schedule."}
          {skill.name === "Communication" && "Clear and effective communication with clients and team members."}
          {skill.name === "Time Management" &&
            "Efficient prioritization of tasks to meet deadlines and manage workload."}
          {skill.name === "Attention to Detail" && "Meticulous focus on quality and precision in all aspects of work."}
          {skill.name === "Continuous Learning" &&
            "Commitment to staying updated with the latest technologies and best practices."}
        </div>
      </motion.div>
    )
  }

  const TimelineItem = ({ item, index, type }: TimelineItemProps) => {
    const itemRef = useRef(null)
    const isInView = useInView(itemRef, { once: false })

    const Icon = type === "education" ? GraduationCap : Briefcase

    return (
      <motion.div
        ref={itemRef}
        className="timeline-item relative pl-10 pb-10 last:pb-0"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
      >
        <div className="timeline-dot absolute left-0 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center z-10">
          <Icon className="h-3 w-3 text-primary-foreground" />
        </div>

        {index !== (type === "education" ? educationItems.length - 1 : experienceItems.length - 1) && (
          <div className="timeline-line absolute left-3 top-6 w-0.5 h-full bg-muted">
            <motion.div
              className="absolute top-0 left-0 w-full bg-primary"
              initial={{ height: 0 }}
              animate={isInView ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 1.5, delay: 0.3 }}
            />
          </div>
        )}

        <div className="timeline-content rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-4">
            <div className="min-w-0">
              <h3 className="font-semibold text-lg leading-snug">
                {type === "education"
                  ? (item as EducationItem).school
                  : `${(item as ExperienceItem).position} · ${(item as ExperienceItem).company}`}
              </h3>
              <p className="text-sm text-primary font-medium mt-1">{item.years}</p>
              {item.location && <p className="text-sm text-muted-foreground">{item.location}</p>}
              {item.website && (
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary/80 hover:text-primary hover:underline inline-flex items-center gap-1 mt-1"
                >
                  <Globe className="h-3 w-3" /> {item.website.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
            <span className="inline-flex w-fit shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {type === "education" ? (item as EducationItem).degree : (item as ExperienceItem).position}
            </span>
          </div>

          {type === "education" ? (
            <>
              <p className="text-sm leading-relaxed text-muted-foreground">{(item as EducationItem).description}</p>
              <ul className="mt-4 space-y-2">
                {(item as EducationItem).achievements.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <ul className="space-y-2.5">
                {(item as ExperienceItem).description.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              {(item as ExperienceItem).technologies && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {(item as ExperienceItem).technologies!.map((tech) => (
                    <span key={tech} className="rounded-full border border-border/80 bg-muted/50 px-2.5 py-1 text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {(item as ExperienceItem).projects && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {(item as ExperienceItem).projects!.map((project) => (
                    <a
                      key={project.url}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs text-primary hover:bg-primary/10"
                    >
                      {project.name}
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    )
  }

  const SkillCategory = ({ category, icon, skills, index }: SkillCategoryProps) => {
    const categoryRef = useRef(null)
    const isInView = useInView(categoryRef, { once: false })

    return (
      <motion.div
        ref={categoryRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="mb-4 rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">{icon}</div>
          <h3 className="font-semibold">{category}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {skills.map((skill: string, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
              className="flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-sm">{skill}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    )
  }

  const ProjectSource = ({ source, index }: ProjectSourceProps) => {
    const sourceRef = useRef(null)
    const isInView = useInView(sourceRef, { once: false })

    return (
      <motion.div
        ref={sourceRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="mb-4 rounded-2xl border border-border/70 p-4 sm:p-5"
      >
        <h3 className="font-semibold mb-3">{source.title}</h3>
        {source.projects && (
          <ul className="space-y-2 mb-2">
            {source.projects.map((project: { name: string; url: string }, i: number) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                className="flex items-start gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {project.name}
                  </a>
                </div>
              </motion.li>
            ))}
          </ul>
        )}
        {source.description && <p className="text-sm text-muted-foreground mb-2">{source.description}</p>}
        {source.services && (
          <ul className="space-y-1 pl-5">
            {source.services.map((service: string, i: number) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                className="list-disc text-sm text-muted-foreground"
              >
                {service}
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>
    )
  }

  const CareerAspiration = ({ aspiration, index }: CareerAspirationProps) => {
    const aspirationRef = useRef(null)
    const isInView = useInView(aspirationRef, { once: false })

    return (
      <motion.div
        ref={aspirationRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="bg-card rounded-lg border p-4 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">{aspiration.icon}</div>
          <h3 className="font-medium">{aspiration.title}</h3>
        </div>
      </motion.div>
    )
  }

  return (
    <PageContainer>
      <section className="container pt-32 pb-20 grainy-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 fade-in">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-hover">About Me</h1>
            <p className="text-muted-foreground max-w-md mx-auto text-hover">Full Stack Developer & Cybersecurity Enthusiast</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 fade-in" style={{ animationDelay: "0.2s" }}>
            <HoverImage
              src="/kife.jpg"
              alt="Enock Kibe"
              hoverSrc="/dp3.jpg"
              className="relative w-full max-w-md aspect-[4/5] mx-auto profile-image-container rounded-3xl overflow-hidden border border-border/70"
              style={{ 
                isolation: "isolate"
              }}
            />

            <div className="space-y-6 flex flex-col justify-center">
              <h2 className="text-2xl font-bold">Kife Mwenyewe</h2>

              <p className="text-muted-foreground">
                As a budding web developer, I've honed my skills in HTML, CSS, and JavaScript, showcasing my passion for
                creating engaging and functional web experiences. In addition to my coding-based education, I've taken
                the initiative to learn and grow continuously.
              </p>

              <p className="text-muted-foreground">
                Beyond web development, I'm currently exploring the world of cybersecurity, combining technical
                knowledge with ethical hacking. I'm dedicated to my craft and aim to create secure, efficient, and
                user-friendly digital experiences.
              </p>

              <div className="pt-4 flex gap-4">
                <Button asChild className="apple-button glow-effect">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
                <Button variant="outline" className="apple-button glow-effect" asChild>
                  <a
                    href="/Enock-Kibe-CV.docx"
                    download
                  >
                    <Download className="mr-2 h-4 w-4" /> Download CV
                  </a>
                </Button>
              </div>

              <div className="flex gap-4 pt-2">
                <Link href="https://github.com/kibexd" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors icon-hover">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Link>
                <Link href="https://x.com/kibe_xd" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors icon-hover">
                  <X className="h-5 w-5" />
                  <span className="sr-only">X</span>
                </Link>
                <Link href="https://www.linkedin.com/in/enockkibe/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors icon-hover">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </div>
            </div>
          </div>

          <Tabs
            defaultValue="education"
            className="fade-in"
            style={{ animationDelay: "0.3s" }}
            onValueChange={setActiveTab}
          >
            <div className="mb-8 overflow-x-auto pb-1">
              <TabsList className="mx-auto flex h-auto w-max min-w-full sm:min-w-0 flex-nowrap justify-start sm:justify-center gap-1 rounded-2xl bg-muted/70 p-1.5">
                <TabsTrigger value="education" className="rounded-full px-3.5 py-2">Education</TabsTrigger>
                <TabsTrigger value="experience" className="rounded-full px-3.5 py-2">Experience</TabsTrigger>
                <TabsTrigger value="skills" className="rounded-full px-3.5 py-2">Skills</TabsTrigger>
                <TabsTrigger value="projects" className="rounded-full px-3.5 py-2">Projects</TabsTrigger>
                <TabsTrigger value="aspirations" className="rounded-full px-3.5 py-2">Aspirations</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="education" className="mt-0">
              <div className="mb-6 rounded-2xl border border-border/70 bg-card p-5">
                <h3 className="font-semibold leading-snug">Microsoft Certified: Dynamics 365 Business Central Developer Associate</h3>
                <p className="mt-1 text-sm text-primary">MB-820 · Microsoft</p>
                <p className="mt-1 text-sm text-muted-foreground">Issued March 2026 · Expires March 2027 · ID 20F8275888DE5647</p>
                <a
                  href="https://learn.microsoft.com/en-us/users/enockkibe-6406/credentials/20f8275888de5647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-primary hover:underline"
                >
                  Show credential
                </a>
              </div>
              <div className="timeline-container py-4" ref={ref}>
                {educationItems.map((item, index) => (
                  <TimelineItem key={index} item={item} index={index} type="education" />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="experience" className="mt-0">
              <div className="timeline-container py-4" ref={ref}>
                {experienceItems.map((item, index) => (
                  <TimelineItem key={index} item={item} index={index} type="experience" />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="skills" className="mt-0">
              <Card>
                <CardContent className="p-6">
                  {technicalSkills.map((category, index) => (
                    <SkillCategory
                      key={index}
                      category={category.category}
                      icon={category.icon}
                      skills={category.skills}
                      index={index}
                    />
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="projects" className="mt-0">
              <Card>
                <CardContent className="p-6">
                  {projectSources.map((source, index) => (
                    <ProjectSource key={index} source={source} index={index} />
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="aspirations" className="mt-0">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl mb-4 flex items-center">
                    <Rocket className="h-5 w-5 mr-2 text-primary" /> Career Aspirations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {careerAspirations.map((aspiration, index) => (
                      <CareerAspiration key={index} aspiration={aspiration} index={index} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <CVPreview open={showCVPreview} onOpenChange={setShowCVPreview} />
    </PageContainer>
  )
}
