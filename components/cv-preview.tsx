"use client"

import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Award, Download, Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

interface CVPreviewProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const CV_FILE = "/Enock-Kibe-CV.docx"

const skillGroups = [
  {
    label: "Platforms",
    items: [
      "Microsoft Dynamics 365 Business Central",
      "AL (Application Language)",
      "Dynamics NAV (C/AL)",
      "NAV to Business Central conversion",
    ],
  },
  {
    label: "DevOps & tools",
    items: ["Docker", "Azure DevOps (CI/CD)", "Git & GitHub"],
  },
  {
    label: "Development",
    items: [
      "System integration & APIs",
      "Database optimization",
      "Debugging",
      "Technical documentation",
      "Code review",
    ],
  },
]

const clients = [
  {
    name: "Balozi Sacco",
    detail: "Board Portal features: events, email and SMS notifications, and automated reminders.",
  },
  {
    name: "Tramon Sacco",
    detail: "Camera capture in Business Central, payment fixes, and faster system response.",
  },
  {
    name: "Stima Sacco",
    detail: "Payment module integration, code reviews, QA, production fixes, and workflow docs.",
  },
  {
    name: "Tabasamu Sacco",
    detail: "Loan deduction controls, self-guarantee fixes, SMS filtering, defaulter alerts, and MICRO Finance reports.",
  },
  {
    name: "Waumini Sacco",
    detail: "Integration and transaction fixes, plus query tuning that sped processing up by about 30%.",
  },
  {
    name: "Kenya School of Governance",
    detail: "Student management and course registration fixes, admin reports, and architecture notes.",
  },
]

export function CVPreview({ open, onOpenChange }: CVPreviewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!flex h-[min(92dvh,900px)] max-h-[min(92dvh,900px)] w-[min(96vw,56rem)] max-w-4xl flex-col gap-0 overflow-hidden bg-background p-0 sm:rounded-2xl">
        <div className="shrink-0 flex items-center justify-between gap-3 border-b px-5 py-4 pr-12">
          <div>
            <DialogTitle className="text-base sm:text-lg">Curriculum Vitae</DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">Enock Kibe Ngunyi</DialogDescription>
          </div>
          <Button size="sm" className="shrink-0" asChild>
            <a href={CV_FILE} download>
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </a>
          </Button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col sm:flex-row gap-5 sm:items-center pb-6 border-b border-border/70">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border">
              <Image src="/dp.png" alt="Enock Kibe" fill className="object-cover" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Enock Kibe Ngunyi</h1>
              <p className="mt-1 text-sm sm:text-base text-muted-foreground">
                Software Developer · Microsoft Dynamics 365 Business Central
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Nairobi, Kenya</span>
                <a href="tel:+254736663656" className="inline-flex items-center gap-1.5 hover:text-foreground"><Phone className="h-3.5 w-3.5" /> +254 736 663 656</a>
                <a href="mailto:kibeenock7390@gmail.com" className="inline-flex items-center gap-1.5 hover:text-foreground"><Mail className="h-3.5 w-3.5" /> kibeenock7390@gmail.com</a>
              </div>
            </div>
          </div>

          <section className="pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Profile</h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-foreground/90">
              Software developer with over two years of experience building, fixing, and supporting Microsoft Dynamics 365 Business Central solutions for SACCOs and a government institution in Kenya. Strong in feature development, debugging, database optimization, Docker, and Azure DevOps. Experienced in converting Dynamics NAV systems to Business Central and in supporting CoopMIS. Works closely with senior developers, QA, and consultants.
            </p>
          </section>

          <section className="pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Core skills</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.label} className="rounded-xl border border-border/70 bg-muted/30 p-4">
                  <h3 className="text-sm font-semibold">{group.label}</h3>
                  <ul className="mt-2 space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-muted-foreground leading-snug">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Experience</h2>
            <div className="mt-3 rounded-xl border border-border/70 p-4 sm:p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold">Software Developer, Coretec Solutions Africa</h3>
                <p className="text-sm text-muted-foreground shrink-0">Oct 2024 – Present</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Nairobi · Intern (Oct 2024 – Apr 2025), then contract from May 2025</p>
              <ul className="mt-4 space-y-3">
                {clients.map((client) => (
                  <li key={client.name} className="text-sm leading-relaxed">
                    <span className="font-medium">{client.name}. </span>
                    <span className="text-muted-foreground">{client.detail}</span>
                  </li>
                ))}
                <li className="text-sm leading-relaxed">
                  <span className="font-medium">Internal DevOps. </span>
                  <span className="text-muted-foreground">Moved on-premises Business Central apps into Docker and built an Azure DevOps pipeline, cutting deployment time by about 40%.</span>
                </li>
                <li className="text-sm leading-relaxed">
                  <span className="font-medium">CoopMIS, Kenya Re & URA. </span>
                  <span className="text-muted-foreground">Support CoopMIS for small SACCOs and microfinance institutions, plus Kenya Re and technical support for URA Uganda. Ongoing support for 15 SACCOs.</span>
                </li>
                <li className="text-sm leading-relaxed">
                  <span className="font-medium">NAV to Business Central. </span>
                  <span className="text-muted-foreground">Experience converting systems from Dynamics NAV to Business Central.</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Certification</h2>
            <div className="mt-3 rounded-xl border border-border/70 px-4 py-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-snug">
                    Microsoft Certified: Dynamics 365 Business Central Developer Associate (MB-820)
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">Microsoft · Issued Mar 2026 · Expires Mar 2027</p>
                  <p className="mt-1 text-sm text-muted-foreground">Credential ID 20F8275888DE5647</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Validates AL development for Business Central, including application design, data, and extensibility.
                  </p>
                  <a
                    href="https://learn.microsoft.com/en-us/users/enockkibe-6406/credentials/20f8275888de5647"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm text-primary hover:underline"
                  >
                    Show credential
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="pt-8 pb-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Education</h2>
            <div className="mt-3 space-y-3">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between rounded-xl border border-border/70 px-4 py-3">
                <div>
                  <h3 className="text-sm font-semibold">BSc Information Technology</h3>
                  <p className="text-sm text-muted-foreground">KCA University, Nairobi</p>
                </div>
                <p className="text-sm text-muted-foreground">Graduated Nov 2024</p>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between rounded-xl border border-border/70 px-4 py-3">
                <div>
                  <h3 className="text-sm font-semibold">Kenya Certificate of Secondary Education</h3>
                  <p className="text-sm text-muted-foreground">Nyangwa High School, Embu County</p>
                </div>
                <p className="text-sm text-muted-foreground">2016 – 2019</p>
              </div>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
