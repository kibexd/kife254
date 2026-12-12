"use client"

import { PageContainer } from "@/components/page-container"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, X, Download, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { QuoteDisplay } from "@/components/quote-display"
import { AnimatedText } from "@/components/animated-text"
import { CVPreview } from "@/components/cv-preview"
import { useState } from "react"
import { AnimatedEmoji } from "@/components/animated-emoji"
import { LoadingDemo } from "@/components/loading-demo"
import { motion, AnimatePresence } from "framer-motion"

// Simple hover image component
type HoverImageProps = {
  src: string
  alt: string
  hoverSrc: string
  className?: string
  style?: React.CSSProperties
}

const HoverImage: React.FC<HoverImageProps> = ({ src, alt, hoverSrc, className, style }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <div 
      className={className}
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={isHovered ? hoverSrc : src}
        alt={alt}
        fill
        className="object-cover transition-all duration-500 hover:scale-105"
        priority
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  )
}

export default function Home() {
  const [showCVPreview, setShowCVPreview] = useState(false)
  const [isImageHovered, setIsImageHovered] = useState(false)

  return (
    <PageContainer>
      <style jsx global>{`
        main {
          padding-top: 0px !important;
          margin-top: 0px !important;
        }
        .sidebar-content {
          padding-top: 40px !important;
        }
        .glitch-line {
          animation: glitch 0.3s infinite;
        }
        @keyframes glitch {
          0% { transform: translateX(0); }
          20% { transform: translateX(-2px); }
          40% { transform: translateX(2px); }
          60% { transform: translateX(-1px); }
          80% { transform: translateX(1px); }
          100% { transform: translateX(0); }
        }
      `}</style>
      <section className="container flex items-center pt-24 pb-12 lg:min-h-[calc(100vh-2.5rem)] lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center w-full">
          <div className="space-y-8 slide-in-left text-center mx-auto max-w-[600px]">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight group">
              <AnimatedText
                englishText="Hi there"
                swahiliText="Habari"
                className="group-hover:text-primary transition-all duration-300"
              />
              <span className="inline-block ml-2">
                <AnimatedEmoji />
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-medium text-muted-foreground group">
              <AnimatedText
                englishText="I'm"
                swahiliText="Naitwa"
                className="inline-block mr-2 group-hover:text-primary"
                delay={0.1}
              />
              <span className="text-foreground">
                <AnimatedText
                  englishText="Enock Kibe"
                  swahiliText="Kife (Kajobe)"
                  className="inline-block group-hover:text-primary"
                  delay={0.2}
                />
              </span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-[500px] mx-auto text-center px-2">
              Full Stack Developer specializing in Business Central 365, front-end web development, and ERP systems.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 justify-center px-2">
              <Button asChild className="apple-button glow-effect rounded-lg px-6 py-3 font-medium transition-all duration-300 hover:scale-105">
                <Link href="/projects">
                  View Projects <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" className="apple-button glow-effect rounded-lg px-6 py-3 font-medium transition-all duration-300 hover:scale-105 border-primary/30 hover:border-primary" onClick={() => setShowCVPreview(true)}>
                <Download className="mr-2 h-4 w-4" /> Download CV
              </Button>
            </div>

            <div className="flex gap-6 pt-6 justify-center">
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

          <HoverImage
            src="/kife 4k 1.jpeg"
            alt="Enock Kibe"
            hoverSrc="/kife 4k 1.jpeg"
            className="relative w-full max-w-[320px] sm:max-w-sm aspect-[4/5] mx-auto lg:ml-auto profile-image-container rounded-3xl overflow-hidden border border-border/70"
            style={{ isolation: "isolate" }}
          />
        </div>
      </section>

      <section className="bg-muted fade-in grainy-background py-12">
        <div className="w-full flex justify-center">
          <div className="max-w-4xl px-4">
            <div className="flex flex-col items-center justify-center text-center w-full">
              <QuoteDisplay />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-muted to-muted/50 grainy-background">
        <div className="container py-16">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold scale-in relative inline-block group cursor-pointer">
              Latest Projects
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 group-hover:w-full group-hover:shadow-lg group-hover:shadow-blue-500/50"></span>
            </h2>
          </div>

          {/* Decorative line */}
          <div className="flex items-center justify-center mb-12">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            <div className="mx-4 w-2 h-2 bg-primary rounded-full"></div>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {[
              { title: "Workers Rights Watch Website", image: "/wrw1.jpg", link: "https://workers-rights-watch-test.vercel.app", category: "Web Development", tags: "React · Next.js" },
              { title: "Umithio Consultancy Website", image: "/umithio.png", link: "/projects", category: "Consulting", tags: "Business · Website" },
              { title: "Decentralized Voting System", image: "/votez.png", link: "/projects", category: "Blockchain", tags: "Voting · Decentralized" },
            ].map((project, index) => (
              <Link href={project.link} key={index} className="group fade-in block" style={{ animationDelay: `${index * 0.1}s` }}>
                <article className="h-full rounded-2xl overflow-hidden border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                  <div
                    className="h-52 sm:h-44 bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.image || "/placeholder.svg"})` }}
                  />
                  <div className="p-4 sm:p-5 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">{project.category}</span>
                      <span className="text-[11px] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="text-base font-semibold leading-snug">{project.title}</h3>
                    <p className="text-xs text-muted-foreground">{project.tags}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-3">
            <Button asChild variant="outline" className="apple-button glow-effect">
              <Link href="/projects">
                View All Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CVPreview open={showCVPreview} onOpenChange={setShowCVPreview} />
    </PageContainer>
  )
}