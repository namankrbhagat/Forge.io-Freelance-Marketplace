"use client"

import { Search, Shield, Star, MessageSquare, FileText, Rocket } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Search,
    title: "Smart Talent Matching",
    description: "AI-powered matching connects you with the perfect freelancers based on skills and project needs.",
    className: "md:col-span-2 md:row-span-2",
    size: "large",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Protected escrow system ensures safe transactions.",
    className: "md:col-span-1 md:row-span-1",
    size: "small",
  },
  {
    icon: Star,
    title: "Ratings & Reviews",
    description: "Verified reviews and detailed ratings from past clients.",
    className: "md:col-span-1 md:row-span-1",
    size: "small",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Real-time messaging keeps you connected. Share files and collaborate seamlessly.",
    className: "md:col-span-1 md:row-span-2",
    size: "medium",
  },
  {
    icon: FileText,
    title: "Contract Generator",
    description: "Professional contracts and invoices generated automatically.",
    className: "md:col-span-1 md:row-span-1",
    size: "small",
  },
  {
    icon: Rocket,
    title: "Quick Project Posting",
    description: "Post your project in under 2 minutes. Receive proposals from qualified freelancers within hours.",
    className: "md:col-span-2 md:row-span-1",
    size: "wide",
  },
]

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-background py-20 md:py-32 border-t border-white/5"
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
              Everything you need to succeed
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-pretty text-lg text-slate-400"
          >
            Powerful tools designed to streamline your workflow and help you achieve more.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.03] p-6 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-white/5 overflow-hidden backdrop-blur-sm",
                feature.className,
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10 h-full flex flex-col">
                <div
                  className={cn(
                    "mb-4 flex items-center justify-center rounded-xl bg-white/10 transition-colors group-hover:bg-white/15",
                    feature.size === "large" ? "h-14 w-14" : "h-12 w-12",
                  )}
                >
                  <feature.icon className={cn("text-slate-300", feature.size === "large" ? "h-7 w-7" : "h-6 w-6")} />
                </div>

                <h3 className={cn("mb-2 font-semibold text-white", feature.size === "large" ? "text-xl" : "text-lg")}>
                  {feature.title}
                </h3>

                <p
                  className={cn(
                    "leading-relaxed text-slate-400 flex-1",
                    feature.size === "large" ? "text-base" : "text-sm",
                  )}
                >
                  {feature.description}
                </p>

                {/* Large card gets extra visual element */}
                {feature.size === "large" && (
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-slate-300 animate-pulse" />
                    <span className="text-sm text-slate-300">AI-Powered</span>
                  </div>
                )}
              </div>

              <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/[0.02] blur-2xl group-hover:bg-white/[0.05] transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
