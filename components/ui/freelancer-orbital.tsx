"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Star, MapPin, Briefcase } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FreelancerItem {
  id: number
  name: string
  avatar: string
  specialty: string
  description: string
  location: string
  rate: string
  rating: number
  projects: number
  skills: string[]
}

interface FreelancerOrbitalProps {
  freelancers: FreelancerItem[]
}

export default function FreelancerOrbital({ freelancers }: FreelancerOrbitalProps) {
  const [rotationAngle, setRotationAngle] = useState<number>(0)
  const [autoRotate, setAutoRotate] = useState<boolean>(true)
  const [activeFreelancerId, setActiveFreelancerId] = useState<number | null>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({})

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setActiveFreelancerId(null)
      setAutoRotate(true)
    }
  }

  const toggleItem = (id: number) => {
    if (activeFreelancerId === id) {
      setActiveFreelancerId(null)
      setAutoRotate(true)
    } else {
      setActiveFreelancerId(id)
      setAutoRotate(false)
      centerViewOnNode(id)
    }
  }

  useEffect(() => {
    let rotationTimer: NodeJS.Timeout

    if (autoRotate) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.4) % 360
          return Number(newAngle.toFixed(3))
        })
      }, 50)
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer)
      }
    }
  }, [autoRotate])

  const centerViewOnNode = (nodeId: number) => {
    const nodeIndex = freelancers.findIndex((item) => item.id === nodeId)
    const totalNodes = freelancers.length
    const targetAngle = (nodeIndex / totalNodes) * 360
    setRotationAngle(270 - targetAngle)
  }

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360
    const radius = 220
    const radian = (angle * Math.PI) / 180

    const x = radius * Math.cos(radian)
    const y = radius * Math.sin(radian)

    const zIndex = Math.round(100 + 50 * Math.cos(radian))
    const scale = 0.8 + 0.4 * ((1 + Math.cos(radian)) / 2)
    const opacity = Math.max(0.8, Math.min(1, 0.5 + 0.5 * ((1 + Math.sin(radian)) / 2)))

    return { x, y, angle, zIndex, opacity, scale }
  }

  return (
    <div
      className="relative w-full h-[600px] flex items-center justify-center"
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div
        className="absolute w-full h-full flex items-center justify-center"
        ref={orbitRef}
        style={{ perspective: "1000px" }}
      >
        {/* Center hub */}
        <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-primary/80 via-primary to-primary/80 flex items-center justify-center z-10 shadow-lg shadow-primary/20">
          <div className="absolute w-20 h-20 rounded-full border border-primary/20 animate-ping opacity-70"></div>
          <div
            className="absolute w-24 h-24 rounded-full border border-primary/10 animate-ping opacity-50"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-md flex items-center justify-center">
            <span className="text-xs font-bold text-foreground">TOP</span>
          </div>
        </div>

        {/* Orbit ring */}
        <div className="absolute w-[440px] h-[440px] rounded-full border-2 border-foreground/30"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full border border-foreground/20"></div>

        {/* Freelancer nodes */}
        {freelancers.map((freelancer, index) => {
          const position = calculateNodePosition(index, freelancers.length)
          const isActive = activeFreelancerId === freelancer.id
          const isHovered = hoveredId === freelancer.id

          const nodeStyle = {
            transform: `translate(${position.x}px, ${position.y}px) scale(${isActive || isHovered ? 1.2 : position.scale})`,
            zIndex: isActive || isHovered ? 200 : position.zIndex,
            opacity: isActive || isHovered ? 1 : position.opacity,
          }

          return (
            <div
              key={freelancer.id}
              ref={(el) => {
                nodeRefs.current[freelancer.id] = el
              }}
              className="absolute transition-all duration-500 ease-out cursor-pointer"
              style={nodeStyle}
              onClick={(e) => {
                e.stopPropagation()
                toggleItem(freelancer.id)
              }}
              onMouseEnter={() => {
                setHoveredId(freelancer.id)
                setAutoRotate(false)
              }}
              onMouseLeave={() => {
                setHoveredId(null)
                if (!activeFreelancerId) setAutoRotate(true)
              }}
            >
              {/* Glow effect */}
              <div
                className={`absolute rounded-full -inset-2 ${isActive || isHovered ? "animate-pulse" : ""}`}
                style={{
                  background: `radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)`,
                  width: "60px",
                  height: "60px",
                  left: "-10px",
                  top: "-10px",
                }}
              ></div>

              {/* Avatar */}
              <div
                className={`
                  w-16 h-16 rounded-full flex items-center justify-center overflow-hidden
                  ${isActive || isHovered ? "ring-4 ring-primary shadow-xl shadow-primary/30" : "ring-2 ring-border"}
                  transition-all duration-300 bg-muted
                `}
              >
                <img
                  src={freelancer.avatar}
                  alt={freelancer.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Specialty label */}
              <div
                className={`
                  absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap
                  text-xs font-medium tracking-wide px-3 py-1 rounded-full
                  transition-all duration-300 bg-card/90 backdrop-blur-md border border-border shadow-sm
                  ${isActive || isHovered ? "text-foreground" : "text-muted-foreground"}
                `}
              >
                {freelancer.specialty}
              </div>

              {/* Hover/Active Card */}
              {(isHovered || isActive) && (
                <Card className="absolute top-16 left-1/2 -translate-x-1/2 w-64 bg-popover/95 backdrop-blur-xl border-border shadow-2xl shadow-black/10 overflow-hidden z-50">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-px h-2 bg-border"></div>
                  <div className="h-24 w-full bg-muted relative">
                    <img src={freelancer.avatar} alt={freelancer.name} className="w-full h-full object-cover opacity-50" />
                    <div className="absolute inset-0 bg-gradient-to-t from-popover to-transparent" />
                  </div>
                  <CardHeader className="pb-2 pt-0 px-4 relative -mt-8">
                    <div className="w-16 h-16 rounded-full border-4 border-popover overflow-hidden mb-2">
                      <img src={freelancer.avatar} alt={freelancer.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < Math.floor(freelancer.rating) ? "fill-primary text-primary" : "text-muted"}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{freelancer.rating}</span>
                    </div>
                    <CardTitle className="text-sm text-foreground">{freelancer.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{freelancer.specialty}</p>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground px-4 pb-4">
                    <p className="mb-3 text-muted-foreground leading-relaxed line-clamp-2">{freelancer.description}</p>

                    <div className="flex items-center gap-3 mb-3 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{freelancer.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-3 w-3" />
                        <span>{freelancer.projects} projects</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {freelancer.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-[10px] px-1.5 py-0">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-border flex justify-between items-center">
                      <span className="text-muted-foreground text-[10px]">Starting at</span>
                      <span className="font-semibold text-foreground">{freelancer.rate}</span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
