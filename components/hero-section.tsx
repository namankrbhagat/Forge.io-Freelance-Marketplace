"use client"

import { Button } from "@/components/ui/button"
import { BackgroundPaths } from "@/components/ui/background-paths"
import { ArrowRight, Play, Star, Users, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"
import FreelancerOrbital from "@/components/ui/freelancer-orbital"

const topFreelancers = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "/avatars/sarah.png",
    specialty: "UI/UX Design",
    description:
      "Award-winning designer with 8+ years creating intuitive digital experiences for startups and Fortune 500 companies.",
    location: "San Francisco",
    rate: "$85/hr",
    rating: 4.9,
    projects: 127,
    skills: ["Figma", "Prototyping", "User Research"],
  },
  {
    id: 2,
    name: "Marcus Johnson",
    avatar: "/avatars/marcus.png",
    specialty: "Full Stack Dev",
    description:
      "Senior engineer specializing in React, Node.js, and cloud architecture. Built systems serving millions of users.",
    location: "New York",
    rate: "$120/hr",
    rating: 5.0,
    projects: 89,
    skills: ["React", "Node.js", "AWS"],
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    avatar: "/avatars/elena.png",
    specialty: "Brand Design",
    description:
      "Creative director helping brands tell their story through compelling visual identities and design systems.",
    location: "Austin",
    rate: "$95/hr",
    rating: 4.8,
    projects: 156,
    skills: ["Branding", "Illustration", "Motion"],
  },
  {
    id: 4,
    name: "David Kim",
    avatar: "/avatars/david.png",
    specialty: "Mobile Dev",
    description: "iOS and Android expert who has shipped 20+ apps with combined 5M+ downloads on app stores.",
    location: "Seattle",
    rate: "$110/hr",
    rating: 4.9,
    projects: 64,
    skills: ["Swift", "Kotlin", "Flutter"],
  },
  {
    id: 5,
    name: "Priya Patel",
    avatar: "/avatars/priya.png",
    specialty: "Data Science",
    description: "ML engineer transforming raw data into actionable insights. Ex-Google, Stanford PhD.",
    location: "Boston",
    rate: "$150/hr",
    rating: 5.0,
    projects: 43,
    skills: ["Python", "TensorFlow", "SQL"],
  },
  {
    id: 6,
    name: "James Wilson",
    avatar: "/avatars/james.png",
    specialty: "Copywriting",
    description: "Conversion-focused copywriter who has generated $10M+ in revenue for e-commerce brands.",
    location: "Chicago",
    rate: "$75/hr",
    rating: 4.7,
    projects: 203,
    skills: ["SEO", "Email", "Landing Pages"],
  },
]

export function HeroSection() {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.2,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  }

  return (
    <BackgroundPaths>
      <div className="container relative z-10 mx-auto px-4 md:px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left: Short Intro */}
          <div className="flex flex-col items-start">
            <motion.div
              custom={0}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm backdrop-blur-sm"
            >
              <Star className="h-4 w-4 fill-foreground text-foreground" />
              <span className="text-muted-foreground">Trusted by 50,000+ businesses</span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/80">
                Hire top talent
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-muted-foreground via-foreground to-muted-foreground">
                in minutes.
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="mb-8 max-w-lg text-pretty text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              Connect with skilled freelancers for your next project — fast, reliable, and secure. From design to
              development, find the perfect match.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="mb-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                className="h-12 rounded-full px-8 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 border border-border"
              >
                Find Talent
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full px-8 text-base font-semibold border-border text-foreground hover:bg-muted bg-transparent"
              >
                <Play className="mr-2 h-5 w-5" />
                Become a Freelancer
              </Button>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap items-center gap-6 text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-foreground" />
                <span className="text-sm">1M+ Freelancers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-foreground" />
                <span className="text-sm">Verified Profiles</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-foreground text-foreground" />
                ))}
                <span className="ml-2 text-sm">4.9/5 Rating</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative lg:pl-4"
          >
            <div className="relative scale-[0.65] sm:scale-90 md:scale-100 origin-center -my-20 sm:my-0">
              {/* Title above orbital */}
              <div className="text-center mb-4">
                <h3 className="font-semibold text-foreground text-lg">Top Freelancers</h3>
                <p className="text-xs text-muted-foreground">Hover and Click to explore profiles</p>
              </div>

              <FreelancerOrbital freelancers={topFreelancers} />

              {/* Floating stats */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="absolute -right-2 top-8 rounded-xl border border-border bg-card/50 backdrop-blur-xl p-3 shadow-lg"
              >
                <div className="text-xl font-bold text-foreground">98%</div>
                <div className="text-[10px] text-muted-foreground">Success Rate</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.7 }}
                className="absolute -left-2 bottom-16 rounded-xl border border-border bg-card/50 backdrop-blur-xl p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                  <span className="text-xs text-muted-foreground">Live matching</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </BackgroundPaths>
  )
}
